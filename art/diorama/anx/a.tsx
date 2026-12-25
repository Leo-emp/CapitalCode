// ============================================================
// ANX part a — Anthropic full story redraw, s1–s33.
// anr-hook (s1–s9): you ask an AI to fix an email / explain a letter; who's behind the answer and how do they make money?
//   one company is Anthropic, its AI is Claude; <6 years ago a small group of researchers who'd just quit; today money
//   at ~$81B a year pace; next week anyone can buy a piece on the stock market; how does a chatbot maker get that big
//   that fast? no tech knowledge needed; a road of 7 stops: CAME FROM · MAKES · MAKES MONEY · MONEY GOES · IN CHARGE ·
//   FIGHTS · NEXT WEEK.
// anr-origin (s10–s19): starts at another AI lab, OpenAI; 2020 Dario Amodei VP of research, sister Daniela too; their
//   team helped build early writing AIs (GPT-2, GPT-3); they noticed: make it bigger (more text, more computer power) →
//   smarter in a steady, predictable way; exciting but worrying — powerful very fast before anyone knew how to keep it
//   safe; differences over direction → they left; Jan 2021 seven of them started Anthropic; Dario CEO, Daniela president.
// anr-pbc (s20–s26): set up as a public benefit corporation; a normal company's job = make money for owners; a PBC must
//   also weigh a mission written into its rules: develop advanced AI responsibly for the long-term benefit of humanity;
//   plan: build it themselves at the front of the field so they can study how to make it safe; May: raised $124M; but
//   that money would soon look tiny.
// anr-llm (s27–s33): one main thing: Claude, a large language model — a program that reads and writes language; built
//   in 3 steps; step 1: shown huge text + code, learns by guessing the next word over and over; "the cat sat on the ___"
//   → mat; repeated across every subject it picks up grammar, facts, how ideas fit; but then it only continues text —
//   not a helpful assistant yet.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { Rack } from '../oax/a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # this video's motif: a warm clay-orange assistant card (generic — no real logo), with a typing line
export const CLAY = '#D97757'
export const Asst: React.FC<{ x: number; y: number; s?: number; f: number; label?: string; lines?: number; o?: number }> = ({ x, y, s = 1, f, label = 'CLAUDE', lines = 3, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-220} y={-150} width={440} height={300} rx={28} fill="#FBF4EC" stroke={INK} strokeWidth={6} />
    <rect x={-220} y={-150} width={440} height={64} rx={28} fill={CLAY} stroke={INK} strokeWidth={6} />
    <g transform="translate(-170 -118)">{Array.from({ length: 8 }, (_, k) => <path key={k} d="M0 0 L0 -18" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" transform={`rotate(${k * 45})`} />)}</g>
    <text x={-130} y={-104} style={BB(36)} fill="#FFFFFF">{label}</text>
    {Array.from({ length: lines }, (_, k) => <rect key={k} x={-180} y={-50 + k * 50} width={Math.min(360, ((f * 6 + k * 120) % 520))} height={22} rx={11} fill="#E8D8C8" />)}
  </g>
)
// # a generic research lab building with a sign
export const Lab: React.FC<{ x: number; y: number; s?: number; sign: string; col?: string }> = ({ x, y, s = 1, sign, col = '#E8EEF4' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-380} y={-460} width={760} height={460} fill={col} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-330 + (k % 6) * 112} y={-400 + Math.floor(k / 6) * 140} width={80} height={90} fill="#BDE6FF" stroke={INK} strokeWidth={3} />)}
    <rect x={-70} y={-140} width={140} height={140} fill="#5A6070" stroke={INK} strokeWidth={5} />
    <rect x={-260} y={-540} width={520} height={80} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-486} textAnchor="middle" style={BB(46)} fill={INK}>{sign}</text>
  </g>
)

// ------------------------------------------------------------ anr-hook (s1–s9)
const KH = {
  s1: 's1', asked: 's1:asked', ai: 's1:ai', fix: 's1:fix', email: 's1:email', explain: 's1:explain', letter: 's1:letter', understand: 's1:understand',
  s2: 's2', wondered: 's2:wondered', behind: 's2:behind', answer: 's2:answer', money: 's2:money',
  s3: 's3', companies: 's3:companies', called: 's3:called', anthropic: 's3:anthropic', claude: 's3:claude',
  s4: 's4', less: 's4:less', six: 's4:six', small: 's4:small', group: 's4:group', researchers: 's4:researchers', quit: 's4:quit', jobs: 's4:jobs',
  s5: 's5', today: 's5:today', brings: 's5:brings', pace: 's5:pace', eightyone: 's5:eightyone', billion: 's5:billion', year: 's5:year',
  s6: 's6', next: 's6:next', week: 's6:week', plan: 's6:plan', anyone: 's6:anyone', buy: 's6:buy', piece: 's6:piece', stock: 's6:stock', market: 's6:market',
  s7: 's7', thinking: "s7:you're", chatbot: 's7:chatbot', big: 's7:big', fast: 's7:fast',
  s8: 's8', need: "s8:don't", tech: 's8:tech', follow: 's8:follow',
  s9: 's9', whole: 's9:whole', story: 's9:story', came: 's9:came', makes: 's9:makes', money9: 's9:money', goes: 's9:goes', charge: 's9:charge', fights: 's9:fights', picked: 's9:picked', step9: 's9:step', time9: 's9:time', happens9: 's9:happens', week9: 's9:week',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'desk'], [q.s3 - 4, 'reveal'], [q.s4 - 4, 'quit'], [q.s5 - 4, 'pace'], [q.s6 - 4, 'market'], [q.s7 - 4, 'think'], [q.s9 - 4, 'road']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'desk' && (() => {
        // # you at a kitchen table with a laptop: a messy email gets tidied, a confusing letter gets explained; then a
        //   curtain behind the screen: WHO'S BEHIND THE ANSWER? and a $ ? sign
        const ph = f < q.s2 ? 0 : 1
        return <g>
          <rect width={W} height={H} fill="#F6EEE4" />
          <Window id="anh-w" x={1500} y={160} w={360} h={300} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          <rect x={300} y={700} width={1000} height={34} fill={C.wood} stroke={INK} strokeWidth={5} />
          <g transform="translate(760 560)"><rect x={-260} y={-200} width={520} height={330} rx={16} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-230} y={-172} width={460} height={270} fill="#FBF4EC" />
            <g opacity={0.4 + 0.6 * on(f, q.email, 8)}><text x={-200} y={-130} style={BB(28)} fill={INK}>EMAIL</text>{Array.from({ length: 4 }, (_, k) => <rect key={k} x={-200} y={-110 + k * 34} width={lerp(380 - (k % 2) * 140, 380, on(f, q.fix, 20))} height={16} rx={8} fill={on(f, q.fix, 20) > 0.5 ? '#9ACF8A' : '#E89A8A'} transform={`rotate(${(1 - on(f, q.fix, 20)) * ((k % 2) * 4 - 2)} -200 ${-110 + k * 34})`} />)}</g>
            <g opacity={on(f, q.letter, 8)}><text x={-200} y={60} style={BB(28)} fill={INK}>LETTER → PLAIN WORDS</text></g></g>
          <rect x={460} y={734} width={600} height={20} fill="#3A3A44" />
          <Cast who="hero" pose={act(f, [[0, 'type', 'neutral'], [q.fix, 'type', 'smiling'], [q.s2, 'think', 'neutral'], [q.money, 'scratchHead', 'neutral']])} at={P(1300, FL + 80, 0.78)} f={f} flip />
          {ph === 1 && <g><path d={`M300 120 Q${560 + Math.sin(f / 10) * 40} 400 300 700`} stroke="#8A2A2A" strokeWidth={60} fill="none" opacity={0.85} /><Tag x={760} y={120} t="WHO'S BEHIND THAT ANSWER?" s={0.8} fill={C.paper} o={on(f, q.behind, 8)} /><g transform={`translate(1500 600) scale(${pop(f, q.money)})`}><circle r={80} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(80)} fill={INK}>$?</text></g></g>}
        </g>
      })()}
      {shot === 'reveal' && (() => {
        // # the curtain whips aside: a building with ANTHROPIC on the roof, and a big orange assistant card CLAUDE floating out
        const open = on(f, q.anthropic, 16)
        return <g>
          <Grad id="anr-sky" top="#F4C8A8" bottom="#FFF4EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B49A" />
          <Lab x={640} y={FL} sign="ANTHROPIC" col="#F2E6DA" />
          <Asst x={1380} y={lerp(700, 420, on(f, q.claude, 16))} s={1.1} f={f} o={0.35 + 0.65 * on(f, q.claude, 8)} />
          <rect x={0} y={0} width={960 * (1 - open)} height={H} fill="#8A2A2A" /><rect x={W - 960 * (1 - open)} y={0} width={960 * (1 - open)} height={H} fill="#8A2A2A" />
          <Tag x={1380} y={140} t="ITS AI IS CALLED CLAUDE" s={0.7} fill={C.paper} o={on(f, q.claude, 8)} />
        </g>
      })()}
      {shot === 'quit' && (() => {
        // # a calendar flips back "LESS THAN 6 YEARS AGO"; a small band of researchers walk out of a building carrying boxes
        return <g>
          <Grad id="anq-sky" top="#BDD8F0" bottom="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          <Lab x={360} y={FL} s={0.8} sign="OLD JOB" />
          {['coder', 'bbSara', 'lawyer', 'plMum', 'msFounderA'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s4, 'walkA', 'smiling', 'walkB', 10], [q.jobs, 'carry', 'smiling', 'walkB', 10]])} at={P(lerp(600 + k * 150, 1100 + k * 150, span(f, q.group, q.jobs + 30)), FL + 80, 0.55)} f={f + k * 3} flip seed={k + 1} />)}
          <Calendar x={1700} y={200} top="LESS THAN" big="6 YRS AGO" c={C.red} s={0.7} />
          <Tag x={960} y={110} t="A SMALL GROUP OF RESEARCHERS WHO'D JUST QUIT" s={0.7} fill={C.paper} o={on(f, q.researchers, 8)} />
        </g>
      })()}
      {shot === 'pace' && (() => {
        // # a giant money speedometer swinging to $81B A YEAR, coins pouring into a vault
        const t = span(f, q.brings, q.year + 10)
        return <g>
          <rect width={W} height={H} fill="#1E1A2A" />
          <g transform="translate(720 640)"><path d="M-400 0 A400 400 0 0 1 400 0" stroke="#3A3448" strokeWidth={70} fill="none" /><path d="M-400 0 A400 400 0 0 1 400 0" stroke={CLAY} strokeWidth={70} fill="none" strokeDasharray="1260" strokeDashoffset={1260 - t * 1150} /><path d="M0 0 L0 -320" stroke="#FFFFFF" strokeWidth={14} transform={`rotate(${lerp(-90, 75, t)})`} /><circle r={30} fill="#FFFFFF" /></g>
          <Board x={1460} y={480} w={640} h={280} c="#0A1E2A"><text x={0} y={-70} textAnchor="middle" style={BB(40)} fill="#9AF0E0">MONEY COMING IN · PACE</text><text x={0} y={70} textAnchor="middle" style={BB(120)} fill={C.gold}>${Math.round(t * 81)}B/YR</text></Board>
          {Array.from({ length: 10 }, (_, k) => { const u = ((f - q.s5) / 24 + k / 10) % 1; return <Coin key={k} x={1460 + (k % 3 - 1) * 80} y={lerp(700, 1000, u)} s={0.6} o={1 - u} /> })}
          <Tag x={720} y={110} t="TODAY" s={0.8} fill={C.paper} o={on(f, q.today, 8)} />
        </g>
      })()}
      {shot === 'market' && (() => {
        // # a stock exchange façade; a NEXT WEEK banner; ordinary people line up holding tickets with a slice of a building
        return <g>
          <Grad id="anm-sky" top="#9AB8E0" bottom="#EEF4FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          <g transform="translate(960 940)"><path d="M-520 -560 L0 -700 L520 -560 Z" fill="#E8E0D0" stroke={INK} strokeWidth={6} /><rect x={-500} y={-560} width={1000} height={560} fill="#F4EEE4" stroke={INK} strokeWidth={6} />{Array.from({ length: 7 }, (_, k) => <rect key={k} x={-460 + k * 150} y={-520} width={50} height={520} fill="#E0D8C8" stroke={INK} strokeWidth={3} />)}<text y={-600} textAnchor="middle" style={BB(46)} fill={INK}>STOCK MARKET</text></g>
          {Array.from({ length: 10 }, (_, k) => <Mini key={k} x={lerp(-100, 300 + k * 140, on(f, q.anyone + k * 2, 20))} y={FL + 50} s={2.8} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 8} />)}
          <g transform={`translate(960 160) scale(${pop(f, q.week)})`}><rect x={-260} y={-60} width={520} height={120} rx={16} fill={CLAY} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(70)} fill="#FFFFFF">NEXT WEEK</text></g>
          <Tag x={960} y={320} t="ANYONE CAN BUY A PIECE OF IT" s={0.7} fill={C.paper} o={on(f, q.piece, 8)} />
        </g>
      })()}
      {shot === 'think' && (() => {
        // # a tiny chat bubble grows like a rocket into a skyscraper; you puzzled: HOW THAT BIG, THAT FAST? then NO TECH NEEDED
        const g = span(f, q.chatbot, q.fast + 20)
        return <g>
          <Grad id="ant-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <g transform={`translate(1200 ${FL})`}><rect x={-140} y={-80 - 700 * g} width={280} height={80 + 700 * g} rx={20} fill={CLAY} stroke={INK} strokeWidth={6} />{Array.from({ length: Math.round(g * 9) }, (_, k) => <rect key={k} x={-100} y={-140 - k * 76} width={200} height={40} rx={6} fill="#FBF4EC" />)}</g>
          <Cast who="hero" pose={act(f, [[q.s7, 'think', 'neutral'], [q.fast, 'shock', 'smiling'], [q.s8, 'thumbsUp', 'smiling']])} at={P(560, FL + 80, 0.82)} f={f} />
          <Tag x={760} y={110} t={f < q.s8 ? 'A CHATBOT MAKER — THAT BIG, THAT FAST?' : "NO TECH KNOWLEDGE NEEDED"} s={0.75} fill={f < q.s8 ? C.paper : '#B8F0A0'} o={on(f, f < q.s8 ? q.chatbot : q.tech, 8)} />
        </g>
      })()}
      {shot === 'road' && (() => {
        // # a winding road with 7 signposts; a little orange card hops between them
        const stops = [['CAME FROM', q.came], ['WHAT IT MAKES', q.makes], ['HOW IT EARNS', q.money9], ['WHERE IT GOES', q.goes], ["WHO'S IN CHARGE", q.charge], ['THE FIGHTS', q.fights], ['NEXT WEEK', q.picked + 30]] as [string, number][]
        const pts = stops.map((_, k) => [180 + k * 260, 760 - Math.sin(k * 0.9) * 160])
        const t = clamp01(span(f, q.came, q.picked + 40)) * 6
        const i = Math.min(5, Math.floor(t)); const u = t - i
        return <g>
          <Grad id="anr2-sky" top="#FFC89A" bottom="#FFF4E0" />
          <path d="M0 640 Q480 520 960 600 T1920 480 V1080 H0 Z" fill="#B8D890" />
          <path d={`M${pts.map((p) => p.join(' ')).join(' L')}`} stroke="#D8B080" strokeWidth={56} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          {stops.map(([t2, at], k) => <g key={t2} transform={`translate(${pts[k][0]} ${pts[k][1] - 30})`} opacity={0.35 + 0.65 * on(f, at, 8)}><path d="M0 0 V-130" stroke={C.wood2} strokeWidth={8} /><g transform={`translate(0 ${-160 - (k % 2) * 80}) scale(${0.85 + 0.15 * pop(f, at)})`}><rect x={-118} y={-34} width={236} height={68} rx={10} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(28)} fill={INK}>{t2}</text></g></g>)}
          <g transform={`translate(${lerp(pts[i][0], pts[i + 1][0], u)} ${lerp(pts[i][1], pts[i + 1][1], u) - 50})`}><rect x={-40} y={-30} width={80} height={60} rx={14} fill={CLAY} stroke={INK} strokeWidth={4} /></g>
          <Tag x={960} y={90} t="THE WHOLE STORY · ONE STEP AT A TIME" s={0.75} fill={C.paper} o={on(f, q.whole, 8)} />
        </g>
      })()}
      <WGrade id="anh" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s4 - 4} /><Flash f={f} at={q.s5 - 4} /><Flash f={f} at={q.s6 - 4} /><Flash f={f} at={q.s7 - 4} /><Flash f={f} at={q.s9 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-origin (s10–s19)
const KO = {
  s10: 's10', story: 's10:story', starts: 's10:starts', another: 's10:another', lab: 's10:lab', openai: 's10:openai',
  s11: 's11', man: 's11:man', dario: 's11:dario', amodei: 's11:amodei', vice: 's11:vice', research: 's11:research', sister: 's11:sister', daniela: 's11:daniela', worked: 's11:worked', too: 's11:too',
  s12: 's12', team: 's12:team', helped: 's12:helped', build: 's12:build', first: 's12:first', systems: 's12:systems', write: 's12:write', person: 's12:person', called12: 's12:called', and12: 's12:and',
  s13: 's13', noticed: 's13:noticed', simple: 's13:simple', surprising: 's13:surprising',
  s14: 's14', bigger: 's14:bigger', fed: 's14:fed', text: 's14:text', computer: 's14:computer', power: 's14:power', smarter: 's14:smarter', steady: 's14:steady', predictable: 's14:predictable',
  s15: 's15', idea: 's15:idea', exciting: 's15:exciting', worrying: 's15:worrying',
  s16: 's16', keep: 's16:keep', powerful: 's16:powerful', fast: 's16:fast', before: 's16:before', anyone: 's16:anyone', safe: 's16:safe', smarter16: 's16:smarter', bigger16: 's16:bigger', might16: 's16:might',
  s17: 's17', differences: 's17:differences', direction: 's17:direction', taking: 's17:taking', left: 's17:left',
  s18: 's18', january: 's18:january', seven: 's18:seven', started: 's18:started', company: 's18:company', anthropic: 's18:anthropic',
  s19: 's19', became: 's19:became', chief: 's19:chief', executive: 's19:executive', daniela19: 's19:daniela', president: 's19:president',
}
const Origin: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KO)
  const shot = cut(f, [[0, 'lab'], [q.s12 - 4, 'team'], [q.s14 - 4, 'scale'], [q.s15 - 4, 'worry'], [q.s17 - 4, 'leave'], [q.s18 - 4, 'found']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'lab' && (() => {
        // # an AI lab building OPENAI; 2020; two people (brother + sister, generic) with name tags
        return <g>
          <Grad id="aol-sky" top="#BDD8F0" bottom="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          <Lab x={560} y={FL} sign="OPENAI" />
          <Calendar x={1700} y={200} top="IN" big="2020" c={C.red} s={0.7} />
          <Cast who="msFounderA" pose={act(f, [[q.s11, 'idle', 'smiling'], [q.dario, 'present', 'smiling']])} at={P(1180, FL + 80, 0.75)} f={f} seed={2} />
          <Cast who="bbSara" pose={act(f, [[q.s11, 'idle', 'smiling'], [q.daniela, 'thumbsUp', 'smiling']])} at={P(1500, FL + 80, 0.72)} f={f} flip seed={3} />
          <Tag x={1180} y={420} t="DARIO AMODEI · VP OF RESEARCH" s={0.5} fill={C.paper} o={on(f, q.dario, 8)} />
          <Tag x={1500} y={520} t="SISTER · DANIELA" s={0.5} fill={C.paper} o={on(f, q.daniela, 8)} />
          <Tag x={760} y={110} t="IT STARTS AT ANOTHER AI LAB" s={0.75} fill={C.paper} o={on(f, q.another, 8)} />
        </g>
      })()}
      {shot === 'team' && (() => {
        // # a team at a whiteboard; two early writing machines print paper scrolls "WRITES LIKE A PERSON": GPT-2, GPT-3
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          {['GPT-2', 'GPT-3'].map((t, k) => <g key={t} transform={`translate(${620 + k * 680} 640)`} opacity={on(f, q.write + k * 20, 10)}><rect x={-200} y={-180} width={400} height={300} rx={20} fill="#2A3444" stroke={INK} strokeWidth={6} /><text y={-90} textAnchor="middle" style={BB(56)} fill="#9AF0E0">{t}</text><rect x={-140} y={120} width={280} height={40 + ((f * 2) % 200) * on(f, q.write + k * 20, 10)} fill="#FFFDF0" stroke={INK} strokeWidth={4} />{Array.from({ length: 4 }, (_, j) => <rect key={j} x={-110} y={140 + j * 40} width={220 - (j % 2) * 60} height={12} rx={6} fill="#C8C8D0" />)}</g>)}
          {['msFounderA', 'coder', 'bbSara'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s12, 'point', 'smiling'], [q.build, 'present', 'smiling']])} at={P(300 + k * 680, FL + 80, 0.55)} f={f} flip={k === 2} seed={k + 2} />)}
          <Tag x={960} y={110} t="AMONG THE FIRST BIG AI SYSTEMS THAT WRITE LIKE A PERSON" s={0.6} fill={C.paper} o={on(f, q.first, 8)} />
          {f >= q.s13 && <Tag x={960} y={240} t="THEY NOTICED SOMETHING SIMPLE — AND SURPRISING" s={0.6} fill="#FFF0D8" o={on(f, q.noticed, 8)} />}
        </g>
      })()}
      {shot === 'scale' && (() => {
        // # a machine gets bigger in three steps as TEXT (scrolls) and COMPUTER POWER (chips) pour in; a brain-meter climbs in a
        //   straight, predictable staircase
        const g = span(f, q.bigger, q.predictable + 20)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform={`translate(560 ${FL}) scale(${0.6 + g * 0.8})`}><rect x={-160} y={-300} width={320} height={300} rx={20} fill="#2A3444" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <circle key={k} cx={-100 + (k % 3) * 100} cy={-200 + Math.floor(k / 3) * 100} r={20} fill={(f / 6 + k) % 3 < 1 ? '#5AE08A' : '#9AF0E0'} />)}</g>
          {f > q.fed && Array.from({ length: 6 }, (_, k) => { const t = ((f - q.fed) / 30 + k / 6) % 1; return <rect key={k} x={lerp(0, 400, t) - 30} y={lerp(300, 700, t)} width={60} height={40} rx={6} fill={k % 2 ? '#FFFDF0' : '#5A6070'} stroke={INK} strokeWidth={3} /> })}
          <Tag x={200} y={260} t="MORE TEXT" s={0.5} fill={C.paper} o={on(f, q.text, 8)} /><Tag x={200} y={340} t="MORE COMPUTER POWER" s={0.5} fill={C.paper} o={on(f, q.computer, 8)} />
          <g transform="translate(1100 900)"><path d="M0 0 H700 M0 0 V-700" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={20 + k * 110} y={-(k + 1) * 100 * clamp01(g * 1.2 - k * 0.12)} width={90} height={(k + 1) * 100 * clamp01(g * 1.2 - k * 0.12)} fill={CLAY} stroke={INK} strokeWidth={4} />)}<text x={350} y={60} textAnchor="middle" style={BB(32)} fill={INK}>SIZE →</text><text x={-20} y={-720} style={BB(32)} fill={INK}>SMARTER</text></g>
          <Tag x={1450} y={110} t="BIGGER → SMARTER · STEADY, ALMOST PREDICTABLE" s={0.55} fill="#B8F0A0" o={on(f, q.steady, 8)} />
        </g>
      })()}
      {shot === 'worry' && (() => {
        // # the staircase keeps climbing past the top of the frame; a tiny safety rope trails far behind — POWERFUL VERY FAST,
        //   BEFORE ANYONE KNEW HOW TO KEEP IT SAFE
        const s16 = f >= q.s16
        return <g>
          <rect width={W} height={H} fill={s16 ? '#2A2440' : '#F4F0E8'} />
          <Tag x={560} y={140} t="EXCITING" s={0.8} fill="#B8F0A0" o={on(f, q.exciting, 8)} />
          <Tag x={1360} y={140} t="…BUT ALSO WORRYING" s={0.8} fill="#FFD0C8" o={on(f, q.worrying, 8)} />
          {s16 && <g>{Array.from({ length: 10 }, (_, k) => <rect key={k} x={200 + k * 150} y={980 - (k + 1) * 90 * clamp01(span(f, q.s16, q.fast + 10) * 1.4 - k * 0.04)} width={130} height={(k + 1) * 90} fill={CLAY} stroke={INK} strokeWidth={4} />)}
            <g transform={`translate(${lerp(200, 520, span(f, q.before, q.safe + 20))} 960)`}><circle r={40} fill="#5AC88A" stroke={INK} strokeWidth={5} /><text y={12} textAnchor="middle" style={BB(28)} fill={INK}>SAFE</text></g>
            <Tag x={960} y={300} t="VERY POWERFUL — VERY FAST" s={0.8} fill={C.gold} o={on(f, q.powerful, 8)} />
            <Tag x={760} y={860} t="BEFORE ANYONE KNEW HOW TO KEEP IT SAFE" s={0.55} fill={C.paper} o={on(f, q.anyone, 8)} /></g>}
        </g>
      })()}
      {shot === 'leave' && (() => {
        // # a fork in the road with signposts; the group takes a different path from the OPENAI building
        return <g>
          <Grad id="aolv-sky" top="#FFC89A" bottom="#FFF0DC" />
          <rect x={0} y={FL - 200} width={W} height={H - FL + 200} fill="#B8D890" />
          <path d="M960 1080 L960 820 L460 600 M960 820 L1460 600" stroke="#D8B080" strokeWidth={70} fill="none" strokeLinecap="round" />
          <Lab x={340} y={620} s={0.4} sign="OPENAI" />
          <Tag x={460} y={420} t="ITS DIRECTION" s={0.55} fill={C.paper} o={on(f, q.direction, 8)} />
          <Tag x={1460} y={500} t="THEIR OWN WAY" s={0.55} fill="#FFE8D8" o={on(f, q.left, 8)} />
          {['msFounderA', 'bbSara', 'coder'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s17, 'think', 'neutral'], [q.left, 'walkA', 'smiling', 'walkB', 10]])} at={P(lerp(900 + k * 60, 1380 + k * 60, span(f, q.left, q.left + 40)), lerp(980, 760, span(f, q.left, q.left + 40)), 0.45)} f={f + k * 4} seed={k + 2} />)}
          <Tag x={960} y={110} t="DIFFERENCES OVER DIRECTION — SO THEY LEFT" s={0.75} fill={C.paper} o={on(f, q.differences, 8)} />
        </g>
      })()}
      {shot === 'found' && (() => {
        // # Jan 2021: seven figures around a small table cut a ribbon on ANTHROPIC; nameplates CEO · DARIO, PRESIDENT · DANIELA
        const roles = f >= q.s19
        return <g>
          <Grad id="aof-sky" top="#F4C8A8" bottom="#FFF4EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B49A" />
          <Lab x={960} y={FL - 200} s={0.6} sign="ANTHROPIC" col="#F2E6DA" />
          {Array.from({ length: 7 }, (_, k) => <Mini key={k} x={420 + k * 180} y={FL + 50} s={3.2} c={MINI_C[k]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={0.35 + 0.65 * on(f, q.seven + k * 3, 6)} bob={-Math.abs(Math.sin(f / 5 + k)) * 6} />)}
          <path d={`M300 ${FL - 80} H${960 - on(f, q.anthropic, 10) * 40} M${960 + on(f, q.anthropic, 10) * 40} ${FL - 80} H1620`} stroke={C.red} strokeWidth={14} />
          <Calendar x={220} y={200} top="JANUARY" big="2021" c={C.red} s={0.75} />
          {roles && <g><Tag x={600} y={300} t="CEO · DARIO" s={0.65} fill={CLAY} o={on(f, q.chief, 8)} /><Tag x={1320} y={300} t="PRESIDENT · DANIELA" s={0.65} fill={CLAY} o={on(f, q.president, 8)} /></g>}
          {!roles && <Tag x={960} y={110} t="SEVEN OF THEM START A NEW COMPANY" s={0.75} fill={C.paper} o={on(f, q.seven, 8)} />}
          {on(f, q.anthropic, 8) > 0.5 && <Confetti f={f} at={q.anthropic} n={24} />}
        </g>
      })()}
      <WGrade id="ano" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s12 - 4} /><Flash f={f} at={q.s14 - 4} /><Flash f={f} at={q.s15 - 4} /><Flash f={f} at={q.s16} /><Flash f={f} at={q.s17 - 4} /><Flash f={f} at={q.s18 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-pbc (s20–s26)
const KP = {
  s20: 's20', set: 's20:set', unusual: 's20:unusual', public: 's20:public', benefit: 's20:benefit', corporation: 's20:corporation',
  s21: 's21', normal: 's21:normal', job: 's21:job', money: 's21:money', owners: 's21:owners',
  s22: 's22', must: 's22:must', also: 's22:also', weigh: 's22:weigh', mission: 's22:mission', written: 's22:written', rules: 's22:rules',
  s23: 's23', develop: 's23:develop', advanced: 's23:advanced', responsibly: 's23:responsibly', longterm: 's23:longterm', humanity: 's23:humanity',
  s24: 's24', plan: 's24:plan', build: 's24:build', themselves: 's24:themselves', front: 's24:front', field: 's24:field', study: 's24:study', safe: 's24:safe',
  s25: 's25', may: 's25:may', raised: 's25:raised', twentyfour: 's25:twentyfour', million: 's25:million', started: 's25:started',
  s26: 's26', soon: 's26:soon', tiny: 's26:tiny', first: 's26:first', building: 's26:building',
}
const Pbc: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'scale'], [q.s23 - 4, 'mission'], [q.s24 - 4, 'front'], [q.s25 - 4, 'raise']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'scale' && (() => {
        // # a NORMAL COMPANY balance with only a MONEY FOR OWNERS pan; then the PBC balance with a second pan: THE MISSION
        const pbc = f >= q.s22
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform="translate(960 560)"><path d="M0 -40 V380 M-160 380 H160" stroke={INK} strokeWidth={12} /><g transform={`rotate(${pbc ? Math.sin(f / 16) * 3 : -12})`}><path d="M-380 -40 H380" stroke={INK} strokeWidth={10} /><g transform="translate(-380 0)"><path d="M-120 60 H120 L80 120 H-80 Z" fill={C.gold} stroke={INK} strokeWidth={5} /><path d="M-100 60 L0 -40 L100 60" stroke={INK} strokeWidth={3} fill="none" /><Tag x={0} y={190} t="MONEY FOR OWNERS" s={0.5} fill={C.paper} /></g>{pbc && <g transform="translate(380 0)" opacity={on(f, q.mission, 10)}><path d="M-120 60 H120 L80 120 H-80 Z" fill={CLAY} stroke={INK} strokeWidth={5} /><path d="M-100 60 L0 -40 L100 60" stroke={INK} strokeWidth={3} fill="none" /><Tag x={0} y={190} t="THE MISSION" s={0.5} fill="#FFE8D8" /></g>}</g></g>
          <Tag x={960} y={110} t={pbc ? 'PUBLIC BENEFIT CORPORATION: MUST ALSO WEIGH A MISSION' : f >= q.s21 ? "A NORMAL COMPANY'S JOB: MAKE MONEY FOR ITS OWNERS" : 'SET UP IN AN UNUSUAL WAY'} s={0.6} fill={pbc ? '#FFE8D8' : C.paper} />
          {pbc && <Tag x={960} y={220} t="WRITTEN INTO ITS RULES" s={0.55} fill={C.paper} o={on(f, q.written, 8)} />}
        </g>
      })()}
      {shot === 'mission' && (() => {
        // # a parchment charter unrolls, words appear as said: DEVELOP ADVANCED AI · RESPONSIBLY · FOR THE LONG-TERM BENEFIT
        //   OF HUMANITY, with a wax seal
        const u = on(f, q.s23, 20)
        return <g>
          <rect width={W} height={H} fill="#E8DCC4" />
          <g transform="translate(960 540)"><rect x={-640} y={-300 * u} width={1280} height={600 * u} fill="#FFF8E4" stroke={INK} strokeWidth={8} /><circle cx={-640} cy={-300 * u} r={40} fill="#D8C8A0" stroke={INK} strokeWidth={6} /><circle cx={-640} cy={300 * u} r={40} fill="#D8C8A0" stroke={INK} strokeWidth={6} />
            <text y={-200} textAnchor="middle" style={BB(46)} fill={C.grey} opacity={u}>ANTHROPIC'S MISSION</text>
            {[['DEVELOP ADVANCED AI', q.develop], ['RESPONSIBLY', q.responsibly], ['FOR THE LONG-TERM BENEFIT', q.longterm], ['OF HUMANITY', q.humanity]].map(([t, at], k) => <text key={t as string} y={-90 + k * 90} textAnchor="middle" style={BB(66)} fill={k === 1 ? CLAY : INK} opacity={on(f, at as number, 8)}>{t as string}</text>)}
            <g transform={`translate(520 220) scale(${pop(f, q.humanity)})`}><circle r={60} fill={C.red} stroke={INK} strokeWidth={5} /><circle r={36} fill="none" stroke="#FFD0C8" strokeWidth={5} /></g></g>
        </g>
      })()}
      {shot === 'front' && (() => {
        // # a mountain race of AI labs; the orange flag climbs to the very front, holding a magnifier and a SAFETY toolkit
        const t = span(f, q.build, q.field + 20)
        return <g>
          <Grad id="apf-sky" top="#9AC8F0" bottom="#EEF6FF" />
          <path d="M0 1080 L960 200 L1920 1080 Z" fill="#9AB0A0" stroke={INK} strokeWidth={6} /><path d="M860 290 L960 200 L1060 290 Z" fill="#FFFFFF" />
          {Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${lerp(240 + k * 80, 700 + k * 40, t * (0.7 - k * 0.1))} ${lerp(980, 560 + k * 60, t * (0.7 - k * 0.1))})`}><path d="M0 0 V-90" stroke={INK} strokeWidth={5} /><path d="M0 -90 H60 V-50 H0" fill={['#9AA4B0', '#5AA8E8', '#9ACF8A', '#C8A8E8'][k]} stroke={INK} strokeWidth={3} /></g>)}
          <g transform={`translate(${lerp(200, 900, t)} ${lerp(1000, 330, t)})`}><path d="M0 0 V-140" stroke={INK} strokeWidth={8} /><path d="M0 -140 H100 V-80 H0" fill={CLAY} stroke={INK} strokeWidth={4} /><g transform="translate(-60 -40)" opacity={on(f, q.study, 8)}><circle r={34} fill="#BDE6FF" opacity={0.6} stroke={INK} strokeWidth={6} /><path d="M24 24 L60 60" stroke={INK} strokeWidth={10} /></g></g>
          <Tag x={1460} y={140} t="BUILD IT THEMSELVES — AT THE VERY FRONT" s={0.6} fill={C.paper} o={on(f, q.front, 8)} />
          <Tag x={1460} y={250} t="…SO THEY CAN STUDY HOW TO MAKE IT SAFE" s={0.6} fill="#FFE8D8" o={on(f, q.study, 8)} />
        </g>
      })()}
      {shot === 'raise' && (() => {
        // # May 2021: a money bag $124M lands — then the camera reveals a giant future bill tower dwarfing it: SOON TINY
        const tiny = f >= q.s26
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <Calendar x={220} y={200} top="MAY" big="2021" c={C.red} s={0.75} />
          <g transform={`translate(${tiny ? 360 : 760} ${FL}) scale(${tiny ? 0.5 : 1})`}><path d="M-160 0 Q-200 -200 -80 -260 L-60 -300 H60 L80 -260 Q200 -200 160 0 Z" fill="#C8A060" stroke={INK} strokeWidth={6} transform={`translate(0 ${-lerp(400, 0, on(f, q.raised, 14))})`} /><text y={-110} textAnchor="middle" style={BB(56)} fill={INK} opacity={0.4 + 0.6 * on(f, q.million, 8)}>$124M</text></g>
          {tiny && <g><g transform="translate(1300 940)">{Array.from({ length: Math.round(on(f, q.soon, 40) * 26) }, (_, k) => <rect key={k} x={-260} y={-30 - k * 30} width={520} height={28} rx={4} fill={['#9ACF8A', '#8ABF7A'][k % 2]} stroke={INK} strokeWidth={2} />)}</g><Tag x={1300} y={110} t="…THAT MONEY WOULD SOON LOOK TINY" s={0.7} fill="#FFD0C8" o={on(f, q.tiny, 8)} /><Tag x={360} y={560} t="$124M" s={0.6} fill={C.paper} /></g>}
          {!tiny && <Tag x={960} y={110} t="RAISED TO GET STARTED" s={0.8} fill={C.paper} o={on(f, q.started, 8)} />}
        </g>
      })()}
      <WGrade id="anp" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s22} /><Flash f={f} at={q.s23 - 4} /><Flash f={f} at={q.s24 - 4} /><Flash f={f} at={q.s25 - 4} /><Flash f={f} at={q.s26} />
    </g>
  )
}

// ------------------------------------------------------------ anr-llm (s27–s33)
const KL = {
  s27: 's27', makes: 's27:makes', main: 's27:main', thing: 's27:thing', claude: 's27:claude',
  s28: 's28', large: 's28:large', language: 's28:language', model: 's28:model', program: 's28:program', reads: 's28:reads', writes: 's28:writes',
  s29: 's29', built: 's29:built', three: 's29:three', steps: 's29:steps',
  s30: 's30', step: 's30:step', shown: 's30:shown', huge: 's30:huge', text: 's30:text', code: 's30:code', learns: 's30:learns', guessing: 's30:guessing', next: 's30:next', word: 's30:word', over: 's30:over',
  s31: 's31', give: 's31:give', cat: 's31:cat', sat: 's31:sat', learns31: 's31:learns', mat: 's31:mat', guess: 's31:guess',
  s32: 's32', repeat: 's32:repeat', enormous: 's32:enormous', every: 's32:every', subject: 's32:subject', grammar: 's32:grammar', facts: 's32:facts', ideas: 's32:ideas', together: 's32:together',
  s33: 's33', point: 's33:point', only: 's33:only', continue: 's33:continue', helpful: 's33:helpful', assistant: 's33:assistant', yet: 's33:yet',
}
const Llm: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'card'], [q.s29 - 4, 'steps'], [q.s30 - 4, 'library'], [q.s31 - 4, 'cat'], [q.s32 - 4, 'subjects'], [q.s33 - 4, 'parrot']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'card' && (() => {
        // # the Claude card centre-stage; words flow in (READS) and out (WRITES); label LARGE LANGUAGE MODEL
        return <g>
          <rect width={W} height={H} fill="#FBF4EC" />
          <Asst x={960} y={540} s={1.4} f={f} />
          {Array.from({ length: 8 }, (_, k) => { const t = ((f - q.s27) / 40 + k / 8) % 1; return f > q.s27 ? <text key={k} x={lerp(80, 620, t)} y={420 + (k % 4) * 70} style={BB(36)} fill={INK} opacity={1 - t}>{['WORDS', 'TEXT', 'IDEAS', 'CODE'][k % 4]}</text> : null })}
          {Array.from({ length: 8 }, (_, k) => { const t = ((f - q.s27) / 40 + k / 8 + 0.5) % 1; return f > q.s27 ? <text key={k} x={lerp(1300, 1840, t)} y={420 + (k % 4) * 70} style={BB(36)} fill={CLAY} opacity={t}>{['ANSWER', 'EMAIL', 'SUMMARY', 'CODE'][k % 4]}</text> : null })}
          <Tag x={960} y={110} t="A LARGE LANGUAGE MODEL" s={0.85} fill={C.paper} o={on(f, q.large, 8)} />
          <Tag x={960} y={960} t="A PROGRAM THAT READS AND WRITES LANGUAGE" s={0.7} fill="#FFE8D8" o={on(f, q.program, 8)} />
        </g>
      })()}
      {shot === 'steps' && (() => {
        // # three numbered crates on a conveyor build the card: 1 · 2 · 3
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={760} width={W} height={40} fill="#5A6070" />
          {[1, 2, 3].map((n, k) => <g key={n} transform={`translate(${400 + k * 560} 640) scale(${pop(f, q.three + k * 6)})`}><rect x={-140} y={-120} width={280} height={240} rx={14} fill={['#FFE8D8', '#E8F4FF', '#E8FFE8'][k]} stroke={INK} strokeWidth={6} /><text y={40} textAnchor="middle" style={BB(140)} fill={CLAY}>{n}</text></g>)}
          <Tag x={960} y={150} t="BUILT IN THREE STEPS" s={0.9} fill={C.paper} o={on(f, q.built, 8)} />
        </g>
      })()}
      {shot === 'library' && (() => {
        // # STEP 1: an infinite library of books + code screens streams into the program; a guess-o-meter flicks
        return <g>
          <rect width={W} height={H} fill="#3A2A20" />
          {Array.from({ length: 5 }, (_, r) => Array.from({ length: 12 }, (_, k) => <rect key={`${r}${k}`} x={k * 160 + ((r * 50 + f * (r % 2 ? 2 : -2)) % 160)} y={100 + r * 120} width={40 + (k % 3) * 10} height={100} fill={MINI_C[(k + r) % 8]} stroke={INK} strokeWidth={2} />))}
          <Asst x={960} y={860} s={0.8} f={f} label="PROGRAM" />
          {Array.from({ length: 10 }, (_, k) => { const t = ((f - q.shown) / 30 + k / 10) % 1; return <rect key={k} x={lerp(100 + k * 170, 940, t)} y={lerp(700, 820, t)} width={40} height={28} rx={4} fill={k % 2 ? '#FFFDF0' : '#2A3444'} opacity={1 - t * 0.5} /> })}
          <Board x={960} y={60} w={880} h={90} c={C.navy}><text x={0} y={30} textAnchor="middle" style={BB(38)} fill={C.gold}>STEP 1 · A HUGE AMOUNT OF TEXT AND CODE</text></Board>
          <Tag x={1520} y={700} t="LEARNS BY GUESSING THE NEXT WORD" s={0.5} fill="#FFE8D8" o={on(f, q.guessing, 8)} />
        </g>
      })()}
      {shot === 'cat' && (() => {
        // # a cartoon cat sitting on a striped mat; the sentence card "THE CAT SAT ON THE ___" with three guesses; MAT wins
        const guess = on(f, q.mat, 10)
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <g transform="translate(560 880)"><rect x={-240} y={-20} width={480} height={50} rx={10} fill="#E85A5A" stroke={INK} strokeWidth={5} />{[-160, -60, 40, 140].map((x) => <rect key={x} x={x} y={-20} width={30} height={50} fill="#FFFFFF" />)}<g transform="translate(0 -20)"><ellipse cx={0} cy={-80} rx={110} ry={90} fill="#F2A03A" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-220} r={70} fill="#F2A03A" stroke={INK} strokeWidth={6} /><path d="M-60 -270 L-40 -320 L-10 -280 M60 -270 L40 -320 L10 -280" fill="#F2A03A" stroke={INK} strokeWidth={5} /><circle cx={-24} cy={-226} r={8} fill={INK} /><circle cx={24} cy={-226} r={8} fill={INK} /><path d={`M110 -60 Q${180 + Math.sin(f / 6) * 20} -140 140 -220`} stroke={INK} strokeWidth={12} fill="none" /></g></g>
          <g transform="translate(1320 340)"><rect x={-480} y={-80} width={960} height={160} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={-440} y={26} style={BB(66)} fill={INK} opacity={on(f, q.cat, 8)}>THE CAT SAT ON THE</text><rect x={240} y={-50} width={200} height={100} rx={10} fill={guess > 0.5 ? '#B8F0A0' : '#FFF0D8'} stroke={INK} strokeWidth={4} strokeDasharray={guess > 0.5 ? undefined : '12 8'} /><text x={340} y={26} textAnchor="middle" style={BB(66)} fill={INK}>{guess > 0.5 ? 'MAT' : '___'}</text></g>
          {[['MAT', 0.82], ['SOFA', 0.12], ['MOON', 0.01]].map(([t, p], k) => <g key={t as string} transform={`translate(1100 ${560 + k * 110})`} opacity={on(f, q.learns31 + k * 3, 8)}><text x={-40} y={20} textAnchor="end" style={BB(46)} fill={INK}>{t as string}</text><rect x={0} y={-20} width={560 * (p as number)} height={44} rx={8} fill={k === 0 ? CLAY : '#C8C8D0'} stroke={INK} strokeWidth={3} /></g>)}
        </g>
      })()}
      {shot === 'subjects' && (() => {
        // # the guessing loop repeats across subject tiles (history, maths, cooking, law, science, code…); three trophies
        //   light up: GRAMMAR · FACTS · HOW IDEAS FIT TOGETHER
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          {['HISTORY', 'MATHS', 'COOKING', 'LAW', 'SCIENCE', 'CODE', 'MUSIC', 'MEDICINE', 'SPORT', 'POETRY', 'MONEY', 'TRAVEL'].map((t, k) => <g key={t} transform={`translate(${200 + (k % 6) * 304} ${200 + Math.floor(k / 6) * 150})`} opacity={0.3 + 0.7 * on(f, q.every + k * 2, 6)}><rect x={-130} y={-50} width={260} height={100} rx={12} fill={MINI_C[k % 8]} opacity={0.35} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(40)} fill={INK}>{t}</text></g>)}
          {[['GRAMMAR', q.grammar], ['FACTS', q.facts], ['HOW IDEAS FIT TOGETHER', q.ideas]].map(([t, at], k) => <g key={t as string} transform={`translate(${380 + k * 580} 760) scale(${pop(f, at as number)})`}><path d="M-80 -120 H80 Q80 0 0 20 Q-80 0 -80 -120 Z" fill={C.gold} stroke={INK} strokeWidth={6} /><rect x={-20} y={20} width={40} height={60} fill={C.gold} stroke={INK} strokeWidth={5} /><rect x={-70} y={80} width={140} height={30} fill={C.wood} stroke={INK} strokeWidth={5} /><text y={180} textAnchor="middle" style={BB(40)} fill={INK}>{t as string}</text></g>)}
          <Tag x={960} y={60} t="REPEAT IT AN ENORMOUS NUMBER OF TIMES" s={0.65} fill={C.paper} o={on(f, q.repeat, 8)} />
        </g>
      })()}
      {shot === 'parrot' && (() => {
        // # you ask "can you help me?" — the program just continues the text ("…can you help me? can you help me…"); a
        //   NOT A HELPFUL ASSISTANT — YET badge
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <Asst x={1240} y={460} s={1.2} f={f} label="PROGRAM" lines={0} />
          <text x={1240} y={460} textAnchor="middle" style={BB(36)} fill={INK}>{'…AND THEN THE WORDS GO ON AND ON'.slice(0, Math.round(span(f, q.continue, q.text + 40) * 33))}</text>
          <Cast who="hero" pose={act(f, [[q.s33, 'phone', 'neutral'], [q.continue, 'scratchHead', 'neutral']])} at={P(460, FL + 80, 0.8)} f={f} />
          <g transform="translate(640 360)"><rect x={-180} y={-50} width={360} height={100} rx={20} fill="#BDE6FF" stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(36)} fill={INK}>CAN YOU HELP ME?</text></g>
          <g transform={`translate(1240 800) scale(${pop(f, q.helpful)})`}><rect x={-360} y={-60} width={720} height={120} rx={16} fill="#FFD0C8" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(50)} fill={INK}>NOT A HELPFUL ASSISTANT — YET</text></g>
          <Tag x={960} y={110} t="AT THIS POINT IT ONLY KNOWS HOW TO CONTINUE TEXT" s={0.65} fill={C.paper} o={on(f, q.only, 8)} />
        </g>
      })()}
      <WGrade id="anl" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s29 - 4} /><Flash f={f} at={q.s30 - 4} /><Flash f={f} at={q.s31 - 4} /><Flash f={f} at={q.s32 - 4} /><Flash f={f} at={q.s33 - 4} />
    </g>
  )
}

export const ANX_A = [
  makePiece('anr-hook', 'Alive redraw, s1–s9: you at a kitchen table laptop as a messy red email straightens into neat green lines and a LETTER → PLAIN WORDS appears, then a red curtain and WHO\'S BEHIND THAT ANSWER? with a gold $? coin; the curtains part on an ANTHROPIC building and a warm orange CLAUDE assistant card floats out; five researchers carry boxes out of an OLD JOB building, LESS THAN 6 YRS AGO; a dark speedometer swings to $81B/YR as coins pour; a STOCK MARKET façade with a NEXT WEEK banner and a queue forming, ANYONE CAN BUY A PIECE OF IT; a chat bubble grows into an orange skyscraper as you gasp, NO TECH KNOWLEDGE NEEDED; a winding road with seven signposts CAME FROM · WHAT IT MAKES · HOW IT EARNS · WHERE IT GOES · WHO\'S IN CHARGE · THE FIGHTS · NEXT WEEK', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s3:claude', 'pop', 0.05], ['s6:week', 'pop', 0.05]] }),
  makePiece('anr-origin', 'Alive redraw, s10–s19: an OPENAI lab building in 2020 with two people tagged DARIO AMODEI · VP OF RESEARCH and SISTER · DANIELA; a team beside two machines GPT-2 and GPT-3 printing paper scrolls, AMONG THE FIRST BIG AI SYSTEMS THAT WRITE LIKE A PERSON; a machine swelling as text scrolls and chips stream in while an orange bar staircase climbs, BIGGER → SMARTER · STEADY, ALMOST PREDICTABLE; EXCITING / …BUT ALSO WORRYING, then a dark sky where the staircase shoots up while a tiny green SAFE ball trails behind, VERY POWERFUL — VERY FAST, BEFORE ANYONE KNEW HOW TO KEEP IT SAFE; a fork in the road away from OPENAI, DIFFERENCES OVER DIRECTION — SO THEY LEFT; JANUARY 2021 seven people cut a red ribbon outside ANTHROPIC with confetti, CEO · DARIO and PRESIDENT · DANIELA', {
    mood: 'light', Component: Origin, beats: Object.values(KO), sfx: [['s14:smarter', 'pop', 0.04], ['s18:anthropic', 'pop', 0.05]] }),
  makePiece('anr-pbc', 'Alive redraw, s20–s26: a balance tipped by a single gold MONEY FOR OWNERS pan, A NORMAL COMPANY\'S JOB, then an orange THE MISSION pan swings on and it levels, PUBLIC BENEFIT CORPORATION: MUST ALSO WEIGH A MISSION, WRITTEN INTO ITS RULES; a parchment charter unrolls ANTHROPIC\'S MISSION — DEVELOP ADVANCED AI · RESPONSIBLY · FOR THE LONG-TERM BENEFIT · OF HUMANITY with a red wax seal; flags race up a mountain and the orange one reaches the front holding a magnifier, BUILD IT THEMSELVES — AT THE VERY FRONT …SO THEY CAN STUDY HOW TO MAKE IT SAFE; MAY 2021 a $124M sack drops, then shrinks beside a towering stack of future cash, …THAT MONEY WOULD SOON LOOK TINY', {
    mood: 'light', Component: Pbc, beats: Object.values(KP), sfx: [['s23:humanity', 'pop', 0.05], ['s25:raised', 'pop', 0.05]] }),
  makePiece('anr-llm', 'Alive redraw, s27–s33: the orange CLAUDE card with WORDS / TEXT / IDEAS flowing in and ANSWER / EMAIL / SUMMARY flowing out, A LARGE LANGUAGE MODEL — A PROGRAM THAT READS AND WRITES LANGUAGE; three crates 1 · 2 · 3 pop on a conveyor, BUILT IN THREE STEPS; STEP 1 · a scrolling library of coloured books and code pouring into the PROGRAM card, LEARNS BY GUESSING THE NEXT WORD; an orange cat on a striped mat and a card THE CAT SAT ON THE ___ that fills MAT as bars MAT 82% / SOFA / MOON appear; twelve subject tiles HISTORY · MATHS · COOKING · LAW · CODE … then trophies GRAMMAR · FACTS · HOW IDEAS FIT TOGETHER; you ask CAN YOU HELP ME? and the program just rambles on, NOT A HELPFUL ASSISTANT — YET', {
    mood: 'light', Component: Llm, beats: Object.values(KL), sfx: [['s31:mat', 'pop', 0.05], ['s33:helpful', 'tick', 0.05]] }),
]
