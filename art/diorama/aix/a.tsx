// ============================================================
// AIX — the 16:9 alive redraw of the long "AI: What It Is, How It Works and Where It's Heading" (2026-12-11).
// Own art direction: GRANDMA'S TOMATO GARDEN is the running world (warm greens, terracotta, sun-yellow) and the "machine"
// is a friendly brass-and-teal RADIO-KNOB contraption that grows bigger act by act; tech moments get a cool teal night.
// This file: s1–s40.
// aix-hook (s1–s11): your morning — face unlock on a phone, junk mail sliding into a bin, a video feed picking the next
//   clip; a chat app typing a birthday note for grandma (she waves from her tomato garden); the message appears word by
//   word; the machine doesn't know her (a blank photo frame); three giant warehouses and a $560B / $1.5B-a-day board;
//   a garden path of stepping stones for today's route.
// aix-name (s12–s15): a 1955 typewriter writes the research plan; a 1956 summer workshop on a college lawn (bow ties,
//   blackboards); "every part of learning could be described … copied"; today AI = seeing, talking, deciding icons.
// aix-rules (s16–s25): a coder writing rules by hand into a huge rulebook; IF RED → RIPE; then yellow, striped and
//   shaded-brown tomatoes fool it; rule pages pile up; a neat chessboard; May 1997 a room-sized DEEP BLUE cabinet beats
//   the world champion, 200M positions a second; the messy real world (faces, voices, tomatoes) no rulebook can hold.
// aix-learn (s26–s40): the rulebook flips over into a photo album of examples; "MACHINE LEARNING" on a crate; the
//   knob machine (an old radio with hundreds of knobs) set at random; Step 1 guess 30%, Step 2 answer 100%, Step 3
//   70 points off, Step 4 every knob nudges a tiny bit; photos stream through millions of times; knobs settle and a
//   never-seen tomato is spotted; GUESS → CHECK → NUDGE → REPEAT loop.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, Laptop, Phone, PriceTag, Board, Plant, Lamp, Pool, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from '../bbw/kit'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// ------------------------------------------------------------ shared props (exported for b/c/d)
// # a tomato: ripe red, unripe green, yellow, striped or shaded-brown
export const Tomato: React.FC<{ x: number; y: number; s?: number; kind?: 'red' | 'green' | 'yellow' | 'striped' | 'brown'; o?: number }> = ({ x, y, s = 1, kind = 'red', o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse rx={40} ry={34} fill={{ red: '#E8443A', green: '#7AC860', yellow: '#F2C94A', striped: '#E8743A', brown: '#9A4A34' }[kind]} stroke={INK} strokeWidth={4} />
    {kind === 'striped' && [-20, 0, 20].map((d) => <path key={d} d={`M${d} -32 Q${d + 8} 0 ${d} 32`} stroke="#F2C94A" strokeWidth={5} fill="none" />)}
    <path d="M-14 -30 L0 -40 L14 -30 L4 -34 L0 -46 L-4 -34 Z" fill="#3E8A3A" stroke={INK} strokeWidth={3} />
    <ellipse cx={-14} cy={-12} rx={8} ry={5} fill="#FFFFFF" opacity={0.5} />
  </g>
)
// # the learning machine: an old cabinet radio covered in knobs; `spin` turns all knobs; n rows of knobs
export const KnobRadio: React.FC<{ x: number; y: number; s?: number; f: number; spin?: number; rows?: number; seed?: number; glow?: number; label?: string }> = ({ x, y, s = 1, f, spin = 0, rows = 4, seed = 0, glow = 0, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-220} r={360} fill="#9AF0E0" opacity={0.25 * glow} />}
    <path d="M-300 0 V-380 Q-300 -470 -200 -470 H200 Q300 -470 300 -380 V0 Z" fill="#C88A4A" stroke={INK} strokeWidth={8} />
    <path d="M-270 -40 V-370 Q-270 -440 -190 -440 H190 Q270 -440 270 -370 V-40 Z" fill="#E8C890" stroke={INK} strokeWidth={5} />
    {Array.from({ length: rows }, (_, r) => Array.from({ length: 8 }, (_, k) => { const a = (rr(k + r * 8 + seed) - 0.5) * 300 + spin * (rr(k * 3 + r) - 0.5) * 120; return <g key={`${r}-${k}`} transform={`translate(${-210 + k * 60} ${-380 + r * (320 / rows)}) rotate(${a})`}><circle r={20} fill={C.teal} stroke={INK} strokeWidth={4} /><path d="M0 0 V-16" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" /></g> }))}
    <rect x={-140} y={-38} width={280} height={30} rx={8} fill={C.gold2} stroke={INK} strokeWidth={4} />
    {label && <text y={-16} textAnchor="middle" style={BB(26)} fill={INK}>{label}</text>}
    {[-220, 220].map((lx) => <rect key={lx} x={lx - 20} y={0} width={40} height={30} rx={6} fill={C.wood2} stroke={INK} strokeWidth={4} />)}
  </g>
)
// # a chat window (phone-sized or big) with lines of text revealed word by word
export const ChatBox: React.FC<{ x: number; y: number; w: number; h: number; user?: string; reply?: string; t?: number; o?: number }> = ({ x, y, w, h, user, reply, t = 1, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2} y={-h / 2} width={w} height={56} rx={26} fill={C.teal} stroke={INK} strokeWidth={6} />
    <text x={0} y={-h / 2 + 38} textAnchor="middle" style={BB(32)} fill="#FFFFFF">AI CHAT</text>
    {user && <g transform={`translate(${w / 2 - 30} ${-h / 2 + 110})`}><rect x={-(w - 120)} y={-34} width={w - 120} height={68} rx={18} fill="#D8F0FF" stroke={INK} strokeWidth={4} /><text x={-(w - 120) / 2} y={10} textAnchor="middle" style={BB(Math.min(42, (w - 140) / user.length * 1.9))} fill={INK}>{user}</text></g>}
    {reply && <g transform={`translate(${-w / 2 + 30} ${-h / 2 + 200})`}><rect x={0} y={-34} width={w - 120} height={68} rx={18} fill="#FFF0D8" stroke={INK} strokeWidth={4} /><text x={(w - 120) / 2} y={10} textAnchor="middle" style={BB(Math.min(42, (w - 140) / reply.length * 1.9))} fill={INK}>{reply.split(' ').slice(0, Math.ceil(reply.split(' ').length * t)).join(' ')}</text></g>}
  </g>
)
// # grandma's garden bed: tomato vines on canes
export const Garden: React.FC<{ x: number; y: number; s?: number; f: number; n?: number }> = ({ x, y, s = 1, f, n = 5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-n * 90} y={-40} width={n * 180} height={60} rx={10} fill="#8A5A3A" stroke={INK} strokeWidth={5} />
    {Array.from({ length: n }, (_, k) => { const cx = -n * 90 + 90 + k * 180; return <g key={k} transform={`rotate(${Math.sin(f / 30 + k) * 1.5} ${cx} -40)`}><path d={`M${cx} -40 V-300`} stroke={C.wood2} strokeWidth={8} /><path d={`M${cx} -60 q-60 -40 -40 -120 q40 20 40 80 M${cx} -140 q60 -40 50 -120 q-40 20 -50 80 M${cx} -220 q-50 -30 -30 -80`} fill="#4CB86A" stroke={INK} strokeWidth={4} />
      <Tomato x={cx - 30} y={-110} s={0.6} kind={k % 3 === 2 ? 'green' : 'red'} /><Tomato x={cx + 34} y={-190} s={0.55} kind={k % 2 ? 'yellow' : 'red'} /></g> })}
  </g>
)

// ------------------------------------------------------------ aix-hook (s1–s11)
const KH = {
  s1: 's1', used: 's1:used', artificial: 's1:artificial', today: 's1:today', opened: 's1:opened', chatbot: 's1:chatbot',
  s2: 's2', unlock: 's2:unlock', face: 's2:face', junk: 's2:junk', inbox: 's2:inbox', pick: 's2:pick', video: 's2:video', watched: 's2:watched',
  s3: 's3', typed: 's3:typed', ai: 's3:ai', strangest: 's3:strangest', writes: 's3:writes', person: 's3:person',
  s4: 's4', type: 's4:type', write: 's4:write', birthday: 's4:birthday', grandma: 's4:grandma', loves: 's4:loves', tomato: 's4:tomato', garden: 's4:garden',
  s5: 's5', second: 's5:second', warm: 's5:warm', message: 's5:message', appears: 's5:appears', word: 's5:word',
  s6: 's6', thinking: "s6:you're", machine: 's6:machine', know: 's6:know', grandma6: 's6:grandma',
  s7: 's7', doesn: "s7:doesn't", grandma7: 's7:grandma', isn: "s7:isn't", thinking7: 's7:thinking',
  s8: 's8', three: 's8:three', companies: 's8:companies', spend: 's8:spend', sixty: 's8:sixty', billion: 's8:billion', building: 's8:building',
  s9: 's9', half: 's9:half', billion9: 's9:billion', day: 's9:day',
  s10: 's10', computers: 's10:computers', follow: 's10:follow', okay: 's10:okay',
  s11: 's11', writes11: 's11:writes', can11: 's11:can', ai11: 's11:ai', learns: 's11:learns', chatbot11: 's11:chatbot', costs: 's11:costs', heading: 's11:heading',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'morning'], [q.s3 - 4, 'chat'], [q.s6 - 4, 'frame'], [q.s8 - 4, 'spend'], [q.s10 - 4, 'path']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'morning' && (() => {
        // # your morning: three phone moments with a camera glide — face unlock, junk mail swept into a bin, the next video picked
        const cam = camAt(f, [[0, 700, 540, 1.0], [q.unlock, 640, 520, 1.15], [q.junk, 1040, 520, 1.15], [q.pick, 1360, 520, 1.15]], 24)
        return <WShot cam={cam}>
          <rect width={W} height={H} fill="#FFF0DC" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#FBE4C6" strokeWidth={30} />)}
          <Window id="ah-w" x={120} y={120} w={420} h={360} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A07A" />
          <rect x={300} y={720} width={1400} height={34} rx={10} fill={C.wood} stroke={INK} strokeWidth={5} />
          <Cast who="hero" pose={act(f, [[q.s1, 'phone', 'neutral'], [q.face, 'phone', 'smiling'], [q.inbox, 'phone', 'thinking'], [q.watched, 'phone', 'smiling']])} at={P(480, FL + 80, 0.9)} f={f} />
          {/* three phones on the table, each showing its moment */}
          <Phone x={640} y={560} s={1.4}><circle cx={0} cy={-6} r={22} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray={on(f, q.face, 8) > 0.5 ? undefined : '6 6'} />{on(f, q.face, 8) > 0.5 && <path d="M-10 -6 L-2 4 L12 -14" stroke={C.green} strokeWidth={5} fill="none" />}</Phone>
          <Phone x={1040} y={560} s={1.4}>{Array.from({ length: 3 }, (_, k) => <rect key={k} x={-26 + on(f, q.junk + k * 4, 10) * 40} y={-36 + k * 22} width={52} height={16} rx={3} fill={k === 1 ? C.red : '#D8E0F0'} opacity={1 - on(f, q.junk + k * 4, 10) * (k === 1 ? 1 : 0)} />)}</Phone>
          <g transform="translate(1140 660)" opacity={on(f, q.junk, 6)}><rect x={-26} y={-40} width={52} height={50} rx={6} fill={C.grey} stroke={INK} strokeWidth={3} /><text y={-6} textAnchor="middle" style={BB(16)} fill="#FFFFFF">JUNK</text></g>
          <Phone x={1360} y={560} s={1.4}>{[0, 1, 2].map((k) => <rect key={k} x={-26} y={-40 + k * 28 - ((f - q.pick) > 0 ? ((f - q.pick) * 1.5) % 28 : 0)} width={52} height={22} rx={3} fill={MINI_C[k + 2]} />)}<path d="M-6 -6 L8 2 L-6 10 Z" fill="#FFFFFF" /></Phone>
          {[[640, q.unlock], [1040, q.junk], [1360, q.pick]].map(([x, at], k) => <g key={k} transform={`translate(${x} 380) scale(${pop(f, at as number)})`}><rect x={-50} y={-24} width={100} height={48} rx={12} fill={C.teal} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(32)} fill="#FFFFFF">AI</text></g>)}
          <g transform="translate(1660 640)"><rect x={-40} y={-80} width={80} height={80} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M40 -64 q26 0 26 20 q0 20 -26 20" fill="none" stroke={INK} strokeWidth={5} /></g>
        </WShot>
      })()}
      {shot === 'chat' && (() => {
        // # you type into the chat app; grandma waves from her tomato garden in a photo on the fridge; the reply appears word by word
        const t = span(f, q.appears, q.s6 - 10)
        return <g>
          <rect width={W} height={H} fill="#F4F8EE" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 170} 0 V${H}`} stroke="#E8F0DC" strokeWidth={40} />)}
          {/* fridge with grandma's garden photo */}
          <rect x={1460} y={160} width={340} height={800} rx={20} fill="#F4F8FC" stroke={INK} strokeWidth={6} />
          <g transform="translate(1630 380) rotate(4)" opacity={on(f, q.grandma, 8)}><rect x={-130} y={-110} width={260} height={220} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><rect x={-114} y={-94} width={228} height={160} fill="#BDE6A8" /><Tomato x={-60} y={20} s={0.6} /><Tomato x={60} y={30} s={0.5} /><circle cx={0} cy={-10} r={26} fill="#F0CCAE" stroke={INK} strokeWidth={3} /><path d="M-22 -26 q22 -26 44 0" fill="#E8E8EC" stroke={INK} strokeWidth={3} /></g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          <ChatBox x={760} y={470} w={900} h={520} user={f >= q.write - 6 ? 'BIRTHDAY NOTE FOR GRANDMA, SHE LOVES HER TOMATO GARDEN' : 'HI'} reply={f >= q.appears - 10 ? 'HAPPY BIRTHDAY GRANDMA! MAY YOUR TOMATOES GROW AS SWEET AS YOU' : undefined} t={t} o={on(f, q.typed, 8)} />
          {f >= q.writes && f < q.s4 && <g transform="translate(760 760)"><rect x={-260} y={-30} width={520} height={60} rx={14} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(36)} fill={INK}>IT WRITES BACK LIKE A PERSON</text></g>}
          <Cast who="hero" pose={act(f, [[q.s3, 'type', 'neutral'], [q.strangest, 'shock', 'shocked'], [q.s4, 'type', 'smiling'], [q.appears, 'holdChest', 'smiling']])} at={P(220, FL + 80, 0.86)} f={f} />
        </g>
      })()}
      {shot === 'frame' && (() => {
        // # how does a machine know grandma? — a server rack looks at an empty photo frame: it doesn't know her, it isn't thinking
        return <g>
          <rect width={W} height={H} fill="#16283A" />
          {Array.from({ length: 50 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={rr(k + 1) * 500} r={2} fill="#9AF0E0" opacity={0.5} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E3448" />
          <KnobRadio x={600} y={FL} s={1.1} f={f} rows={4} glow={on(f, q.machine, 10)} label="AI" />
          <g transform="translate(1260 460)"><rect x={-200} y={-240} width={400} height={480} fill="#C88A4A" stroke={INK} strokeWidth={8} /><rect x={-170} y={-210} width={340} height={420} fill="#E8EEF4" />
            <text y={30} textAnchor="middle" style={BB(140)} fill={C.grey} opacity={on(f, q.doesn, 8)}>?</text>
            <circle cx={0} cy={-40} r={70} fill={MINI_SKIN[0]} opacity={0.25 * (1 - on(f, q.doesn, 10))} /></g>
          <g transform="translate(1260 860)" opacity={on(f, q.isn, 8)}><rect x={-280} y={-40} width={560} height={80} rx={14} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={C.red}>NOT THINKING LIKE YOU</text></g>
          <Cast who="hero" pose={act(f, [[q.s6, 'scratchHead', 'thinking'], [q.know, 'shrug', 'thinking'], [q.s7, 'point', 'smiling']])} at={P(1700, FL + 80, 0.82)} f={f} flip />
        </g>
      })()}
      {shot === 'spend' && (() => {
        // # three giant data-centre warehouses under construction; a crane drops cash; a board $560B this year → $1.5B every day
        const perDay = f >= q.s9
        return <g>
          <Grad id="as-sky" top="#7AC4FF" bottom="#FFE8C8" />
          {[0, 1, 2].map((k) => <g key={k} transform={`translate(${360 + k * 600} 900)`} opacity={on(f, q.three + k * 4, 10)}><rect x={-250} y={-300 * on(f, q.building, 30) - 120} width={500} height={300 * on(f, q.building, 30) + 120} fill="#C8D4E4" stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={-220 + j * 56} y={-80} width={40} height={60} fill="#2A3450" stroke={C.teal} strokeWidth={2} />)}<rect x={-250} y={-300 * on(f, q.building, 30) - 140} width={500} height={24} fill={[C.coral, C.blue, C.teal][k]} stroke={INK} strokeWidth={4} /></g>)}
          <rect x={0} y={900} width={W} height={H - 900} fill="#C8B090" />
          {Array.from({ length: 8 }, (_, k) => { const t = ((f - q.spend) / 40 + k / 8) % 1; return f > q.spend && <Bill key={k} x={300 + k * 200 + Math.sin(t * 8) * 30} y={-40 + t * 700} s={0.8} r={t * 200} /> })}
          <Board x={960} y={150} w={760} h={160} c="#0A1E2A" o={on(f, q.sixty, 8)}><text x={0} y={-24} textAnchor="middle" style={BB(40)} fill="#9AF0E0">{perDay ? 'THAT IS ABOUT' : 'THIS YEAR · 3 COMPANIES'}</text><text x={0} y={56} textAnchor="middle" style={BB(100)} fill={C.gold}>{perDay ? '$1.5B A DAY' : '~$560B'}</text></Board>
          <Calendar x={1760} y={420} top="EVERY" big="DAY" c={C.red} s={0.8} />
          <Cast who="bbPacker" pose={act(f, [[q.s8, 'point', 'smiling'], [q.billion, 'shock', 'shocked'], [q.day, 'celebrate', 'smiling']])} at={P(1700, 1060, 0.72)} f={f} flip seed={3} />
        </g>
      })()}
      {shot === 'path' && (() => {
        // # grandma's garden path: stepping stones WHAT IT IS → HOW IT LEARNS → HOW IT WRITES → WHAT IT CAN DO → COSTS → WHERE NEXT
        const stops = [['WHAT IT IS', q.ai11], ['HOW IT LEARNS', q.learns], ['HOW IT WRITES', q.chatbot11], ['COSTS', q.costs], ['WHERE NEXT', q.heading]] as [string, number][]
        return <g>
          <Grad id="ap-sky" top="#86CCFF" bottom="#F4FFE8" />
          <path d={`M0 640 Q960 560 ${W} 640 V${H} H0 Z`} fill="#8ED27A" />
          <Garden x={1500} y={600} s={0.7} f={f} n={4} />
          <path d="M120 980 Q600 840 960 900 T1840 780" fill="none" stroke="#E8D8B0" strokeWidth={90} strokeLinecap="round" />
          {stops.map(([t, at], i) => <g key={t} transform={`translate(${240 + i * 360} ${930 - i * 36})`}><ellipse rx={120} ry={34} fill={f >= at ? C.gold : '#D8CCB0'} stroke={INK} strokeWidth={5} /><g transform={`translate(0 -150) scale(${pop(f, at)})`}><rect x={-140} y={-40} width={280} height={80} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(42)} fill={INK}>{t}</text></g></g>)}
          <Cast who="hero" pose={act(f, [[q.s10, 'present', 'smiling'], [q.okay, 'thumbsUp', 'smiling'], [q.s11, 'walkA', 'smiling', 'walkB', 10], [q.heading, 'pointUp', 'smiling']])} at={P(lerp(160, 1500, span(f, q.s11, q.heading)), lerp(1000, 860, span(f, q.s11, q.heading)), 0.7)} f={f} />
          <Cast who="aiGran" pose={act(f, [[q.s10, 'waveA', 'smiling', 'waveB', 12]])} at={P(1780, 720, 0.62)} f={f} flip seed={2} />
        </g>
      })()}
      <WGrade id="ah" tint="#FFC27A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s6 - 4} /><Flash f={f} at={q.s8 - 4} /><Flash f={f} at={q.s10 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ aix-name (s12–s15)
const KN = {
  s12: 's12', start: 's12:start', name: 's12:name',
  s13: 's13', words: 's13:words', artificial: 's13:artificial', research: 's13:research', plan: 's13:plan', fiftyfive: 's13:fiftyfive', summer: 's13:summer', workshop: 's13:workshop', dartmouth: 's13:dartmouth', fiftysix: 's13:fiftysix',
  s14: 's14', bold: 's14:bold', every: 's14:every', learning: 's14:learning', described: 's14:described', machine: 's14:machine', copy: 's14:copy',
  s15: 's15', today: 's15:today', computers: 's15:computers', human: 's15:human', thinking: 's15:thinking', seeing: 's15:seeing', talking: 's15:talking', deciding: 's15:deciding',
}
const Name: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KN)
  const shot = cut(f, [[0, 'typewriter'], [q.dartmouth - 30, 'lawn'], [q.s15 - 4, 'today']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'typewriter' && (() => {
        // # 1955: a desk lamp, a typewriter, the paper rolls up with ARTIFICIAL INTELLIGENCE typed letter by letter
        const txt = 'ARTIFICIAL INTELLIGENCE'
        const n = Math.round(lerp(0, txt.length, span(f, q.artificial - 10, q.plan)))
        return <g>
          <rect width={W} height={H} fill="#3A3028" />
          <path d="M600 0 L380 900 H1240 L1020 0 Z" fill="#FFE8B0" opacity={0.12} />
          <rect x={0} y={760} width={W} height={H - 760} fill="#6A4A30" />
          <g transform="translate(860 760)"><rect x={-320} y={-160} width={640} height={160} rx={24} fill="#3A4A3A" stroke={INK} strokeWidth={6} />{Array.from({ length: 30 }, (_, k) => <circle key={k} cx={-260 + (k % 10) * 58} cy={-110 + Math.floor(k / 10) * 40} r={16} fill="#E8E0D0" stroke={INK} strokeWidth={3} />)}
            <rect x={-260} y={-480 - 20 * span(f, q.artificial, q.plan)} width={520} height={340} fill="#FFFDF0" stroke={INK} strokeWidth={4} />
            <text x={-230} y={-420 - 20 * span(f, q.artificial, q.plan)} style={BB(24)} fill={C.grey}>A PROPOSAL FOR THE SUMMER RESEARCH PROJECT</text>
            <text x={0} y={-340 - 20 * span(f, q.artificial, q.plan)} textAnchor="middle" style={BB(48)} fill={INK}>{txt.slice(0, n)}</text>
            {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M-220 ${-280 + k * 30 - 20 * span(f, q.artificial, q.plan)} H${220 - k * 30}`} stroke={C.grey} strokeWidth={5} opacity={on(f, q.plan + k * 4, 6)} />)}</g>
          <Calendar x={1600} y={300} top="YEAR" big="1955" c={C.red} s={0.9} />
          <Cast who="rtRetired" pose={act(f, [[q.s12, 'typeSit', 'thinking'], [q.words, 'typeSit', 'smiling']])} at={P(420, 1000, 0.84)} f={f} seed={6} />
        </g>
      })()}
      {shot === 'lawn' && (() => {
        // # summer 1956: a college lawn, a brick hall with a clock tower, researchers at blackboards; the bold idea chalked
        return <g>
          <Grad id="an-sky" top="#86CCFF" bottom="#FFF4D8" />
          <g transform="translate(960 640)"><rect x={-500} y={-300} width={1000} height={300} fill="#B85A3A" stroke={INK} strokeWidth={6} />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-460 + k * 94} y={-250} width={56} height={90} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}<rect x={-80} y={-500} width={160} height={200} fill="#B85A3A" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-420} r={50} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M0 -420 L0 -450 M0 -420 L22 -420" stroke={INK} strokeWidth={5} /><path d="M-100 -500 L0 -580 L100 -500 Z" fill="#3A4A3A" stroke={INK} strokeWidth={5} /></g>
          <rect x={0} y={640} width={W} height={H - 640} fill="#7CC864" />
          <Calendar x={1740} y={200} top="SUMMER" big="1956" c={C.green} s={0.9} />
          <Board x={960} y={110} w={640} h={70} c={C.navy} o={on(f, q.workshop, 8)}><text x={0} y={24} textAnchor="middle" style={BB(46)} fill={C.gold}>SUMMER WORKSHOP · DARTMOUTH COLLEGE</text></Board>
          {/* blackboard with the bold idea */}
          <g transform="translate(560 820)"><path d="M-300 160 L-260 -200 M300 160 L260 -200" stroke={C.wood2} strokeWidth={14} /><rect x={-320} y={-260} width={640} height={300} rx={10} fill="#2E3A34" stroke={C.wood} strokeWidth={14} />
            <text y={-170} textAnchor="middle" style={BB(40)} fill="#FFFFFF" opacity={on(f, q.every, 8)}>EVERY PART OF LEARNING</text>
            <text y={-110} textAnchor="middle" style={BB(40)} fill="#FFFFFF" opacity={on(f, q.described, 8)}>DESCRIBED SO EXACTLY</text>
            <text y={-50} textAnchor="middle" style={BB(40)} fill={C.sun} opacity={on(f, q.copy, 8)}>A MACHINE COULD COPY IT</text></g>
          {['rtRetired', 'lawyer', 'plDad', 'coder'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s13, 'talk', 'smiling'], [q.bold + k * 4, k % 2 ? 'pointUp' : 'explain', 'thinking'], [q.copy, k === 0 ? 'point' : 'clapA', 'smiling']])} at={P(1040 + k * 220, 1060, 0.72)} f={f} flip={k > 1} seed={k + 2} />)}
        </g>
      })()}
      {shot === 'today' && (() => {
        // # today: one AI word bubble splits into three jobs — SEEING (a camera eye), TALKING (a speech bubble), DECIDING (a fork in the road)
        const items = [['SEEING', q.seeing], ['TALKING', q.talking], ['DECIDING', q.deciding]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#EAF8F4" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#D8F0E8" strokeWidth={4} />)}
          <g transform="translate(960 220)"><rect x={-260} y={-70} width={520} height={140} rx={30} fill={C.teal} stroke={INK} strokeWidth={6} /><text y={24} textAnchor="middle" style={BB(60)} fill="#FFFFFF">AI = HUMAN-LIKE WORK</text></g>
          {items.map(([t, at], k) => <g key={t} transform={`translate(${420 + k * 540} 620) scale(${0.85 + 0.15 * pop(f, at)})`} opacity={0.35 + 0.65 * on(f, at, 8)}>
            <circle r={170} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
            {k === 0 && <g><ellipse rx={100} ry={56} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle r={40} fill={C.teal} stroke={INK} strokeWidth={5} /><circle r={16} fill={INK} /></g>}
            {k === 1 && <g><path d="M-100 -60 H100 V40 H-20 L-60 80 L-50 40 H-100 Z" fill={C.sun} stroke={INK} strokeWidth={6} /><path d="M-60 -20 H60 M-60 10 H30" stroke={INK} strokeWidth={8} /></g>}
            {k === 2 && <g><path d="M0 100 V0 L-80 -90 M0 0 L80 -90" stroke={INK} strokeWidth={14} fill="none" /><path d="M-100 -80 L-80 -110 L-60 -80" fill={C.green} stroke={INK} strokeWidth={4} /><path d="M60 -80 L80 -110 L100 -80" fill={C.red} stroke={INK} strokeWidth={4} /></g>}
            <text y={230} textAnchor="middle" style={BB(56)} fill={INK}>{t}</text>
          </g>)}
          <path d="M960 290 L420 450 M960 290 L960 450 M960 290 L1500 450" stroke={C.teal} strokeWidth={6} strokeDasharray="14 10" opacity={on(f, q.computers, 8)} />
        </g>
      })()}
      <WGrade id="an" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.dartmouth - 30} /><Flash f={f} at={q.s15 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ aix-rules (s16–s25)
const KR = {
  s16: 's16', decades: 's16:decades', tried: 's16:tried', obvious: 's16:obvious', writing: 's16:writing', rules: 's16:rules', hand: 's16:hand',
  s17: 's17', computer: 's17:computer', tell: 's17:tell', ripe: 's17:ripe', unripe: 's17:unripe',
  s18: 's18', rule: 's18:rule', red: 's18:red', ripe18: "s18:it's",
  s19: 's19', yellow: 's19:yellow', striped: 's19:striped', shade: 's19:shade', brown: 's19:brown',
  s20: 's20', add: 's20:add', another: 's20:another', hundred: 's20:hundred', fooled: 's20:fooled',
  s21: 's21', handwritten: 's21:handwritten', neat: 's21:neat', tidy: 's21:tidy', chess: 's21:chess',
  s22: 's22', may: 's22:may', ninetyseven: 's22:ninetyseven', deep: 's22:deep', blue: 's22:blue', beat: 's22:beat', champion: 's22:champion',
  s23: 's23', checking: 's23:checking', two: 's23:two', million: 's23:million', positions: 's23:positions', second: 's23:second', scoring: 's23:scoring', rules23: 's23:rules',
  s24: 's24', real: 's24:real', world: 's24:world', chessboard: 's24:chessboard',
  s25: 's25', nobody: 's25:nobody', rule25: 's25:rule', face: 's25:face', voice: 's25:voice', tomato: 's25:tomato',
}
const Rules: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'desk'], [q.s19 - 4, 'fooled'], [q.s21 - 4, 'chess'], [q.s24 - 4, 'messy']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'desk' && (() => {
        // # a coder at a desk writes rules by hand into a fat rulebook; a conveyor of tomatoes passes a sorting gate: IF RED → RIPE
        return <g>
          <rect width={W} height={H} fill="#F4EEE0" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#EDE4D0" strokeWidth={30} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B89878" />
          <rect x={160} y={660} width={700} height={36} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} />
          <g transform="translate(560 650)"><rect x={-180} y={-80} width={360} height={80} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><path d="M0 -80 V0" stroke={INK} strokeWidth={4} />{Array.from({ length: 4 }, (_, k) => <path key={k} d={`M-160 ${-64 + k * 16} H-20 M20 ${-64 + k * 16} H160`} stroke={C.grey} strokeWidth={4} opacity={on(f, q.writing + k * 6, 6)} />)}<text y={-96} textAnchor="middle" style={BB(32)} fill={INK}>RULEBOOK</text></g>
          {/* conveyor + sorting gate */}
          <rect x={960} y={760} width={860} height={40} fill="#5A6A88" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 5 }, (_, k) => { const t = ((f - q.s17) / 90 + k / 5) % 1; const x = lerp(980, 1800, t); return f > q.s17 - 20 && <Tomato key={k} x={x} y={730} s={0.8} kind={k % 3 === 1 ? 'green' : 'red'} /> })}
          <g transform="translate(1380 760)"><rect x={-90} y={-260} width={20} height={260} fill={C.blue} /><rect x={70} y={-260} width={20} height={260} fill={C.blue} /><rect x={-110} y={-320} width={220} height={70} rx={10} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={-272} textAnchor="middle" style={BB(36)} fill={INK} opacity={on(f, q.rule, 8)}>IF RED → RIPE</text></g>
          <Cast who="coder" pose={act(f, [[q.s16, 'typeSit', 'thinking'], [q.hand, 'typeSit', 'neutral'], [q.s18, 'point', 'smiling'], [q.ripe18, 'thumbsUp', 'smiling']])} at={P(300, FL + 60, 0.84)} f={f} seed={2} />
          <Calendar x={1700} y={220} top="FOR" big="DECADES" c={C.coral} s={0.8} />
        </g>
      })()}
      {shot === 'fooled' && (() => {
        // # a yellow ripe one, a striped one, a red one in shade (looks brown) slip past wrongly; more rules pile up; still fooled
        const pages = Math.round(lerp(1, 100, span(f, q.add, q.fooled)))
        return <g>
          <rect width={W} height={H} fill="#F4EEE0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B89878" />
          {/* the three tricky tomatoes with WRONG stamps */}
          {[['yellow', q.yellow, 'SAYS: UNRIPE'], ['striped', q.striped, 'SAYS: ???'], ['brown', q.brown, 'SAYS: ROTTEN']].map(([kd, at, msg], k) => <g key={k} transform={`translate(${300 + k * 360} 420)`}><Tomato x={0} y={0} s={2.2} kind={kd as 'yellow'} o={on(f, at as number, 8)} />
            {k === 2 && <path d="M-160 -160 L60 -160 L120 120 L-100 120 Z" fill="#2A3450" opacity={0.35 * on(f, q.shade, 8)} />}
            <g transform="translate(0 150) rotate(-8)" opacity={on(f, (at as number) + 8, 6)}><rect x={-120} y={-30} width={240} height={60} rx={8} fill="none" stroke={C.red} strokeWidth={6} /><text y={14} textAnchor="middle" style={BB(36)} fill={C.red}>{msg as string}</text></g></g>)}
          {/* rule pages stacking up */}
          <g transform="translate(1500 900)">{Array.from({ length: Math.min(30, Math.ceil(pages / 3.4)) }, (_, k) => <rect key={k} x={-130 + (rr(k) - 0.5) * 20} y={-20 - k * 16} width={260} height={16} fill="#FFFDF0" stroke={INK} strokeWidth={2} />)}<text y={60} textAnchor="middle" style={BB(46)} fill={INK}>{pages} RULES</text></g>
          <g transform="translate(1500 200)" opacity={on(f, q.fooled, 8)}><rect x={-180} y={-50} width={360} height={100} rx={12} fill={C.red} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(60)} fill="#FFFFFF">STILL FOOLED</text></g>
          <Cast who="coder" pose={act(f, [[q.s19, 'scratchHead', 'thinking'], [q.add, 'type', 'neutral'], [q.hundred, 'type', 'worried'], [q.fooled, 'facepalm', 'worried']])} at={P(1180, FL + 80, 0.82)} f={f} seed={2} />
        </g>
      })()}
      {shot === 'chess' && (() => {
        // # a neat chessboard; May 1997, a hall with a room-sized DEEP BLUE cabinet vs the world champion; 200M positions a second
        const champ = f >= q.s22
        const pos = Math.round(lerp(0, 200, span(f, q.two, q.second)))
        return <g>
          <rect width={W} height={H} fill={champ ? '#1E2236' : '#EEF2FA'} />
          <g transform={`translate(${champ ? 960 : 960} ${champ ? 760 : 560}) scale(${champ ? 0.6 : 1})`}>
            {Array.from({ length: 64 }, (_, k) => <rect key={k} x={-320 + (k % 8) * 80} y={-320 + Math.floor(k / 8) * 80} width={80} height={80} fill={(k + Math.floor(k / 8)) % 2 ? '#8A5A3A' : '#F4E0C0'} />)}
            <rect x={-320} y={-320} width={640} height={640} fill="none" stroke={INK} strokeWidth={8} />
            {[[1, 6], [3, 7], [4, 4], [6, 1], [2, 0]].map(([cx, cy], k) => <g key={k} transform={`translate(${-280 + cx * 80} ${-280 + cy * 80})`}><circle r={26} fill={k % 2 ? INK : '#FFFFFF'} stroke={INK} strokeWidth={4} /><rect x={-14} y={-50} width={28} height={30} rx={6} fill={k % 2 ? INK : '#FFFFFF'} stroke={INK} strokeWidth={3} /></g>)}
          </g>
          {!champ && <Board x={960} y={110} w={520} h={80} c={C.navy} o={on(f, q.neat, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>NEAT AND TIDY</text></Board>}
          {champ && <g>
            <g transform="translate(360 960)"><rect x={-180} y={-560} width={360} height={560} rx={14} fill="#1E3A7A" stroke={INK} strokeWidth={6} />{Array.from({ length: 18 }, (_, k) => <circle key={k} cx={-120 + (k % 6) * 48} cy={-480 + Math.floor(k / 6) * 50} r={9} fill={(k + Math.floor(f / 4)) % 3 ? '#5AE08A' : '#FFD25A'} />)}<text y={-200} textAnchor="middle" style={BB(56, 4)} fill="#FFFFFF">DEEP BLUE</text></g>
            <Board x={960} y={160} w={720} h={170} c="#0A1E2A" o={on(f, q.checking, 8)}><text x={0} y={-30} textAnchor="middle" style={BB(40)} fill="#9AF0E0">POSITIONS CHECKED EVERY SECOND</text><text x={0} y={56} textAnchor="middle" style={BB(100)} fill={C.gold}>~{pos}M</text></Board>
            <Calendar x={1760} y={260} top="MAY" big="1997" c={C.red} s={0.8} />
            <Cast who="plDad" pose={act(f, [[q.s22, 'think', 'thinking'], [q.beat, 'shock', 'shocked'], [q.champion, 'facepalm', 'worried']])} at={P(1480, 1060, 0.86)} f={f} flip seed={5} />
            <g transform="translate(360 300)" opacity={on(f, q.rules23, 8)}><rect x={-160} y={-40} width={320} height={80} rx={10} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(32)} fill={INK}>SCORED WITH HUMAN RULES</text></g>
          </g>}
        </g>
      })()}
      {shot === 'messy' && (() => {
        // # the chessboard is blown off a busy street: a thousand faces, voices (sound waves) and tomatoes — the rulebook bursts
        const burst = on(f, q.nobody, 14)
        return <g>
          <Grad id="am-sky" top="#86CCFF" bottom="#FFF0D8" />
          {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 140} y={360 + rr(k) * 160} width={130} height={700} fill={['#F0D0C0', '#D8E0F0', '#E0F0D8'][k % 3]} stroke={INK} strokeOpacity={0.4} strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          {Array.from({ length: 22 }, (_, k) => <Mini key={k} x={60 + k * 86} y={FL + 50 + (k % 3) * 16} s={2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 6 + k)) * 6} />)}
          {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${200 + k * 220} 300 q20 -30 40 0 t40 0 t40 0`} stroke={C.teal} strokeWidth={5} fill="none" opacity={on(f, q.voice, 8)} />)}
          {Array.from({ length: 10 }, (_, k) => <Tomato key={k} x={150 + k * 180} y={760 - (k % 2) * 40} s={0.7} kind={(['red', 'yellow', 'striped', 'green', 'brown'] as const)[k % 5]} o={on(f, q.tomato + k, 6)} />)}
          <g transform="translate(960 480)"><rect x={-160} y={-110} width={320} height={220} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" style={BB(46)} fill={INK}>RULEBOOK</text>
            {Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2; return <rect key={k} x={Math.cos(a) * 400 * burst - 40} y={Math.sin(a) * 300 * burst - 26} width={80} height={52} fill="#FFFDF0" stroke={INK} strokeWidth={3} opacity={burst} transform={`rotate(${k * 30 * burst} ${Math.cos(a) * 400 * burst} ${Math.sin(a) * 300 * burst})`} /> })}</g>
          <Board x={960} y={110} w={560} h={80} c={C.navy} o={on(f, q.real, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>THE REAL WORLD IS MESSY</text></Board>
        </g>
      })()}
      <WGrade id="ar" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s19 - 4} /><Flash f={f} at={q.s21 - 4} /><Flash f={f} at={q.s22} /><Flash f={f} at={q.s24 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ aix-learn (s26–s40)
const KL = {
  s26: 's26', modern: 's26:modern', flips: 's26:flips', idea: 's26:idea',
  s27: 's27', rules: 's27:rules', show: 's27:show', examples: 's27:examples', find: 's27:find', itself: 's27:itself',
  s28: 's28', called: 's28:called', machine: 's28:machine', learning: 's28:learning',
  s29: 's29', teach: 's29:teach', tomatoes: 's29:tomatoes',
  s30: 's30', inside: 's30:inside', huge: 's30:huge', numbers: 's30:numbers', knobs: 's30:knobs', radio: 's30:radio',
  s31: 's31', knob: 's31:knob', clue: 's31:clue', red: 's31:red', shiny: 's31:shiny', skin: 's31:skin',
  s32: 's32', start: 's32:start', random: 's32:random', nothing: 's32:nothing',
  s33: 's33', one: 's33:one', photo: 's33:photo', guess: 's33:guess', thirty: 's33:thirty', ripe: "s33:it's",
  s34: 's34', one34: 's34:one', ripe34: 's34:ripe', said35: 's35:said', thirty35: 's35:thirty', two: 's34:two', right: 's34:right', answer: 's34:answer', hundred: 's34:hundred',
  s35: 's35', three: 's35:three', wrong: 's35:wrong', seventy: 's35:seventy', off: 's35:off',
  s36: 's36', four: 's36:four', turns: 's36:turns', tiny: 's36:tiny', direction: 's36:direction', less: 's36:less',
  s37: 's37', next: 's37:next', millions: 's37:millions', times: 's37:times',
  s38: 's38', single: 's38:single', clever: 's38:clever',
  s39: 's39', tomatoes39: 's39:tomatoes', even39: 's39:even', ones39: 's39:ones', enough: 's39:enough', settle: 's39:settle', pattern: 's39:pattern', spots: 's39:spots', never: 's39:never', before: 's39:before',
  s40: 's40', whole: 's40:whole', trick: 's40:trick', guess40: 's40:guess', check: 's40:check', nudge: 's40:nudge', repeat: 's40:repeat',
}
const Learn: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'album'], [q.s30 - 4, 'radio'], [q.s33 - 4, 'steps'], [q.s37 - 4, 'stream'], [q.s40 - 4, 'loop']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'album' && (() => {
        // # the rulebook flips over and opens as a photo album of tomato examples; a crate stencilled MACHINE LEARNING
        const flip = on(f, q.flips, 16)
        return <g>
          <rect width={W} height={H} fill="#F0F8E8" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 170} 0 V${H}`} stroke="#E4F0D8" strokeWidth={40} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A078" />
          <g transform={`translate(760 480) scale(${lerp(1, -1, flip) || 0.01} 1)`}><rect x={-300} y={-220} width={600} height={440} rx={14} fill={flip > 0.5 ? '#3E8A5A' : '#8A3A2A'} stroke={INK} strokeWidth={6} />{flip < 0.5 && <g><text y={-20} textAnchor="middle" style={BB(90)} fill={C.gold}>RULEBOOK</text><text y={60} textAnchor="middle" style={BB(40)} fill="#FFE8C8">IF RED → RIPE …</text></g>}</g>
          {flip > 0.5 && <g transform="translate(760 480)">
            <rect x={-300} y={-220} width={600} height={440} rx={14} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><path d="M0 -220 V220" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(${-225 + (k % 4) * 150} ${-110 + Math.floor(k / 4) * 220}) scale(${pop(f, q.examples + k * 3)})`}><rect x={-60} y={-80} width={120} height={160} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><Tomato x={0} y={-10} s={0.9} kind={(['red', 'yellow', 'striped', 'green', 'red', 'brown', 'red', 'yellow'] as const)[k]} /><text y={64} textAnchor="middle" style={BB(22)} fill={k === 3 ? C.red : C.green2}>{k === 3 ? 'UNRIPE' : 'RIPE'}</text></g>)}
          </g>}
          <text x={760} y={210} textAnchor="middle" style={BB(56)} fill={INK} opacity={on(f, q.show, 8)}>SHOW IT EXAMPLES</text>
          <g transform="translate(1500 900)" opacity={on(f, q.called, 8)}><rect x={-220} y={-180} width={440} height={180} fill={C.wood} stroke={INK} strokeWidth={6} /><text y={-80} textAnchor="middle" style={BB(56)} fill="#FFFFFF">MACHINE</text><text y={-24} textAnchor="middle" style={BB(56)} fill="#FFFFFF">LEARNING</text></g>
          <Cast who="aiGran" pose={act(f, [[q.s26, 'present', 'smiling'], [q.examples, 'hold', 'smiling'], [q.s29, 'waveA', 'smiling', 'waveB', 12]])} at={P(1320, FL + 80, 0.84)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'radio' && (() => {
        // # the learning machine opens like an old radio: hundreds of knobs, each tagged to a clue (RED? SHINY?); all set at random
        const z = on(f, q.knob, 20)
        return <g>
          <rect width={W} height={H} fill="#16283A" />
          {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={rr(k + 1) * 500} r={2} fill="#9AF0E0" opacity={0.5} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E3448" />
          <KnobRadio x={lerp(960, 760, z)} y={FL} s={lerp(1.2, 1.5, z)} f={f} rows={5} spin={on(f, q.random, 10) * Math.sin(f / 3)} label={f >= q.numbers ? '1,000,000s OF NUMBERS' : 'LEARNING MACHINE'} />
          {[['HOW RED?', q.red], ['HOW SHINY?', q.shiny]].map(([t, at], k) => <g key={t as string} transform={`translate(${1400 + k * 40} ${300 + k * 200}) scale(${pop(f, at as number)})`}><rect x={-140} y={-40} width={280} height={80} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(44)} fill={INK}>{t as string}</text><path d={`M-140 0 L${-380 - k * 60} ${120 + k * 40}`} stroke={C.sun} strokeWidth={5} strokeDasharray="12 8" /></g>)}
          <g transform="translate(1520 820)" opacity={on(f, q.nothing, 8)}><rect x={-200} y={-46} width={400} height={92} rx={14} fill={C.red} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill="#FFFFFF">KNOWS NOTHING</text></g>
        </g>
      })()}
      {shot === 'steps' && (() => {
        // # the four steps on a lab bench: photo in → GUESS 30% gauge; the answer card 100%; a ruler: 70 POINTS OFF; every knob nudges a hair
        const gauge = f < q.s35 ? 30 : lerp(30, 30, 1)
        const nudge = on(f, q.turns, 10)
        const step = f < q.s34 ? 1 : f < q.s35 ? 2 : f < q.s36 ? 3 : 4
        return <g>
          <rect width={W} height={H} fill="#EAF6F2" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#D8EEE6" strokeWidth={4} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8C0" />
          <KnobRadio x={760} y={FL} s={1.05} f={f} rows={4} spin={nudge * 0.15 * Math.sin(f / 2) * (step === 4 ? 1 : 0)} label="GUESS-O-METER" />
          {/* photo going in */}
          <g transform={`translate(${lerp(200, 420, on(f, q.photo, 14))} 520)`} opacity={on(f, q.photo - 6, 6)}><rect x={-70} y={-90} width={140} height={180} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><Tomato x={0} y={-10} s={1} /></g>
          {/* guess gauge */}
          <g transform="translate(1260 380)"><path d="M-160 0 A160 160 0 0 1 160 0" fill="none" stroke={INK} strokeWidth={8} /><path d="M-160 0 A160 160 0 0 1 160 0" fill="none" stroke={C.green} strokeWidth={20} strokeDasharray={`${(gauge / 100) * 503} 600`} opacity={on(f, q.guess, 8)} />
            <text y={-40} textAnchor="middle" style={BB(80)} fill={INK} opacity={on(f, q.thirty, 8)}>30% SURE</text>
            {step >= 2 && <g transform="translate(260 -60)"><rect x={-110} y={-60} width={220} height={120} rx={12} fill={C.mint} stroke={INK} strokeWidth={5} /><text y={-14} textAnchor="middle" style={BB(30)} fill={INK}>ANSWER: RIPE</text><text y={40} textAnchor="middle" style={BB(56)} fill={C.green2} opacity={on(f, q.hundred, 6)}>100%</text></g>}
            {step >= 3 && <g transform="translate(0 120)" opacity={on(f, q.wrong, 8)}><path d="M-160 0 H200" stroke={C.red} strokeWidth={10} /><path d="M-160 -16 V16 M200 -16 V16" stroke={C.red} strokeWidth={8} /><text x={20} y={70} textAnchor="middle" style={BB(56)} fill={C.red}>70 POINTS OFF</text></g>}
          </g>
          {/* step chips */}
          {[1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${300 + (k - 1) * 200} 120)`}><rect x={-80} y={-40} width={160} height={80} rx={14} fill={step >= k ? C.teal : '#C8D8D0'} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(44)} fill="#FFFFFF">STEP {k}</text></g>)}
          {step === 4 && <g transform="translate(1260 760)" opacity={on(f, q.tiny, 8)}><rect x={-260} y={-46} width={520} height={92} rx={14} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(48)} fill={INK}>EVERY KNOB: A TINY BIT</text></g>}
          <Cast who="ikLabA" pose={act(f, [[q.s33, 'offer', 'smiling'], [q.s34, 'holdUp', 'smiling'], [q.s35, 'measure', 'thinking'], [q.s36, 'reachDown', 'thinking']])} at={P(1720, FL + 80, 0.82)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'stream' && (() => {
        // # photos stream through the machine millions of times (counter spins); no single turn is clever; knobs settle;
        //   then a brand-new odd tomato comes in and a green RIPE ✓ lights
        const cnt = Math.round(Math.pow(10, lerp(1, 6.5, span(f, q.next, q.times + 20))))
        const settle = on(f, q.settle, 20)
        return <g>
          <rect width={W} height={H} fill="#16283A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E3448" />
          {f < q.s39 + 40 && Array.from({ length: 10 }, (_, k) => { const t = ((f - q.s37) / 30 + k / 10) % 1; return <g key={k} transform={`translate(${lerp(-100, 760, t)} ${400 + Math.sin(k * 3) * 120})`}><rect x={-50} y={-64} width={100} height={128} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><Tomato x={0} y={-6} s={0.7} kind={(['red', 'yellow', 'green', 'striped', 'brown'] as const)[k % 5]} /></g> })}
          <KnobRadio x={960} y={FL} s={1.15} f={f} rows={5} spin={(1 - settle) * Math.sin(f / 2) * 0.4} glow={settle} label="SETTLED" />
          <Board x={960} y={110} w={560} h={110} c="#0A1E2A"><text x={0} y={40} textAnchor="middle" style={BB(80)} fill={C.gold}>{cnt.toLocaleString('en-US')} ×</text></Board>
          <g transform="translate(400 820)" opacity={on(f, q.clever, 8) * (1 - on(f, q.s39, 8))}><rect x={-240} y={-40} width={480} height={80} rx={12} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(44)} fill={INK}>NO SINGLE TURN IS CLEVER</text></g>
          {f >= q.never - 30 && <g transform={`translate(${lerp(1900, 1520, on(f, q.never - 30, 20))} 500)`}><rect x={-80} y={-100} width={160} height={200} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><Tomato x={0} y={-10} s={1.1} kind="striped" /><text y={80} textAnchor="middle" style={BB(26)} fill={C.grey}>NEVER SEEN</text>
            <g transform="translate(0 -150)" opacity={on(f, q.spots, 8)}><circle r={50} fill={C.green} stroke={INK} strokeWidth={5} /><path d="M-22 0 L-6 18 L24 -18" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" /></g></g>}
        </g>
      })()}
      {shot === 'loop' && (() => {
        // # the whole trick: four big tiles in a loop around the radio — GUESS → CHECK → NUDGE → REPEAT, an arrow running round
        const tiles = [['GUESS', q.guess40], ['CHECK', q.check], ['NUDGE', q.nudge], ['REPEAT', q.repeat]] as [string, number][]
        const a = ((f - q.s40) * 4) % 360
        return <g>
          <rect width={W} height={H} fill="#F0F8E8" />
          <g transform="translate(960 540)">
            <circle r={330} fill="none" stroke={C.teal} strokeWidth={14} strokeDasharray="30 18" />
            <g transform={`rotate(${a})`}><path d="M0 -330 l-26 -20 l0 40 Z" fill={C.teal} transform="rotate(90 0 -330)" /></g>
            {tiles.map(([t, at], k) => { const r = (k * 90 - 90) * Math.PI / 180; return <g key={t} transform={`translate(${Math.cos(r) * 330} ${Math.sin(r) * 330}) scale(${pop(f, at)})`}><rect x={-150} y={-60} width={300} height={120} rx={20} fill={[C.sun, C.mint, C.coral, C.lilac][k]} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(66)} fill={INK}>{t}</text></g> })}
            <KnobRadio x={0} y={140} s={0.45} f={f} rows={3} spin={Math.sin(f / 4) * 0.2} />
          </g>
          <Board x={260} y={110} w={380} h={80} c={C.navy} o={on(f, q.trick, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>THE WHOLE TRICK</text></Board>
          <Cast who="hero" pose={act(f, [[q.s40, 'present', 'smiling'], [q.guess40, 'countA', 'smiling', 'countB', 10], [q.repeat, 'taDa', 'smiling']])} at={P(1720, 1060, 0.8)} f={f} flip />
        </g>
      })()}
      <WGrade id="al" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s30 - 4} /><Flash f={f} at={q.s33 - 4} /><Flash f={f} at={q.s37 - 4} /><Flash f={f} at={q.s40 - 4} />
    </g>
  )
}

export const AIX_A = [
  makePiece('aix-hook', 'Alive redraw, s1–s11: your morning table with three phones — face unlock ticking green, a red junk mail sliding into a JUNK bin, a video feed scrolling — each tagged AI; you type a birthday note in a big AI CHAT window while grandma\'s tomato-garden photo sits on the fridge and the warm reply appears word by word; a knob-covered AI radio beside an empty photo frame (?), NOT THINKING LIKE YOU; three data-centre warehouses rising as cash rains, ~$560B → $1.5B A DAY; a garden path of stepping stones WHAT IT IS → HOW IT LEARNS → HOW IT WRITES → COSTS → WHERE NEXT with grandma waving', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s2:face', 'pop', 0.05], ['s9:day', 'pop', 0.05]] }),
  makePiece('aix-name', 'Alive redraw, s12–s15: 1955, a typewriter under a desk lamp typing ARTIFICIAL INTELLIGENCE on a research proposal; summer 1956 on a college lawn before a brick clock-tower hall, SUMMER WORKSHOP · DARTMOUTH COLLEGE, researchers at a blackboard chalked EVERY PART OF LEARNING / DESCRIBED SO EXACTLY / A MACHINE COULD COPY IT; today AI = HUMAN-LIKE WORK branching into SEEING (an eye), TALKING (a speech bubble), DECIDING (a fork in the road)', {
    mood: 'light', Component: Name, beats: Object.values(KN), sfx: [['s13:fiftysix', 'pop', 0.05]] }),
  makePiece('aix-rules', 'Alive redraw, s16–s25: a coder handwriting a RULEBOOK while tomatoes ride a conveyor through an IF RED → RIPE gate (FOR DECADES); a yellow ripe tomato SAYS: UNRIPE, a striped one ???, a red one in shade ROTTEN, the rule pile climbing to 100 RULES, STILL FOOLED; a NEAT AND TIDY chessboard, then May 1997 a room-sized DEEP BLUE cabinet with blinking lights beats a stunned champion, ~200M POSITIONS CHECKED EVERY SECOND, SCORED WITH HUMAN RULES; a busy street of faces, sound waves and all kinds of tomatoes as the rulebook bursts apart, THE REAL WORLD IS MESSY', {
    mood: 'light', Component: Rules, beats: Object.values(KR), sfx: [['s20:fooled', 'tick', 0.05], ['s22:beat', 'pop', 0.05]] }),
  makePiece('aix-learn', 'Alive redraw, s26–s40: the rulebook flips into a photo album of labelled tomato examples (SHOW IT EXAMPLES) beside a MACHINE LEARNING crate, grandma holding photos; the learning machine as an old radio full of teal knobs tagged HOW RED? HOW SHINY?, spun to random, KNOWS NOTHING; STEP 1–4 on a lab bench — photo in, 30% SURE gauge, ANSWER: RIPE 100%, 70 POINTS OFF ruler, EVERY KNOB: A TINY BIT; photos streaming through while a counter races to millions, NO SINGLE TURN IS CLEVER, the knobs settle and glow and a NEVER SEEN striped tomato gets a green tick; the loop GUESS → CHECK → NUDGE → REPEAT around the radio, THE WHOLE TRICK', {
    mood: 'light', Component: Learn, beats: Object.values(KL), sfx: [['s35:off', 'tick', 0.05], ['s39:spots', 'pop', 0.06]] }),
]
