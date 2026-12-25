// ============================================================
// ANX part b — Anthropic full story redraw, s34–s66.
// anr-train (s34–s38): step 2 people rate answers, the program trained to give more highly-rated ones; step 3 =
//   constitutional AI: a written set of principles (Claude's constitution); the model checks its own answers against
//   them and rewrites the ones that fall short; today 4 priorities: safe · ethical · follow guidelines · helpful.
// anr-launch (s39–s44): Nov 2022 a rival chatbot (ChatGPT) made chatbots famous overnight; early 2023 Claude released;
//   since then a family: small/fast/cheap → large/slower/more capable; it no longer just chats: Feb 2025 Claude Code
//   (plans, writes, tests, fixes code); then Claude Cowork, the same long step-by-step work for other office jobs.
// anr-compute (s45–s50): a huge bill, mostly one thing: computer power; training = enormous numbers of special chips in
//   giant data centers; every smarter version needs more; 2023 earned $41M, spent $433M on computer power alone; >$10
//   spent on computers for every $1 in.
// anr-raise (s51–s58): had to keep raising; 2022 $500M from crypto exchange FTX; later that year FTX collapsed; then the
//   biggest tech companies: Amazon $8B, Google ~$3B over two years; why? 1) a share of the company 2) Anthropic buys
//   huge computer power from them and sells Claude through their clouds.
// anr-value (s59–s66): investors paying more each time; Feb 2026 $30B at a $380B valuation; 30÷380 ≈ 8% → 8 cents of
//   every dollar; 3 months later valued at $965B; why pay that much for a company spending more than it earned? the
//   answer is in who was paying Anthropic, and how much.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { Rack } from '../oax/a'
import { Asst, CLAY, Lab } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # a generic chip (square die with pins)
const Chip: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 5 }, (_, k) => <g key={k}><rect x={-50 + k * 22} y={-76} width={8} height={18} fill="#B8B8C0" /><rect x={-50 + k * 22} y={58} width={8} height={18} fill="#B8B8C0" /><rect x={-76} y={-50 + k * 22} width={18} height={8} fill="#B8B8C0" /><rect x={58} y={-50 + k * 22} width={18} height={8} fill="#B8B8C0" /></g>)}
    <rect x={-60} y={-60} width={120} height={120} rx={10} fill="#2A3444" stroke={INK} strokeWidth={5} />
    <rect x={-34} y={-34} width={68} height={68} rx={6} fill={lit > 0.5 ? '#5AE0C8' : '#4A5468'} />
  </g>
)

// ------------------------------------------------------------ anr-train (s34–s38)
const KT = {
  s34: 's34', step: 's34:step', two: 's34:two', people: 's34:people', rate: 's34:rate', answers: 's34:answers', trained: 's34:trained', give: 's34:give', rated: 's34:rated', highly: 's34:highly',
  s35: 's35', three: 's35:three', own: 's35:own', twist: 's35:twist', calls: 's35:calls', constitutional: 's35:constitutional',
  s36: 's36', writes: 's36:writes', set: 's36:set', principles: 's36:principles', kind: 's36:kind', rulebook: 's36:rulebook', constitution: 's36:constitution', down36: 's36:down',
  s37: 's37', model: 's37:model', checks: 's37:checks', against: 's37:against', rewrites: 's37:rewrites', fall: 's37:fall', short: 's37:short',
  s38: 's38', today: 's38:today', four: 's38:four', first: 's38:first', safe: 's38:safe', ethical: 's38:ethical', follow: 's38:follow', guidelines: 's38:guidelines', helpful: 's38:helpful',
}
const Train: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'rate'], [q.s35 - 4, 'book'], [q.s37 - 4, 'check'], [q.s38 - 4, 'four']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'rate' && (() => {
        // # STEP 2: three raters at desks hold up score cards over answer cards; the 5-star answers fly into the program,
        //   the 1-star ones drop in a bin
        return <g>
          <rect width={W} height={H} fill="#F0F4F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <Board x={960} y={70} w={720} h={90} c={C.navy}><text x={0} y={30} textAnchor="middle" style={BB(40)} fill={C.gold}>STEP 2 · PEOPLE RATE ITS ANSWERS</text></Board>
          {[0, 1, 2].map((k) => { const good = k !== 1; return <g key={k}>
            <g transform={`translate(${380 + k * 580} 360)`} opacity={on(f, q.answers + k * 4, 8)}><rect x={-200} y={-80} width={400} height={160} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} />{Array.from({ length: 3 }, (_, j) => <rect key={j} x={-170} y={-50 + j * 40} width={340 - j * 60} height={18} rx={9} fill="#D8D8E0" />)}</g>
            <g transform={`translate(${380 + k * 580} 540) scale(${pop(f, q.rate + k * 5)})`}><rect x={-140} y={-44} width={280} height={88} rx={12} fill={good ? '#B8F0A0' : '#FFD0C8'} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>{good ? '★★★★★' : '★☆☆☆☆'}</text></g>
            <Cast who={['coder', 'bbSara', 'plMum'][k]} pose={act(f, [[q.s34, 'idle', 'neutral'], [q.rate + k * 5, good ? 'thumbsUp' : 'shrug', good ? 'smiling' : 'neutral']])} at={P(380 + k * 580, FL + 80, 0.5)} f={f} seed={k + 3} />
          </g> })}
          <Tag x={960} y={210} t="TRAINED TO GIVE MORE OF THE HIGHLY RATED ANSWERS" s={0.6} fill="#FFE8D8" o={on(f, q.trained, 8)} />
        </g>
      })()}
      {shot === 'book' && (() => {
        // # STEP 3: a leather rulebook opens on a lectern: CLAUDE'S CONSTITUTION, principle lines writing in
        const open = 0.3 + 0.7 * on(f, q.writes, 16)
        return <g>
          <rect width={W} height={H} fill="#3A2A22" />
          <Lamp x={960} y={0} />
          <ellipse cx={960} cy={620} rx={700} ry={360} fill="#FFE0A8" opacity={0.18} />
          <Board x={960} y={70} w={860} h={90} c={C.navy}><text x={0} y={30} textAnchor="middle" style={BB(40)} fill={C.gold}>STEP 3 · ANTHROPIC'S TWIST — CONSTITUTIONAL AI</text></Board>
          <path d="M760 1080 L860 760 H1060 L1160 1080 Z" fill="#6A4A30" stroke={INK} strokeWidth={6} />
          <g transform="translate(960 560)"><path d={`M0 -220 L${-480 * open} -200 L${-480 * open} 200 L0 220 Z`} fill="#FFF8E4" stroke={INK} strokeWidth={6} /><path d={`M0 -220 L${480 * open} -200 L${480 * open} 200 L0 220 Z`} fill="#FFF8E4" stroke={INK} strokeWidth={6} />
            {open > 0.6 && Array.from({ length: 6 }, (_, k) => <g key={k} opacity={on(f, q.principles + k * 5, 6)}><text x={-420} y={-130 + k * 60} style={BB(30)} fill={CLAY}>{k + 1}.</text><rect x={-380} y={-150 + k * 60} width={260 + (k % 3) * 30} height={16} rx={8} fill="#C8B8A0" /><rect x={60} y={-150 + k * 60} width={300 - (k % 2) * 60} height={16} rx={8} fill="#C8B8A0" /></g>)}
            <path d="M-500 -230 H500" stroke="none" /></g>
          <g transform={`translate(960 330) scale(${pop(f, q.constitution)})`}><rect x={-300} y={-44} width={600} height={88} rx={12} fill={CLAY} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(46)} fill="#FFFFFF">CLAUDE'S CONSTITUTION</text></g>
          <Tag x={960} y={980} t="A SET OF PRINCIPLES · A KIND OF RULEBOOK" s={0.6} fill={C.paper} o={on(f, q.set, 8)} />
        </g>
      })()}
      {shot === 'check' && (() => {
        // # the model holds its own answer next to the rulebook; a red-pen pass strikes a line and it rewrites it in green
        const fix = span(f, q.rewrites, q.short + 30)
        return <g>
          <rect width={W} height={H} fill="#FBF4EC" />
          <Asst x={460} y={540} s={1} f={f} label="MODEL" />
          <g transform="translate(1220 540)"><rect x={-360} y={-300} width={720} height={600} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={-320} y={-240} style={BB(40)} fill={INK}>ITS OWN ANSWER</text>
            {Array.from({ length: 5 }, (_, k) => { const bad = k === 2; return <g key={k}><rect x={-320} y={-180 + k * 90} width={560 - (k % 2) * 80} height={26} rx={13} fill={bad && fix > 0.5 ? '#9ACF8A' : '#D8D8E0'} />{bad && <path d={`M-330 ${-167 + k * 90} H${-330 + 600 * on(f, q.fall, 14) * (fix > 0.5 ? 0 : 1)}`} stroke={C.red} strokeWidth={8} />}{bad && f > q.against && <text x={290} y={-150 + k * 90} style={BB(40)} fill={fix > 0.5 ? '#2A8A4A' : C.red}>{fix > 0.5 ? '✓' : '✗'}</text>}</g> })}</g>
          <g transform={`translate(${lerp(700, 860, on(f, q.against, 12))} 260) rotate(-8)`}><rect x={-90} y={-60} width={180} height={120} rx={8} fill="#8A4A2A" stroke={INK} strokeWidth={5} /><text y={10} textAnchor="middle" style={BB(28)} fill="#FFE8C8">RULEBOOK</text></g>
          <Tag x={960} y={90} t="IT CHECKS ITS OWN ANSWERS — AND REWRITES THE ONES THAT FALL SHORT" s={0.55} fill={C.paper} o={on(f, q.checks, 8)} />
        </g>
      })()}
      {shot === 'four' && (() => {
        // # four stacked podium steps light up in order: BE SAFE · BE ETHICAL · FOLLOW ANTHROPIC'S GUIDELINES · BE HELPFUL
        const items = [['BE SAFE', q.safe, '#5AC88A'], ['BE ETHICAL', q.ethical, '#5AA8E8'], ["FOLLOW ANTHROPIC'S GUIDELINES", q.guidelines, '#E8C84A'], ['BE GENUINELY HELPFUL', q.helpful, CLAY]] as [string, number, string][]
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          {items.map(([t, at, col], k) => <g key={t} transform={`translate(${lerp(-800, 960, on(f, at, 14))} ${260 + k * 170})`}><rect x={-560 + k * 40} y={-64} width={1120 - k * 80} height={128} rx={18} fill={col} stroke={INK} strokeWidth={6} /><circle cx={-480 + k * 40} cy={0} r={44} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={-480 + k * 40} y={18} textAnchor="middle" style={BB(56)} fill={INK}>{k + 1}</text><text x={40} y={22} textAnchor="middle" style={BB(60)} fill={INK}>{t}</text></g>)}
          <Tag x={960} y={100} t="TODAY THE RULEBOOK PUTS FOUR THINGS FIRST" s={0.75} fill={C.paper} o={on(f, q.four, 8)} />
        </g>
      })()}
      <WGrade id="ant" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s35 - 4} /><Flash f={f} at={q.s37 - 4} /><Flash f={f} at={q.s38 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-launch (s39–s44)
const KLA = {
  s39: 's39', november: 's39:november', rival: 's39:rival', chatbot: 's39:chatbot', openai: 's39:openai', chatgpt: 's39:chatgpt', famous: 's39:famous', overnight: 's39:overnight',
  s40: 's40', months: 's40:months', later: 's40:later', early: 's40:early', anthropic: 's40:anthropic', released: 's40:released', claude: 's40:claude', public: 's40:public',
  s41: 's41', since: 's41:since', family: 's41:family', models: 's41:models', small: 's41:small', fast: 's41:fast', cheap: 's41:cheap', large: 's41:large', slower: 's41:slower', capable: 's41:capable',
  s42: 's42', longer: 's42:longer', chats: 's42:chats',
  s43: 's43', february: 's43:february', showed: 's43:showed', code: 's43:code', tool: 's43:tool', suggest: 's43:suggest', plans: 's43:plans', writes: 's43:writes', tests: 's43:tests', fixes: 's43:fixes',
  s44: 's44', came: 's44:came', cowork: 's44:cowork', same: 's44:same', long: 's44:long', work: 's44:work', office: 's44:office', jobs: 's44:jobs',
}
const Launch: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KLA)
  const shot = cut(f, [[0, 'famous'], [q.s40 - 4, 'release'], [q.s41 - 4, 'family'], [q.s42 - 4, 'code'], [q.s44 - 4, 'cowork']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'famous' && (() => {
        // # a night city where phone screens light up window after window with a green chat icon — FAMOUS OVERNIGHT
        const t = span(f, q.famous, q.overnight + 20)
        return <g>
          <Grad id="alf-sky" top="#141830" bottom="#2A2E50" />
          {Array.from({ length: 9 }, (_, b) => <g key={b}><rect x={b * 214} y={400 - (b % 3) * 90} width={190} height={800} fill="#1E2238" stroke="#0A0C18" strokeWidth={4} />{Array.from({ length: 12 }, (_, k) => { const lit = ((b * 12 + k) * 37 % 100) / 100 < t; return <rect key={k} x={b * 214 + 24 + (k % 3) * 56} y={440 - (b % 3) * 90 + Math.floor(k / 3) * 110} width={36} height={56} fill={lit ? '#5AE0A0' : '#2E3450'} /> })}</g>)}
          <Calendar x={220} y={200} top="NOVEMBER" big="2022" c={C.red} s={0.75} />
          <g transform={`translate(1400 220) scale(${pop(f, q.chatgpt)})`}><rect x={-260} y={-60} width={520} height={120} rx={20} fill="#10A37F" stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(56)} fill="#FFFFFF">A RIVAL CHATBOT</text></g>
          <Tag x={1400} y={360} t="FROM OPENAI · CHATGPT" s={0.6} fill={C.paper} o={on(f, q.chatgpt, 8)} />
          <Tag x={960} y={1000} t="AI CHATBOTS FAMOUS — ALMOST OVERNIGHT" s={0.7} fill={C.gold} o={on(f, q.famous, 8)} />
        </g>
      })()}
      {shot === 'release' && (() => {
        // # a launch stage: curtain up on the orange CLAUDE card; a crowd raises phones
        return <g>
          <rect width={W} height={H} fill="#2A2238" />
          <path d="M0 0 H1920 V120 Q960 220 0 120 Z" fill="#8A2A2A" />
          <ellipse cx={960} cy={560} rx={520} ry={340} fill="#FFE0A8" opacity={0.15 + 0.15 * on(f, q.released, 10)} />
          <Asst x={960} y={lerp(800, 520, on(f, q.released, 18))} s={1.2} f={f} o={0.3 + 0.7 * on(f, q.released, 8)} />
          {Array.from({ length: 14 }, (_, k) => <Mini key={k} x={100 + k * 130} y={1060} s={3.2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 10 * on(f, q.claude, 8)} />)}
          <Calendar x={220} y={260} top="EARLY" big="2023" c={C.red} s={0.7} />
          <Tag x={960} y={60} t="ANTHROPIC RELEASES CLAUDE TO THE PUBLIC" s={0.7} fill={C.paper} o={on(f, q.public, 8)} />
        </g>
      })()}
      {shot === 'family' && (() => {
        // # a lineup of assistant cards from tiny to huge, with speed/price/brain dials: SMALL FAST CHEAP → LARGE SLOWER CAPABLE
        return <g>
          <rect width={W} height={H} fill="#FBF4EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8C0A0" />
          {[0.45, 0.65, 0.9, 1.15].map((s, k) => <g key={k} opacity={on(f, q.family + k * 6, 8)}><Asst x={240 + k * 440 + k * k * 20} y={FL - 150 * s - 10} s={s} f={f + k * 20} lines={2} /></g>)}
          <g transform="translate(400 180)" opacity={on(f, q.small, 8)}><Tag x={0} y={0} t="SMALL · FAST · CHEAP" s={0.65} fill="#B8F0A0" /></g>
          <g transform="translate(1500 180)" opacity={on(f, q.large, 8)}><Tag x={0} y={0} t="LARGE · SLOWER · MORE CAPABLE" s={0.65} fill="#FFE8D8" /></g>
          <path d="M520 300 H1300" stroke={INK} strokeWidth={6} markerEnd="" opacity={on(f, q.large, 8)} /><path d="M1280 280 L1310 300 L1280 320" stroke={INK} strokeWidth={6} fill="none" opacity={on(f, q.large, 8)} />
          <Tag x={960} y={70} t="A FAMILY OF MODELS" s={0.8} fill={C.paper} o={on(f, q.family, 8)} />
        </g>
      })()}
      {shot === 'code' && (() => {
        // # "no longer just chats": the chat card grows hands; FEB 2025 CLAUDE CODE: a 4-step loop board PLAN → WRITE → TEST → FIX
        const steps = [['PLANS IT', q.plans], ['WRITES IT', q.writes], ['TESTS IT', q.tests], ['FIXES IT', q.fixes]] as [string, number][]
        const s43 = f >= q.s43
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          {!s43 && <g><Asst x={960} y={540} s={1.2} f={f} /><g transform={`translate(960 260) scale(${pop(f, q.chats)})`}><rect x={-420} y={-56} width={840} height={112} rx={16} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>…AND IT NO LONGER JUST CHATS</text></g></g>}
          {s43 && <g>
            <Calendar x={220} y={200} top="FEBRUARY" big="2025" c={C.red} s={0.7} />
            <g transform="translate(960 560)"><rect x={-300} y={-200} width={600} height={400} rx={20} fill="#10141E" stroke="#5AE0C8" strokeWidth={6} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-260 + (k % 2) * 30} y={-160 + k * 42} width={((f * 5 + k * 60) % 380) + 40} height={18} rx={4} fill={['#5AE0C8', '#E8C84A', '#C8A8E8', '#E85A5A'][k % 4]} opacity={0.8} />)}</g>
            {steps.map(([t, at], k) => { const a = (k * Math.PI) / 2 - Math.PI / 2; return <g key={t} transform={`translate(${960 + Math.cos(a) * 560} ${560 + Math.sin(a) * 330}) scale(${0.8 + 0.2 * pop(f, at)})`} opacity={0.3 + 0.7 * on(f, at, 6)}><rect x={-130} y={-44} width={260} height={88} rx={14} fill={CLAY} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(44)} fill="#FFFFFF">{t}</text></g> })}
            <Tag x={1520} y={200} t="CLAUDE CODE" s={0.85} fill={C.paper} o={on(f, q.code, 8)} />
            <Tag x={960} y={1010} t="DOESN'T JUST SUGGEST CODE" s={0.55} fill="#FFE8D8" o={on(f, q.suggest, 8)} /></g>}
        </g>
      })()}
      {shot === 'cowork' && (() => {
        // # an office: CLAUDE COWORK card handles a long checklist across desks — spreadsheet, slides, inbox, report
        const tasks = ['SPREADSHEET', 'SLIDES', 'INBOX', 'REPORT', 'SCHEDULE']
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <Window id="alc-w" x={140} y={120} w={320} h={260} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <Asst x={1440} y={420} s={0.9} f={f} label="COWORK" />
          <g transform="translate(700 520)"><rect x={-320} y={-300} width={640} height={600} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={-280} y={-236} style={BB(40)} fill={INK}>STEP BY STEP</text>{tasks.map((t, k) => { const done = span(f, q.same, q.jobs + 20) * 5 > k + 0.5; return <g key={t}><rect x={-280} y={-190 + k * 96} width={56} height={56} rx={8} fill={done ? '#9ACF8A' : '#FFFFFF'} stroke={INK} strokeWidth={4} />{done && <path d={`M-270 ${-162 + k * 96} l14 14 l26 -30`} stroke={INK} strokeWidth={6} fill="none" />}<text x={-200} y={-148 + k * 96} style={BB(40)} fill={INK}>{t}</text></g> })}</g>
          <Cast who="lawyer" pose={act(f, [[q.s44, 'idle', 'neutral'], [q.office, 'thumbsUp', 'smiling']])} at={P(1500, FL + 80, 0.55)} f={f} flip seed={4} />
          <Tag x={960} y={70} t="CLAUDE COWORK — THE SAME LONG WORK FOR OTHER OFFICE JOBS" s={0.55} fill={C.paper} o={on(f, q.cowork, 8)} />
        </g>
      })()}
      <WGrade id="anl2" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s40 - 4} /><Flash f={f} at={q.s41 - 4} /><Flash f={f} at={q.s42 - 4} /><Flash f={f} at={q.s43} /><Flash f={f} at={q.s44 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-compute (s45–s50)
const KC = {
  s45: 's45', program: 's45:program', huge: 's45:huge', bill: 's45:bill', attached: 's45:attached', most: 's45:most', one: 's45:one', thing: 's45:thing',
  s46: 's46', computer: 's46:computer', power: 's46:power',
  s47: 's47', training: 's47:training', means: 's47:means', enormous: 's47:enormous', special: 's47:special', chips: 's47:chips', giant: 's47:giant', data: 's47:data', centers: 's47:centers',
  s48: 's48', every: 's48:every', smarter: 's48:smarter', version: 's48:version', needs: 's48:needs', more: 's48:more',
  s49: 's49', earned: 's49:earned', fortyone: 's49:fortyone', million: 's49:million', spent: 's49:spent', four: 's49:four', thirtythree: 's49:thirtythree', alone: 's49:alone',
  s50: 's50', ten: 's50:ten', dollars: 's50:dollars', computers: 's50:computers', one50: 's50:one', dollar: 's50:dollar', came: 's50:came',
}
const Compute: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'bill'], [q.s47 - 4, 'dc'], [q.s48 - 4, 'versions'], [q.s49 - 4, 'books'], [q.s50 - 4, 'ratio']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'bill' && (() => {
        // # a receipt unrolls from the Claude card down to the floor; one giant line dominates: COMPUTER POWER
        const len = span(f, q.bill, q.thing + 20)
        return <g>
          <rect width={W} height={H} fill="#FBF4EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8C0A0" />
          <Asst x={560} y={300} s={0.8} f={f} />
          <g transform="translate(1200 120)"><rect x={-240} y={0} width={480} height={60 + 820 * len} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={0} y={46} textAnchor="middle" style={BB(40)} fill={INK}>THE BILL</text>
            {['STAFF', 'OFFICES', 'OTHER'].map((t, k) => <g key={t} opacity={on(f, q.attached + k * 4, 6)}><text x={-200} y={120 + k * 60} style={BB(32)} fill={C.grey}>{t}</text><rect x={60} y={100 + k * 60} width={60 + k * 20} height={20} fill="#D8D8E0" /></g>)}
            {f >= q.s46 && <g transform={`translate(0 400) scale(${pop(f, q.computer)})`}><rect x={-220} y={-80} width={440} height={300} fill="#FFD0C8" stroke={C.red} strokeWidth={6} /><text y={0} textAnchor="middle" style={BB(56)} fill={INK}>COMPUTER</text><text y={70} textAnchor="middle" style={BB(56)} fill={INK}>POWER</text><text y={170} textAnchor="middle" style={BB(70)} fill={C.red}>$$$$$</text></g>}</g>
          <Tag x={560} y={620} t="A HUGE BILL — MOSTLY ONE THING" s={0.6} fill={C.paper} o={on(f, q.most, 8)} />
        </g>
      })()}
      {shot === 'dc' && (() => {
        // # a giant data center hall, rows of racks humming, a chip closeup glowing; heat shimmer
        return <g>
          <Grad id="acd-sky" top="#0E1420" bottom="#1E2638" />
          <path d="M0 340 L960 260 L1920 340 V1080 H0 Z" fill="#1A2030" />
          {Array.from({ length: 4 }, (_, r) => <Rack key={r} x={240 + r * 480} y={FL} n={6} f={f + r * 7} s={1 - r * 0.0} />)}
          <g transform={`translate(960 460) scale(${1.4 * pop(f, q.chips)})`}><Chip x={0} y={0} s={1.4} lit={(f / 8) % 2 > 1 ? 1 : 0} /></g>
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${300 + k * 280} 300 q20 -30 0 -60 q-20 -30 0 -60`} stroke="#FF8A5A" strokeWidth={5} fill="none" opacity={0.3 + 0.3 * Math.sin(f / 6 + k)} />)}
          <Tag x={960} y={90} t="ENORMOUS NUMBERS OF SPECIAL CHIPS · GIANT DATA CENTERS" s={0.6} fill={C.paper} o={on(f, q.special, 8)} />
        </g>
      })()}
      {shot === 'versions' && (() => {
        // # version cards V1→V4 each sitting on a bigger chip pile
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          {[1, 2, 3, 4].map((v, k) => <g key={v} opacity={on(f, q.every + k * 6, 8)}>{Array.from({ length: (k + 1) * 3 }, (_, j) => <Chip key={j} x={300 + k * 440 + ((j % (k + 2)) - (k + 1) / 2) * 70} y={FL - 40 - Math.floor(j / (k + 2)) * 70} s={0.45} />)}<g transform={`translate(${300 + k * 440} ${FL - 160 - (k + 1) * 80})`}><rect x={-90} y={-50} width={180} height={100} rx={16} fill={CLAY} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(50)} fill="#FFFFFF">V{v}</text></g></g>)}
          <Tag x={960} y={100} t="EVERY SMARTER VERSION NEEDS MORE" s={0.8} fill={C.paper} o={on(f, q.smarter, 8)} />
        </g>
      })()}
      {shot === 'books' && (() => {
        // # 2023 ledger: a thin green EARNED $41M bar vs a towering red COMPUTER POWER $433M bar
        const e = on(f, q.fortyone, 20); const s = span(f, q.spent, q.alone + 10)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <Calendar x={220} y={200} top="IN" big="2023" c={C.red} s={0.75} />
          <g transform="translate(960 940)"><path d="M-560 0 H560" stroke={INK} strokeWidth={6} />
            <rect x={-360} y={-60 * e} width={240} height={60 * e} fill="#9ACF8A" stroke={INK} strokeWidth={5} /><text x={-240} y={-80 * e - 20} textAnchor="middle" style={BB(64)} fill="#2A8A4A" opacity={e}>$41M</text><text x={-240} y={60} textAnchor="middle" style={BB(40)} fill={INK}>EARNED</text>
            <rect x={120} y={-640 * s} width={240} height={640 * s} fill="#E85A5A" stroke={INK} strokeWidth={5} /><text x={240} y={-640 * s - 30} textAnchor="middle" style={BB(64)} fill={C.red} opacity={on(f, q.thirtythree, 8)}>$433M</text><text x={240} y={60} textAnchor="middle" style={BB(40)} fill={INK}>COMPUTER POWER</text></g>
          <Tag x={1500} y={160} t="ON COMPUTER POWER ALONE" s={0.6} fill="#FFD0C8" o={on(f, q.alone, 8)} />
        </g>
      })()}
      {shot === 'ratio' && (() => {
        // # a seesaw: ONE $1 coin in vs TEN $1 bills stacked out — the bills side slams down
        const n = Math.round(on(f, q.ten, 30) * 10)
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <path d="M960 940 L900 800 H1020 Z" fill={C.wood} stroke={INK} strokeWidth={6} />
          <g transform={`translate(960 790) rotate(${lerp(0, 12, on(f, q.ten, 20))})`}><rect x={-640} y={-14} width={1280} height={28} fill={C.wood} stroke={INK} strokeWidth={5} />
            <g transform="translate(-500 -60)"><Coin x={0} y={0} s={1.2} /><Tag x={0} y={-120} t="$1 IN" s={0.55} fill="#B8F0A0" o={on(f, q.dollar, 8)} /></g>
            <g transform="translate(480 -24)">{Array.from({ length: n }, (_, k) => <rect key={k} x={-100} y={-28 - k * 28} width={200} height={26} rx={4} fill={['#E85A5A', '#D84A4A'][k % 2]} stroke={INK} strokeWidth={2} />)}<Tag x={0} y={-340} t="$10+ ON COMPUTERS" s={0.55} fill="#FFD0C8" o={on(f, q.computers, 8)} /></g></g>
          <Tag x={960} y={90} t="MORE THAN $10 SPENT FOR EVERY $1 THAT CAME IN" s={0.7} fill={C.paper} o={on(f, q.came, 8)} />
        </g>
      })()}
      <WGrade id="anc" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s46} /><Flash f={f} at={q.s47 - 4} /><Flash f={f} at={q.s48 - 4} /><Flash f={f} at={q.s49 - 4} /><Flash f={f} at={q.s50 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-raise (s51–s58)
const KR = {
  s51: 's51', company: 's51:company', keep: 's51:keep', raising: 's51:raising', money: 's51:money',
  s52: 's52', five: 's52:five', million: 's52:million', came: 's52:came', crypto: 's52:crypto', exchange: 's52:exchange', ftx: 's52:ftx',
  s53: 's53', later: 's53:later', year: 's53:year', ftx53: 's53:ftx', collapsed: 's53:collapsed',
  s54: 's54', after: 's54:after', biggest: 's54:biggest', tech: 's54:tech', companies: 's54:companies', world: 's54:world',
  s55: 's55', next: 's55:next', years: 's55:years', amazon: 's55:amazon', eight: 's55:eight', billion: 's55:billion', google: 's55:google', three: 's55:three', billion55: 's55:billion#2',
  s56: 's56', why: 's56:why', agree: 's56:agree', two: 's56:two', reasons: 's56:reasons',
  s57: 's57', first: 's57:first', share: 's57:share', company57: 's57:company',
  s58: 's58', second: 's58:second', buys: 's58:buys', huge: 's58:huge', computer: 's58:computer', power: 's58:power', sells: 's58:sells', clouds: 's58:clouds',
}
const Raise: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'tank'], [q.s52 - 4, 'ftx'], [q.s54 - 4, 'giants'], [q.s56 - 4, 'why'], [q.s58 - 4, 'loop']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'tank' && (() => {
        // # a fuel gauge on a rocket-shaped company keeps dropping; a hand keeps refilling with money cans
        const g = 0.5 + 0.4 * Math.sin((f - q.s51) / 14)
        return <g>
          <Grad id="art-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B890" />
          <Lab x={700} y={FL} s={0.7} sign="ANTHROPIC" col="#F2E6DA" />
          <g transform="translate(1400 560)"><rect x={-90} y={-300} width={180} height={600} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-70} y={280 - 560 * g} width={140} height={560 * g} fill={C.gold} /><text y={-330} textAnchor="middle" style={BB(40)} fill={INK}>CASH</text></g>
          {Array.from({ length: 4 }, (_, k) => { const t = ((f - q.raising) / 30 + k / 4) % 1; return f > q.raising ? <Bill key={k} x={lerp(1800, 1420, t)} y={lerp(200, 300, t)} s={0.7} o={1 - t} /> : null })}
          <Tag x={960} y={100} t="SO IT HAD TO KEEP RAISING MONEY" s={0.8} fill={C.paper} o={on(f, q.keep, 8)} />
        </g>
      })()}
      {shot === 'ftx' && (() => {
        // # 2022: a crypto exchange tower hands over $500M — then (s53) it cracks and collapses into rubble
        const fall = on(f, q.collapsed, 24)
        return <g>
          <Grad id="arf-sky" top={f >= q.s53 ? '#3A2A3A' : '#9AB8E0'} bottom={f >= q.s53 ? '#6A4A4A' : '#EEF4FA'} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A8A90" />
          <Calendar x={220} y={200} top="IN" big="2022" c={C.red} s={0.7} />
          <g transform={`translate(560 ${FL}) rotate(${fall * 18}) translate(0 ${fall * 200})`}><rect x={-150} y={-640} width={300} height={640} fill="#4A3A7A" stroke={INK} strokeWidth={6} />{Array.from({ length: 10 }, (_, k) => <rect key={k} x={-110 + (k % 2) * 120} y={-600 + Math.floor(k / 2) * 110} width={100} height={70} fill="#8A7AC8" />)}<rect x={-140} y={-720} width={280} height={80} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-666} textAnchor="middle" style={BB(40)} fill={INK}>CRYPTO EXCHANGE</text>{fall > 0.1 && <path d="M-40 -600 L20 -400 L-30 -250 L40 -60" stroke={INK} strokeWidth={8} fill="none" />}</g>
          {fall > 0.5 && Array.from({ length: 10 }, (_, k) => <rect key={k} x={360 + k * 50} y={FL - 30 - (k % 3) * 20} width={60} height={40} fill="#6A5A8A" stroke={INK} strokeWidth={3} transform={`rotate(${k * 23} ${380 + k * 50} ${FL})`} />)}
          <Lab x={1420} y={FL} s={0.55} sign="ANTHROPIC" col="#F2E6DA" />
          <g transform={`translate(${lerp(700, 1300, on(f, q.came, 24))} 560)`} opacity={1 - on(f, q.s53, 8) * 0.3}><path d="M-110 0 Q-140 -140 -60 -190 L-40 -220 H40 L60 -190 Q140 -140 110 0 Z" fill="#C8A060" stroke={INK} strokeWidth={6} /><text y={-80} textAnchor="middle" style={BB(46)} fill={INK}>$500M</text></g>
          <Tag x={960} y={100} t={f >= q.s53 ? 'LATER THAT SAME YEAR — FTX COLLAPSED' : 'FROM A CRYPTO EXCHANGE CALLED FTX'} s={0.7} fill={f >= q.s53 ? '#FFD0C8' : C.paper} o={on(f, f >= q.s53 ? q.collapsed : q.crypto, 8)} />
        </g>
      })()}
      {shot === 'giants' && (() => {
        // # two giant generic towers (orange-arrow box = online store giant, multicolour = search giant) pour money
        const amz = span(f, q.amazon, q.billion + 20); const ggl = span(f, q.google, q.billion55 + 20)
        return <g>
          <Grad id="arg-sky" top="#BDD8F0" bottom="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          <g transform="translate(360 940)"><rect x={-200} y={-760} width={400} height={760} fill="#2A3444" stroke={INK} strokeWidth={6} /><text y={-680} textAnchor="middle" style={BB(56)} fill="#FFB84A">AMAZON</text>{Array.from({ length: 14 }, (_, k) => <rect key={k} x={-160 + (k % 2) * 180} y={-600 + Math.floor(k / 2) * 80} width={140} height={50} fill="#4A5468" />)}</g>
          <g transform="translate(1560 940)"><rect x={-200} y={-680} width={400} height={680} fill="#F4F4F8" stroke={INK} strokeWidth={6} /><text y={-600} textAnchor="middle" style={BB(56)} fill="#4A80E8">GOOGLE</text>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={-160 + (k % 2) * 180} y={-520 + Math.floor(k / 2) * 80} width={140} height={50} fill={['#E85A5A', '#E8C84A', '#5AC88A', '#5AA8E8'][k % 4]} opacity={0.5} />)}</g>
          <Lab x={960} y={FL} s={0.5} sign="ANTHROPIC" col="#F2E6DA" />
          {Array.from({ length: Math.round(amz * 16) }, (_, k) => <rect key={`a${k}`} x={600 + (k % 4) * 40} y={FL - 280 - Math.floor(k / 4) * 30} width={36} height={24} rx={3} fill="#9ACF8A" stroke={INK} strokeWidth={2} />)}
          {Array.from({ length: Math.round(ggl * 6) }, (_, k) => <rect key={`g${k}`} x={1180 + (k % 3) * 40} y={FL - 280 - Math.floor(k / 3) * 30} width={36} height={24} rx={3} fill="#9ACF8A" stroke={INK} strokeWidth={2} />)}
          <Tag x={680} y={460} t="$8 BILLION" s={0.6} fill={C.gold} o={on(f, q.eight, 8)} /><Tag x={1240} y={460} t="ABOUT $3 BILLION" s={0.6} fill={C.gold} o={on(f, q.three, 8)} />
          <Tag x={960} y={90} t={f >= q.s55 ? 'OVER THE NEXT TWO YEARS' : 'THEN: THE BIGGEST TECH COMPANIES IN THE WORLD'} s={0.65} fill={C.paper} o={on(f, f >= q.s55 ? q.next : q.biggest, 8)} />
        </g>
      })()}
      {shot === 'why' && (() => {
        // # WHY WOULD THEY? two reason cards; card 1: a pie with a slice handed over — A SHARE OF THE COMPANY
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform={`translate(960 160) scale(${pop(f, q.why)})`}><rect x={-360} y={-60} width={720} height={120} rx={16} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={22} textAnchor="middle" style={BB(60)} fill={INK}>WHY WOULD THEY AGREE?</text></g>
          {[1, 2].map((n, k) => <g key={n} transform={`translate(${560 + k * 800} 400)`} opacity={on(f, q.reasons + k * 6, 8)}><circle r={60} fill={CLAY} stroke={INK} strokeWidth={6} /><text y={24} textAnchor="middle" style={BB(70)} fill="#FFFFFF">{n}</text></g>)}
          {f >= q.s57 && <g><g transform="translate(560 720)"><circle r={200} fill="#F2E6DA" stroke={INK} strokeWidth={6} /><path d={`M0 0 L200 0 A200 200 0 0 0 ${200 * Math.cos(-0.9)} ${200 * Math.sin(-0.9)} Z`} fill={CLAY} stroke={INK} strokeWidth={5} transform={`translate(${on(f, q.share, 16) * 120} ${-on(f, q.share, 16) * 60})`} /></g><Tag x={560} y={980} t="A SHARE OF THE COMPANY" s={0.6} fill={C.paper} o={on(f, q.share, 8)} /></g>}
        </g>
      })()}
      {shot === 'loop' && (() => {
        // # reason 2: a circular flow — money from Anthropic flows to the CLOUD (compute), and Claude is sold back out THROUGH the
        //   cloud to customers
        const t = (f - q.s58) / 40
        return <g>
          <Grad id="arl-sky" top="#BDE0F8" bottom="#EEF6FF" />
          <g transform="translate(1400 420)"><circle cx={-120} cy={0} r={130} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cx={80} cy={-50} r={160} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cx={240} cy={30} r={120} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-250} y={0} width={620} height={150} fill="#FFFFFF" /><path d="M-250 150 H370" stroke={INK} strokeWidth={6} /><text x={60} y={70} textAnchor="middle" style={BB(56)} fill={INK}>THEIR CLOUD</text></g>
          <Lab x={440} y={940} s={0.55} sign="ANTHROPIC" col="#F2E6DA" />
          <path d="M600 500 Q960 260 1200 380" stroke={C.gold} strokeWidth={14} fill="none" strokeDasharray="30 20" strokeDashoffset={-f * 3} opacity={on(f, q.buys, 8)} />
          <path d="M1500 620 Q1300 900 700 860" stroke={CLAY} strokeWidth={14} fill="none" strokeDasharray="30 20" strokeDashoffset={-f * 3} opacity={on(f, q.sells, 8)} />
          {f > q.buys && Array.from({ length: 4 }, (_, k) => { const u = (t + k / 4) % 1; return <Coin key={k} x={lerp(600, 1200, u)} y={lerp(500, 380, u) - Math.sin(u * Math.PI) * 140} s={0.5} /> })}
          <Tag x={900} y={240} t="BUYS HUGE COMPUTER POWER FROM THEM" s={0.55} fill={C.gold} o={on(f, q.computer, 8)} />
          <Tag x={1200} y={980} t="SELLS CLAUDE THROUGH THEIR CLOUDS TOO" s={0.55} fill="#FFE8D8" o={on(f, q.clouds, 8)} />
          {f > q.sells && Array.from({ length: 6 }, (_, k) => <Mini key={k} x={1600 + (k % 3) * 90} y={1040 - Math.floor(k / 3) * 0} s={2.6} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={on(f, q.sells + k * 3, 8)} />)}
        </g>
      })()}
      <WGrade id="anr3" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s52 - 4} /><Flash f={f} at={q.s53} /><Flash f={f} at={q.s54 - 4} /><Flash f={f} at={q.s56 - 4} /><Flash f={f} at={q.s58 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ anr-value (s59–s66)
const KV = {
  s59: 's59', investors: 's59:investors', paying: 's59:paying', more: 's59:more', each: 's59:each', time: 's59:time',
  s60: 's60', works: 's60:works', step: 's60:step',
  s61: 's61', february: 's61:february', paid: 's61:paid', thirty: 's61:thirty', billion: 's61:billion', price: 's61:price', valued: 's61:valued', whole: 's61:whole', three: 's61:three', eighty: 's61:eighty', billion61: 's61:billion#2',
  s62: 's62', divided: 's62:divided', three62: 's62:three', about: 's62:about', eight: 's62:eight', percent: 's62:percent',
  s63: 's63', bought: 's63:bought', eight63: 's63:eight', cents: 's63:cents', every: 's63:every', dollar: 's63:dollar', worth: 's63:worth',
  s64: 's64', months: 's64:months', later: 's64:later', round: 's64:round', valued64: 's64:valued', nine: 's64:nine', sixtyfive: 's64:sixtyfive', dollars64: 's64:dollars',
  s65: 's65', why: 's65:why', anyone: 's65:anyone', much: 's65:much', spending: 's65:spending', earned: 's65:earned',
  s66: 's66', answer: 's66:answer', who: 's66:who', paying66: 's66:paying', much66: 's66:much',
}
const Value: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KV)
  const shot = cut(f, [[0, 'stairs'], [q.s61 - 4, 'deal'], [q.s62 - 4, 'math'], [q.s63 - 4, 'cents'], [q.s64 - 4, 'jump'], [q.s65 - 4, 'puzzle']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'stairs' && (() => {
        // # a price-tag staircase: each investor steps up paying a bigger tag
        return <g>
          <Grad id="avs-sky" top="#FFC89A" bottom="#FFF4E0" />
          {Array.from({ length: 5 }, (_, k) => <g key={k} opacity={on(f, q.investors + k * 6, 8)}><rect x={260 + k * 300} y={FL - (k + 1) * 120} width={300} height={(k + 1) * 120} fill={['#E8D8C8', '#E0C8B0', '#D8B898', '#D0A880', CLAY][k]} stroke={INK} strokeWidth={5} /><Tag x={410 + k * 300} y={FL - (k + 1) * 120 - 160} t={['$', '$$', '$$$', '$$$$', '$$$$$'][k]} s={0.5} fill={C.paper} /></g>)}
          {Array.from({ length: 5 }, (_, k) => <Mini key={k} x={410 + k * 300} y={FL - (k + 1) * 120} s={2.6} c={MINI_C[(k + 2) % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={on(f, q.investors + k * 6, 8)} bob={-Math.abs(Math.sin(f / 5 + k)) * 6} />)}
          <Tag x={960} y={100} t={f >= q.s60 ? "HERE'S HOW THAT WORKS — STEP BY STEP" : 'INVESTORS PAYING MORE EACH TIME'} s={0.75} fill={C.paper} o={on(f, f >= q.s60 ? q.works : q.paying, 8)} />
        </g>
      })()}
      {shot === 'deal' && (() => {
        // # Feb 2026: a $30B cheque slides across a table toward a big building price tag $380B
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={760} width={W} height={60} fill={C.wood} stroke={INK} strokeWidth={5} />
          <Calendar x={220} y={200} top="FEBRUARY" big="2026" c={C.red} s={0.7} />
          <g transform={`translate(${lerp(400, 760, on(f, q.paid, 20))} 700) rotate(-4)`}><rect x={-260} y={-90} width={520} height={180} rx={8} fill="#E8F8E0" stroke={INK} strokeWidth={5} /><text x={-220} y={-30} style={BB(30)} fill={C.grey}>INVESTORS PAY</text><text x={0} y={50} textAnchor="middle" style={BB(90)} fill="#2A8A4A">$30B</text></g>
          <g transform="translate(1440 560)"><Lab x={0} y={200} s={0.55} sign="ANTHROPIC" col="#F2E6DA" /><g transform={`translate(0 -320) rotate(${Math.sin(f / 12) * 4}) scale(${pop(f, q.eighty)})`}><path d="M-200 -70 H160 L220 0 L160 70 H-200 Z" fill={C.gold} stroke={INK} strokeWidth={6} /><circle cx={170} cy={0} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text x={-20} y={30} textAnchor="middle" style={BB(80)} fill={INK}>$380B</text></g></g>
          <Tag x={1100} y={90} t="AT A PRICE THAT VALUED THE WHOLE COMPANY AT…" s={0.55} fill={C.paper} o={on(f, q.valued, 8)} />
        </g>
      })()}
      {shot === 'math' && (() => {
        // # the division as a big chalkboard: 30 ÷ 380 ≈ 8%
        return <g>
          <rect width={W} height={H} fill="#2A3A30" />
          <rect x={160} y={180} width={1600} height={720} rx={16} fill="#2E4A3A" stroke="#8A6A40" strokeWidth={24} />
          <text x={960} y={540} textAnchor="middle" style={BB(200)} fill="#F4F4E8"><tspan opacity={on(f, q.s62, 8)}>30</tspan><tspan opacity={on(f, q.divided, 8)}> ÷ </tspan><tspan opacity={on(f, q.three62, 8)}>380</tspan></text>
          <g transform={`translate(960 780) scale(${pop(f, q.eight)})`}><text textAnchor="middle" style={BB(150)} fill={C.gold}>≈ 8%</text></g>
        </g>
      })()}
      {shot === 'cents' && (() => {
        // # a giant $1 coin cut like a pie: an 8-cent sliver lifts out to the investors
        const lift = on(f, q.cents, 18)
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <g transform="translate(860 560)"><circle r={340} fill={C.gold} stroke={INK} strokeWidth={8} /><text y={60} textAnchor="middle" style={BB(200)} fill="#B88A20" opacity={0.6}>$1</text><g transform={`translate(${lift * 160} ${-lift * 120})`}><path d={`M0 0 L340 0 A340 340 0 0 0 ${340 * Math.cos(-0.5)} ${340 * Math.sin(-0.5)} Z`} fill="#E8B84A" stroke={INK} strokeWidth={6} /></g></g>
          <Tag x={1460} y={260} t="8¢" s={1.2} fill="#B8F0A0" o={on(f, q.eight63, 8)} />
          <Tag x={960} y={980} t="$30B BOUGHT ABOUT 8 CENTS OF EVERY DOLLAR" s={0.7} fill={C.paper} o={on(f, q.bought, 8)} />
        </g>
      })()}
      {shot === 'jump' && (() => {
        // # three months later: the price tag rockets from $380B to $965B; calendar pages flip
        const t = span(f, q.nine, q.dollars64 + 10)
        return <g>
          <Grad id="avj-sky" top="#1E2A4A" bottom="#4A3A6A" />
          {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 197) % 1920} cy={(k * 113) % 700} r={3} fill="#FFFFFF" opacity={0.5} />)}
          <path d="M200 900 Q800 880 1100 600 T1700 180" stroke={CLAY} strokeWidth={10} fill="none" strokeDasharray="2000" strokeDashoffset={2000 - t * 2000} />
          <g transform={`translate(${lerp(200, 1700, t)} ${lerp(900, 180, t * t)})`}><path d="M-160 -60 H120 L170 0 L120 60 H-160 Z" fill={C.gold} stroke={INK} strokeWidth={6} /><text x={-20} y={26} textAnchor="middle" style={BB(66)} fill={INK}>${Math.round(lerp(380, 965, t))}B</text></g>
          <Calendar x={220} y={200} top="3 MONTHS" big="LATER" c={C.red} s={0.7} />
          <Tag x={960} y={1000} t="ANOTHER ROUND VALUED ANTHROPIC AT $965 BILLION" s={0.6} fill={C.paper} o={on(f, q.valued64, 8)} />
        </g>
      })()}
      {shot === 'puzzle' && (() => {
        // # you stare at a scale: a pile of SPENDING outweighs EARNED, yet a $965B tag hangs over it; then a spotlight moves
        //   to a door marked WHO PAYS? — the next chapter
        const s66 = f >= q.s66
        return <g>
          <rect width={W} height={H} fill={s66 ? '#2A2238' : '#F4F0E8'} />
          <rect x={0} y={FL} width={W} height={H - FL} fill={s66 ? '#3A3248' : '#B8A890'} />
          {!s66 && <g><g transform="translate(1160 600)"><path d="M0 -40 V340" stroke={INK} strokeWidth={10} /><g transform="rotate(10)"><path d="M-320 -40 H320" stroke={INK} strokeWidth={8} /><g transform="translate(-320 20)"><rect x={-110} y={0} width={220} height={60} fill="#9ACF8A" stroke={INK} strokeWidth={4} /><text x={0} y={110} textAnchor="middle" style={BB(36)} fill={INK}>EARNED</text></g><g transform="translate(320 20)"><rect x={-110} y={0} width={220} height={160} fill="#E85A5A" stroke={INK} strokeWidth={4} /><text x={0} y={210} textAnchor="middle" style={BB(36)} fill={INK}>SPENDING</text></g></g></g>
            <Cast who="hero" pose={act(f, [[q.s65, 'think', 'neutral'], [q.spending, 'scratchHead', 'neutral']])} at={P(420, FL + 80, 0.8)} f={f} />
            <Tag x={960} y={100} t="WHY PAY THAT MUCH FOR A COMPANY SPENDING MORE THAN IT EARNED?" s={0.55} fill={C.paper} o={on(f, q.why, 8)} /></g>}
          {s66 && <g><ellipse cx={960} cy={900} rx={360} ry={60} fill="#FFE0A8" opacity={0.3} /><path d="M760 0 L560 900 H1360 L1160 0 Z" fill="#FFE0A8" opacity={0.12} />
            <g transform="translate(960 900)"><rect x={-160} y={-440} width={320} height={440} fill="#8A5A3A" stroke={INK} strokeWidth={6} /><circle cx={100} cy={-220} r={14} fill={C.gold} /><g transform={`translate(0 -540) scale(${pop(f, q.who)})`}><rect x={-240} y={-50} width={480} height={100} rx={14} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={18} textAnchor="middle" style={BB(50)} fill={INK}>WHO PAYS — AND HOW MUCH?</text></g></g>
            <Tag x={960} y={100} t="THE ANSWER IS IN WHO WAS PAYING ANTHROPIC" s={0.65} fill={C.paper} o={on(f, q.answer, 8)} /></g>}
        </g>
      })()}
      <WGrade id="anv" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s61 - 4} /><Flash f={f} at={q.s62 - 4} /><Flash f={f} at={q.s63 - 4} /><Flash f={f} at={q.s64 - 4} /><Flash f={f} at={q.s65 - 4} /><Flash f={f} at={q.s66} />
    </g>
  )
}

export const ANX_B = [
  makePiece('anr-train', 'Alive redraw, s34–s38: STEP 2 · PEOPLE RATE ITS ANSWERS — three raters under answer cards hold up ★★★★★ / ★☆☆☆☆ / ★★★★★ cards, TRAINED TO GIVE MORE OF THE HIGHLY RATED ANSWERS; STEP 3 · CONSTITUTIONAL AI — in a lamp-lit study a big book opens on a lectern, numbered principle lines writing in, CLAUDE\'S CONSTITUTION; the MODEL card holds ITS OWN ANSWER page beside a RULEBOOK, one line struck in red ✗ then rewritten green ✓; four coloured bars slide in 1 BE SAFE · 2 BE ETHICAL · 3 FOLLOW ANTHROPIC\'S GUIDELINES · 4 BE GENUINELY HELPFUL', {
    mood: 'light', Component: Train, beats: Object.values(KT), sfx: [['s36:constitution', 'pop', 0.05], ['s37:rewrites', 'tick', 0.05]] }),
  makePiece('anr-launch', 'Alive redraw, s39–s44: NOVEMBER 2022 a night city where window after window lights green, A RIVAL CHATBOT · FROM OPENAI · CHATGPT, FAMOUS — ALMOST OVERNIGHT; a red-curtained stage where the orange CLAUDE card rises as a crowd bounces, EARLY 2023; a lineup of four assistant cards from tiny to huge, SMALL · FAST · CHEAP → LARGE · SLOWER · MORE CAPABLE; …AND IT NO LONGER JUST CHATS, then FEBRUARY 2025 a dark code window ringed by PLANS IT · WRITES IT · TESTS IT · FIXES IT, CLAUDE CODE; an office checklist SPREADSHEET · SLIDES · INBOX · REPORT · SCHEDULE ticking off beside a COWORK card', {
    mood: 'light', Component: Launch, beats: Object.values(KLA), sfx: [['s40:released', 'pop', 0.05], ['s43:code', 'pop', 0.05]] }),
  makePiece('anr-compute', 'Alive redraw, s45–s50: THE BILL receipt unrolls from the Claude card — STAFF, OFFICES, OTHER small, then a giant red COMPUTER POWER $$$$$ line; a dark data-centre hall of blinking racks with a glowing chip, ENORMOUS NUMBERS OF SPECIAL CHIPS · GIANT DATA CENTERS; version cards V1→V4 on ever-bigger chip piles, EVERY SMARTER VERSION NEEDS MORE; IN 2023 a short green EARNED $41M bar beside a towering red COMPUTER POWER $433M bar; a seesaw slams down under ten red bills against one $1 coin, MORE THAN $10 SPENT FOR EVERY $1 THAT CAME IN', {
    mood: 'light', Component: Compute, beats: Object.values(KC), sfx: [['s49:thirtythree', 'pop', 0.05], ['s50:ten', 'tick', 0.05]] }),
  makePiece('anr-raise', 'Alive redraw, s51–s58: a CASH gauge beside the ANTHROPIC building keeps draining as bills fly in, SO IT HAD TO KEEP RAISING MONEY; 2022 a purple CRYPTO EXCHANGE tower hands a $500M sack across — then the sky darkens, it cracks and topples into rubble, LATER THAT SAME YEAR — FTX COLLAPSED; AMAZON and GOOGLE towers stack piles of cash beside Anthropic, $8 BILLION / ABOUT $3 BILLION; WHY WOULD THEY AGREE? 1 · 2 — a pie slice lifts out, A SHARE OF THE COMPANY; a loop where coins flow from Anthropic into THEIR CLOUD and Claude flows back out to customers, BUYS HUGE COMPUTER POWER FROM THEM / SELLS CLAUDE THROUGH THEIR CLOUDS TOO', {
    mood: 'light', Component: Raise, beats: Object.values(KR), sfx: [['s53:collapsed', 'tick', 0.05], ['s55:eight', 'pop', 0.05]] }),
  makePiece('anr-value', 'Alive redraw, s59–s66: investors bob up a sunset staircase of ever-bigger $ tags, INVESTORS PAYING MORE EACH TIME; FEBRUARY 2026 a $30B cheque slides across a table toward a swinging $380B tag on the Anthropic building; a chalkboard 30 ÷ 380 ≈ 8%; a giant gold $1 coin loses an 8¢ slice, $30B BOUGHT ABOUT 8 CENTS OF EVERY DOLLAR; under a night sky a gold tag rockets $380B → $965B, 3 MONTHS LATER; you puzzle at a scale where SPENDING outweighs EARNED, then a spotlight falls on a door WHO PAYS — AND HOW MUCH?', {
    mood: 'light', Component: Value, beats: Object.values(KV), sfx: [['s62:eight', 'pop', 0.05], ['s64:sixtyfive', 'pop', 0.05]] }),
]
