// ============================================================
// AIX part d — s113–s137.
// aix-bet (s113–s115): a casino-style roulette table where three company chips stack on GUESSING MACHINE; the payout
//   board shows BETTER ANSWERS · FASTER CODE · QUICKER RESEARCH · WORK DONE FOR YOU; a signpost WHERE IT'S HEADING.
// aix-next (s116–s123): today you ask → it answers (a Q&A ping-pong); next: an AGENT robot-butler leaves the radio,
//   finds a gardening gift, compares three price tags, orders it (if you let it, a permission toggle); underneath
//   the same loop GUESS NEXT STEP → CHECK → TRY AGAIN; models hop into a robot, a car and a phone; a mountain with a
//   flag AGI on the summit wrapped in fog: OUTPERFORM PEOPLE AT MOST PAID WORK; experts split NOBODY KNOWS.
// aix-open (s124–s128): three big open doors with question marks: 1) WILL THE SPENDING PAY OFF? (a growing pile, 2027
//   MORE); 2) CAN THEY STOP MAKING THINGS UP? (a wrong card slipping through a sieve); 3) HOW WILL WORK CHANGE? (an
//   office with a half-written book "STILL BEING WRITTEN").
// aix-end (s129–s137): recap through the garden: the birthday message → tokens → the knob radio guessing → the loop
//   → video-game chips → data centres with $1.5B a day; IT ISN'T A MIND (an empty thought bubble), A VERY, VERY GOOD
//   GUESSER, the whole world betting; final: grandma reading her card as the reply appears word by word, you smiling.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span,
} from '../bbw/kit'
import { Tomato, KnobRadio, ChatBox, Garden } from './a'
import { Gpu } from './b'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
const Tag: React.FC<{ x: number; y: number; t: string; s?: number; fill?: string; ink?: string; o?: number; r?: number }> = ({ x, y, t, s = 1, fill = C.paper, ink = INK, o = 1, r = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-(t.length * 14 + 30)} y={-40} width={t.length * 28 + 60} height={80} rx={14} fill={fill} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(46)} fill={ink}>{t}</text></g>
)
// # the AGENT: a little brass butler-robot with a radio-knob chest
const Agent: React.FC<{ x: number; y: number; s?: number; f: number; walk?: number; carry?: boolean }> = ({ x, y, s = 1, f, walk = 0, carry }) => (
  <g transform={`translate(${x} ${y + (walk ? -Math.abs(Math.sin(f / 4)) * 10 : 0)}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={90} ry={16} fill="#000000" opacity={0.15} />
    <rect x={-50} y={-60} width={30} height={60} rx={10} fill="#C88A4A" stroke={INK} strokeWidth={5} transform={`rotate(${walk ? Math.sin(f / 4) * 14 : 0} -35 -60)`} />
    <rect x={20} y={-60} width={30} height={60} rx={10} fill="#C88A4A" stroke={INK} strokeWidth={5} transform={`rotate(${walk ? -Math.sin(f / 4) * 14 : 0} 35 -60)`} />
    <rect x={-80} y={-230} width={160} height={180} rx={30} fill="#E8C890" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((k) => <g key={k} transform={`translate(${-44 + k * 44} -150) rotate(${f * 4 + k * 60})`}><circle r={16} fill={C.teal} stroke={INK} strokeWidth={4} /><path d="M0 0 V-12" stroke="#FFFFFF" strokeWidth={4} /></g>)}
    <rect x={-60} y={-330} width={120} height={100} rx={26} fill="#C88A4A" stroke={INK} strokeWidth={6} />
    <circle cx={-24} cy={-284} r={14} fill="#7AF0C8" stroke={INK} strokeWidth={4} /><circle cx={24} cy={-284} r={14} fill="#7AF0C8" stroke={INK} strokeWidth={4} />
    <path d="M-20 -252 Q0 -240 20 -252" stroke={INK} strokeWidth={5} fill="none" />
    <path d="M0 -330 V-370" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-376} r={10} fill={C.red} stroke={INK} strokeWidth={3} />
    <path d={carry ? 'M-80 -190 L-110 -120 L-60 -110' : 'M-80 -190 L-110 -110'} stroke={INK} strokeWidth={16} strokeLinecap="round" fill="none" />
    <path d={carry ? 'M80 -190 L110 -120 L60 -110' : 'M80 -190 L110 -110'} stroke={INK} strokeWidth={16} strokeLinecap="round" fill="none" />
    {carry && <g transform="translate(0 -110)"><rect x={-70} y={-60} width={140} height={110} rx={10} fill={C.red} stroke={INK} strokeWidth={5} /><path d="M0 -60 V50 M-70 -10 H70" stroke={C.gold} strokeWidth={10} /><path d="M0 -60 q-40 -40 -50 0 M0 -60 q40 -40 50 0" stroke={C.gold} strokeWidth={8} fill="none" /></g>}
  </g>
)

// ------------------------------------------------------------ aix-bet (s113–s115)
const KB = {
  s113: 's113', why: 's113:why', anyone: 's113:anyone', spend: 's113:spend', guessing: 's113:guessing', machine: 's113:machine',
  s114: 's114', companies: 's114:companies', betting: 's114:betting', better: 's114:better', worth: 's114:worth', answers: 's114:answers', faster: 's114:faster', quicker: 's114:quicker', research: 's114:research', work: 's114:work', done: 's114:done',
  s115: 's115', brings: 's115:brings', heading: 's115:heading',
}
const Bet: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'table'], [q.s115 - 4, 'sign']] as [number, string][])
  return (
    <g>
      {shot === 'table' && (() => {
        // # a green-felt betting table: the radio sits on the GUESSING MACHINE square; three companies push towers of chips on it;
        //   a payout board lists what they hope to win
        const pays = [['BETTER ANSWERS', q.answers], ['FASTER CODE', q.faster], ['QUICKER RESEARCH', q.quicker], ['WORK DONE FOR YOU', q.done]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#2A1A2A" />
          {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={120 + k * 240} cy={80} r={30} fill="#FFE8A0" opacity={0.35 + 0.2 * Math.sin(f / 6 + k)} />)}
          <ellipse cx={760} cy={760} rx={760} ry={300} fill="#1E7A4A" stroke="#6A3A1E" strokeWidth={30} />
          <rect x={460} y={600} width={600} height={260} rx={10} fill="none" stroke="#E8F0D0" strokeWidth={6} /><text x={760} y={840} textAnchor="middle" style={BB(40)} fill="#E8F0D0">GUESSING MACHINE</text>
          <KnobRadio x={760} y={760} s={0.42} f={f} rows={3} spin={Math.sin(f / 5) * 0.1} />
          {[['AMAZON', C.coral], ['ALPHABET', C.blue], ['META', C.teal]].map(([n, col], k) => { const t = on(f, q.betting + k * 8, 16); const n2 = Math.round(lerp(2, 9, t)); return <g key={n} transform={`translate(${lerp(200 + k * 560, 560 + k * 200, t)} ${lerp(1020, 700, t)})`}>{Array.from({ length: n2 }, (_, j) => <ellipse key={j} cx={0} cy={-j * 14} rx={50} ry={16} fill={col} stroke={INK} strokeWidth={3} />)}<text y={60} textAnchor="middle" style={BB(30)} fill="#FFFFFF">{n}</text></g> })}
          <Board x={1560} y={460} w={600} h={560} c="#0A1E2A" o={on(f, q.better, 8)}><text x={0} y={-220} textAnchor="middle" style={BB(46)} fill="#9AF0E0">THE HOPED-FOR PAYOUT</text>{pays.map(([t, at], k) => <g key={t} opacity={on(f, at, 6)}><circle cx={-240} cy={-110 + k * 100} r={16} fill={C.gold} /><text x={-210} y={-96 + k * 100} style={BB(42)} fill="#FFFFFF">{t}</text></g>)}</Board>
          <Tag x={760} y={180} t="WHY SPEND THAT MUCH?" s={0.9} fill="#FFF0D8" o={on(f, q.why, 8) * (1 - on(f, q.s114, 8))} />
          <Tag x={760} y={180} t="A BET: IT'LL BE WORTH EVEN MORE" s={0.8} fill="#B8F0A0" o={on(f, q.worth, 8)} />
        </g>
      })()}
      {shot === 'sign' && (() => {
        // # a garden-path signpost: WHERE IT'S HEADING, arrow pointing into a sunrise
        return <g>
          <Grad id="ab-sky" top="#FFB86A" bottom="#FFF0D8" />
          <circle cx={1400} cy={560} r={180} fill="#FFE08A" />
          <path d={`M0 640 Q960 580 ${W} 640 V${H} H0 Z`} fill="#8ED27A" />
          <path d="M760 1080 Q900 800 1360 660" stroke="#E8D8B0" strokeWidth={120} fill="none" />
          <g transform="translate(560 900)"><rect x={-14} y={-420} width={28} height={420} fill={C.wood2} stroke={INK} strokeWidth={4} /><g transform={`rotate(${-4 + Math.sin(f / 10) * 2})`}><path d="M-20 -400 H360 L420 -350 L360 -300 H-20 Z" fill={C.wood} stroke={INK} strokeWidth={5} /><text x={180} y={-334} textAnchor="middle" style={BB(46)} fill="#FFFFFF">WHERE IT'S HEADING</text></g></g>
          <Garden x={1600} y={780} s={0.55} f={f} n={3} />
        </g>
      })()}
      <WGrade id="ab" tint="#FFC27A" tintO={0.05} vig={0.4} />
      <Flash f={f} at={q.s115 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ aix-next (s116–s123)
const KX = {
  s116: 's116', today: 's116:today', answers: 's116:answers', ask: 's116:ask',
  s117: 's117', next: 's117:next', step: 's117:step', pushing: 's117:pushing', carries: 's117:carries', tasks: 's117:tasks', agent: 's117:agent',
  s118: 's118', instead: 's118:instead', message: 's118:message', find: 's118:find', gardening: 's118:gardening', gift: 's118:gift', compare: 's118:compare', prices: 's118:prices', order: 's118:order', let: 's118:let',
  s119: 's119', underneath: 's119:underneath', guess: 's119:guess', check: 's119:check', happened: 's119:happened', try: 's119:try', again: 's119:again',
  s120: 's120', putting: 's120:putting', robots: 's120:robots', cars: 's120:cars', phones: 's120:phones',
  s121: 's121', labs: 's121:labs', openly: 's121:openly', goal: 's121:goal', g: 's121:g', artificial: 's121:artificial', general: 's121:general', intelligence: 's121:intelligence',
  s122: 's122', openai: 's122:openai', describes: 's122:describes', outperform: 's122:outperform', work: 's122:work', paid: 's122:paid',
  s123: 's123', whether: 's123:whether', happens: 's123:happens', nobody: 's123:nobody', knows: 's123:knows', experts: 's123:experts', disagree: 's123:disagree', certain: 's123:certain', guessing: 's123:guessing',
}
const Next: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KX)
  const shot = cut(f, [[0, 'pingpong'], [q.s118 - 4, 'shop'], [q.s119 - 4, 'loop'], [q.s120 - 4, 'devices'], [q.s121 - 4, 'summit']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'pingpong' && (() => {
        // # today: question and answer cards bounce back and forth like ping-pong between you and the radio; then the radio's door
        //   opens and a little AGENT robot steps out carrying a to-do list (CARRIES OUT TASKS)
        const out = on(f, q.agent, 20)
        return <g>
          <rect width={W} height={H} fill="#EAF4FF" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#DCEAF8" strokeWidth={4} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8D8" />
          <KnobRadio x={1300} y={FL} s={0.75} f={f} rows={4} />
          {f < q.s117 + 20 && Array.from({ length: 2 }, (_, k) => { const t = Math.abs(((f - q.s116) / 40 + k / 2) % 2 - 1); return <g key={k} transform={`translate(${lerp(560, 1160, t)} ${360 - Math.sin(t * Math.PI) * 120})`}><rect x={-80} y={-40} width={160} height={80} rx={14} fill={k ? '#FFF0D8' : '#D8F0FF'} stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(40)} fill={INK}>{k ? 'ANSWER' : 'ASK'}</text></g> })}
          {out > 0 && <Agent x={lerp(1300, 900, out)} y={FL} s={0.9} f={f} walk={out < 1 ? 1 : 0} />}
          <Tag x={900} y={260} t="AN AGENT: CARRIES OUT TASKS" s={0.85} fill="#B8F0A0" o={on(f, q.carries, 8)} />
          <Tag x={760} y={140} t="TODAY: IT ANSWERS" s={0.9} fill={C.paper} o={on(f, q.today, 8) * (1 - on(f, q.next, 8))} />
          <Cast who="hero" pose={act(f, [[q.s116, 'talk', 'smiling'], [q.answers, 'idle', 'smiling'], [q.agent, 'shock', 'shocked']])} at={P(340, FL + 80, 0.84)} f={f} />
        </g>
      })()}
      {shot === 'shop' && (() => {
        // # the agent strolls a garden centre: finds a watering-can gift, compares three price tags, ticks the cheapest, a
        //   permission switch IF YOU LET IT flips green, and it walks off carrying a wrapped gift
        const prices = [['$34', 0], ['$22', 1], ['$29', 2]] as [string, number][]
        return <g>
          <Grad id="ash-sky" top="#9AD8FF" bottom="#F4FFE8" />
          <rect x={0} y={760} width={W} height={H - 760} fill="#C8B890" />
          {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${160 + k * 320} 760)`}><rect x={-130} y={-200} width={260} height={30} fill={C.wood} stroke={INK} strokeWidth={4} /><rect x={-130} y={-80} width={260} height={30} fill={C.wood} stroke={INK} strokeWidth={4} />{[0, 1, 2].map((j) => <g key={j}><rect x={-100 + j * 80} y={-170 + (k % 2) * 4} width={50} height={40} fill="#C8664A" stroke={INK} strokeWidth={3} /><circle cx={-75 + j * 80} cy={-190} r={26} fill={['#5AC86A', '#FF8AB0', '#FFD25A'][(j + k) % 3]} stroke={INK} strokeWidth={3} /></g>)}</g>)}
          {/* three watering cans with price tags */}
          {prices.map(([p, k]) => <g key={p} transform={`translate(${680 + k * 260} 640) scale(${pop(f, q.gift + k * 4)})`}><path d="M-60 0 V-90 H60 V0 Z" fill={['#5AA8FF', '#5AC86A', '#FF8A5A'][k]} stroke={INK} strokeWidth={5} /><path d="M60 -70 L120 -120" stroke={INK} strokeWidth={10} /><path d="M-60 -60 q-40 0 -40 40" stroke={INK} strokeWidth={8} fill="none" />
            <g transform="translate(0 -150)" opacity={on(f, q.prices, 6)}><rect x={-50} y={-26} width={100} height={52} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(38)} fill={INK}>{p}</text></g>
            {k === 1 && <g opacity={on(f, q.order, 6)} transform="translate(60 -180)"><circle r={30} fill={C.green} stroke={INK} strokeWidth={4} /><path d="M-12 0 l8 10 l16 -20" stroke="#FFFFFF" strokeWidth={7} fill="none" /></g>}</g>)}
          <Agent x={lerp(300, 1500, span(f, q.find, q.order + 40))} y={960} s={0.75} f={f} walk={1} carry={f > q.order} />
          <g transform="translate(1600 220)" opacity={on(f, q.order - 10, 8)}><rect x={-200} y={-50} width={400} height={100} rx={50} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text x={-40} y={16} textAnchor="middle" style={BB(36)} fill={INK}>IF YOU LET IT</text><g transform={`translate(${lerp(110, 150, on(f, q.let, 8))} 0)`}><rect x={-40} y={-26} width={100} height={52} rx={26} fill={on(f, q.let, 8) > 0.5 ? C.green : '#C8C8C8'} stroke={INK} strokeWidth={4} transform={`translate(${-lerp(110, 150, on(f, q.let, 8)) + 110} 0)`} /><circle r={22} fill="#FFFFFF" stroke={INK} strokeWidth={3} /></g></g>
          <Tag x={760} y={140} t="FIND · COMPARE · ORDER" s={0.9} fill={C.paper} o={on(f, q.find, 8)} />
        </g>
      })()}
      {shot === 'loop' && (() => {
        // # under the agent's hood: a mini loop of three steps around its chest — GUESS NEXT STEP → CHECK → TRY AGAIN
        const steps = [['GUESS NEXT STEP', q.guess], ['CHECK WHAT HAPPENED', q.check], ['TRY AGAIN', q.try]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#16283A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E3448" />
          <Agent x={960} y={FL} s={1.4} f={f} />
          <g transform="translate(960 480)">{steps.map(([t, at], k) => { const a = (k / 3) * Math.PI * 2 - Math.PI / 2; return <Tag key={t} x={Math.cos(a) * 520} y={Math.sin(a) * 300} t={t} s={0.8} fill={[C.sun, C.mint, C.coral][k]} o={on(f, at, 8)} /> })}
            <circle r={420} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray="20 14" strokeDashoffset={-f * 3} opacity={on(f, q.underneath, 8)} transform="scale(1.24 0.72)" /></g>
          <Tag x={960} y={100} t="SAME WAY UNDERNEATH" s={0.8} fill={C.paper} o={on(f, q.underneath, 8)} />
        </g>
      })()}
      {shot === 'devices' && (() => {
        // # the knob radio's glow jumps into a robot arm, a car dashboard and a phone, one after the other
        const items = [['ROBOTS', q.robots], ['CARS', q.cars], ['PHONES', q.phones]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#F0F4FA" />
          {Array.from({ length: 3 }, (_, k) => <rect key={k} x={k * 640} y={0} width={640} height={H} fill={['#FFF4E8', '#EAF4FF', '#F2FFEA'][k]} />)}
          {items.map(([t, at], k) => <g key={t} transform={`translate(${320 + k * 640} 560)`}>
            <circle r={260} fill="#7AF0C8" opacity={0.25 * on(f, at, 10)} />
            {k === 0 && <g><rect x={-120} y={160} width={240} height={60} fill="#5A6A88" stroke={INK} strokeWidth={5} /><path d={`M0 160 L${-40 + Math.sin(f / 10) * 20} 0 L${100 + Math.sin(f / 8) * 20} -120`} stroke="#E8A04A" strokeWidth={40} strokeLinecap="round" fill="none" /><path d={`M0 160 L${-40 + Math.sin(f / 10) * 20} 0 L${100 + Math.sin(f / 8) * 20} -120`} stroke={INK} strokeWidth={4} fill="none" /><circle cx={100 + Math.sin(f / 8) * 20} cy={-120} r={30} fill="#5A6A88" stroke={INK} strokeWidth={4} /></g>}
            {k === 1 && <g><path d="M-220 100 Q-200 -40 -100 -60 H100 Q200 -40 220 100 Z" fill={C.red} stroke={INK} strokeWidth={6} /><path d="M-120 -50 L-80 -120 H80 L120 -50 Z" fill="#BDE6FF" stroke={INK} strokeWidth={5} /><circle cx={-130} cy={110} r={44} fill={INK} /><circle cx={130} cy={110} r={44} fill={INK} /><circle r={16} cy={-90} fill="#7AF0C8" opacity={on(f, at, 6)} /></g>}
            {k === 2 && <g><rect x={-100} y={-190} width={200} height={380} rx={30} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-84} y={-160} width={168} height={320} rx={16} fill="#EAF4FF" /><rect x={-60} y={-100} width={120} height={40} rx={12} fill="#D8F0FF" stroke={INK} strokeWidth={3} /><rect x={-60} y={-40} width={120} height={40} rx={12} fill="#FFF0D8" stroke={INK} strokeWidth={3} opacity={on(f, at, 6)} /></g>}
            <g transform={`translate(0 330) scale(${pop(f, at)})`}><text textAnchor="middle" style={BB(70)} fill={INK}>{t}</text></g>
          </g>)}
        </g>
      })()}
      {shot === 'summit' && (() => {
        // # a mountain into the clouds; a flag at the summit reads AGI; the lab sign GOAL; a quote board for the definition;
        //   a row of experts split — half point up, half shrug — NOBODY KNOWS
        const fog = 0.5 + 0.3 * Math.sin(f / 30)
        return <g>
          <Grad id="asm-sky" top="#5A7AB8" bottom="#E8EEF8" />
          <path d="M200 1080 L960 160 L1720 1080 Z" fill="#8A9AB8" stroke={INK} strokeWidth={6} /><path d="M820 330 L960 160 L1100 330 L1030 300 L960 360 L890 300 Z" fill="#FFFFFF" />
          <g transform="translate(960 160)" opacity={on(f, q.g, 8)}><path d="M0 0 V-120" stroke={INK} strokeWidth={8} /><path d="M0 -120 H130 L110 -90 L130 -60 H0" fill={C.red} stroke={INK} strokeWidth={5} /><text x={60} y={-76} textAnchor="middle" style={BB(40)} fill="#FFFFFF">AGI</text></g>
          {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={300 + k * 300 + Math.sin(f / 40 + k) * 30} cy={340 + (k % 2) * 60} rx={220} ry={60} fill="#FFFFFF" opacity={fog} />)}
          {f < q.s123 && <g>
            <Tag x={960} y={460} t="SOME AI LABS: THE GOAL" s={0.8} fill="#FFF0D8" o={on(f, q.labs, 8)} />
            <Tag x={960} y={560} t="ARTIFICIAL GENERAL INTELLIGENCE" s={0.8} fill={C.paper} o={on(f, q.artificial, 8)} />
            <g opacity={on(f, q.describes, 8)}><rect x={460} y={660} width={1000} height={150} rx={20} fill="#0A1E2A" stroke={INK} strokeWidth={5} /><text x={960} y={720} textAnchor="middle" style={BB(40)} fill="#9AF0E0">OPENAI'S DEFINITION</text><text x={960} y={782} textAnchor="middle" style={BB(44)} fill={C.gold}>OUTPERFORM PEOPLE AT MOST PAID WORK</text></g>
          </g>}
          {f >= q.s123 && <g>
            {Array.from({ length: 8 }, (_, k) => <Cast key={k} who={['rtRetired', 'lawyer', 'plDad', 'coder', 'bbSara', 'ikLabA', 'bbDubin', 'plMum'][k]} pose={act(f, [[q.s123, 'idle', 'neutral'], [q.experts + k * 2, k % 2 ? 'shrug' : 'pointUp', k % 2 ? 'thinking' : 'smiling'], [q.disagree, k % 2 ? 'crossNoA' : 'pointUp', 'thinking', k % 2 ? 'crossNoB' : 'pointUp', 10]])} at={P(260 + k * 200, 1060, 0.56)} f={f} flip={k > 3} seed={k + 2} />)}
            <Tag x={960} y={560} t="NOBODY KNOWS" s={1.1} fill="#FFF0D8" o={on(f, q.nobody, 8)} />
            <Tag x={960} y={680} t="CERTAIN? JUST GUESSING TOO" s={0.75} fill={C.paper} o={on(f, q.certain, 8)} />
          </g>}
        </g>
      })()}
      <WGrade id="ax" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s118 - 4} /><Flash f={f} at={q.s119 - 4} /><Flash f={f} at={q.s120 - 4} /><Flash f={f} at={q.s121 - 4} /><Flash f={f} at={q.s123} />
    </g>
  )
}

// ------------------------------------------------------------ aix-open (s124–s128)
const KO = {
  s124: 's124', know: 's124:know', big: 's124:big', open: 's124:open', questions: 's124:questions',
  s125: 's125', first: 's125:first', spending: 's125:spending', pay: 's125:pay', off: 's125:off',
  s126: 's126', amazon: 's126:amazon', meaningfully: 's126:meaningfully', twentyseven: 's126:twentyseven', alphabet: 's126:alphabet', significantly: 's126:significantly', bet: 's126:bet', growing: 's126:growing',
  s127: 's127', second: 's127:second', stop: 's127:stop', making: 's127:making', built: 's127:built', wrong: 's127:wrong', slip: 's127:slip', through: 's127:through',
  s128: 's128', answer128: 's128:answer', questions128: 's128:questions', third: 's128:third', work: 's128:work', change: 's128:change', software: 's128:software', draft: 's128:draft', code: 's128:code', story: 's128:story', written: 's128:written',
}
const Open: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KO)
  const shot = cut(f, [[0, 'doors'], [q.s125 - 4, 'pay'], [q.s127 - 4, 'sieve'], [q.s128 - 4, 'office']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'doors' && (() => {
        // # three tall doors swing open one by one, each with a glowing question mark: 1 · 2 · 3
        return <g>
          <rect width={W} height={H} fill="#2A2440" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#3A3254" />
          {[0, 1, 2].map((k) => { const o = on(f, q.open + k * 6, 14); return <g key={k} transform={`translate(${420 + k * 540} ${FL})`}>
            <rect x={-170} y={-640} width={340} height={640} fill="#FFE8A0" opacity={0.85} /><text x={0} y={-260} textAnchor="middle" style={BB(240)} fill={C.gold2} opacity={o}>?</text>
            <path d={`M-170 -640 L${-170 + 340 * (1 - o)} ${-640 + 40 * o} V${-40 * o} L-170 0 Z`} fill="#8A5A3A" stroke={INK} strokeWidth={6} />
            <rect x={-190} y={-660} width={380} height={680} fill="none" stroke={INK} strokeWidth={10} />
            <text y={70} textAnchor="middle" style={BB(70)} fill="#FFFFFF">{k + 1}</text></g> })}
          <Tag x={960} y={120} t="THE BIG OPEN QUESTIONS" s={0.9} fill={C.paper} o={on(f, q.big, 8)} />
        </g>
      })()}
      {shot === 'pay' && (() => {
        // # Q1: a cash mountain growing year by year 2025 → 2026 → 2027 (MORE), a balance scale with a ? on the other pan
        const yrs = [['2025', 0.5], ['2026', 0.8], ['2027', 1.1]] as [string, number][]
        return <g>
          <Grad id="apy-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={900} width={W} height={H - 900} fill="#C8B090" />
          {yrs.map(([y, h], k) => { const at = k === 2 ? q.twentyseven : q.s125 + k * 20; return <g key={y} transform={`translate(${300 + k * 340} 900)`} opacity={on(f, at, 8)}>{Array.from({ length: Math.round(h * 20 * span(f, at, at + 24)) }, (_, j) => <rect key={j} x={-120} y={-24 - j * 24} width={240} height={22} rx={3} fill={j % 2 ? '#6ABF7A' : '#5AAF6A'} stroke={INK} strokeWidth={2} />)}<text y={60} textAnchor="middle" style={BB(46)} fill={INK}>{y}</text></g> })}
          <Tag x={980} y={260} t="AMAZON: MEANINGFULLY MORE" s={0.7} fill="#FFF0D8" o={on(f, q.meaningfully, 8)} />
          <Tag x={980} y={360} t="ALPHABET: SIGNIFICANTLY UP" s={0.7} fill="#FFF0D8" o={on(f, q.significantly, 8)} />
          <g transform={`translate(1560 600) rotate(${Math.sin(f / 14) * 6})`}><path d="M0 -200 V260" stroke={INK} strokeWidth={10} /><path d="M-200 -160 H200" stroke={INK} strokeWidth={10} /><g transform="translate(-200 -160)"><path d="M0 0 V80" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={90} rx={80} ry={16} fill={C.gold2} stroke={INK} strokeWidth={4} /><Bill x={0} y={66} s={0.7} /></g><g transform="translate(200 -160)"><path d="M0 0 V80" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={90} rx={80} ry={16} fill={C.gold2} stroke={INK} strokeWidth={4} /><text y={70} textAnchor="middle" style={BB(70)} fill={C.red}>?</text></g></g>
          <Board x={960} y={110} w={760} h={90} c={C.navy} o={on(f, q.first, 8)}><text x={0} y={32} textAnchor="middle" style={BB(56)} fill={C.gold}>1 · WILL THE SPENDING PAY OFF?</text></Board>
        </g>
      })()}
      {shot === 'sieve' && (() => {
        // # Q2: answer cards poured through a big sieve labelled CHECKS; most wrong ones stop, but one red WRONG card slips through
        return <g>
          <rect width={W} height={H} fill="#F4EEF8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8D8" />
          <g transform="translate(960 500)"><ellipse rx={420} ry={80} fill="#C8C8D0" stroke={INK} strokeWidth={8} />{Array.from({ length: 30 }, (_, k) => <circle key={k} cx={-360 + (k % 10) * 80} cy={-30 + Math.floor(k / 10) * 30} r={8} fill={INK} opacity={0.5} />)}<text y={140} textAnchor="middle" style={BB(40)} fill={INK}>CHECKS</text></g>
          {Array.from({ length: 8 }, (_, k) => { const t = ((f - q.s127) / 50 + k / 8) % 1; const good = k !== 3; return f > q.s127 && <g key={k} transform={`translate(${700 + (k % 4) * 170} ${lerp(160, good ? 450 : 1000, t)}) rotate(${(k - 4) * 8})`}><rect x={-60} y={-30} width={120} height={60} rx={8} fill={good ? '#FFFFFF' : C.red} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(28)} fill={good ? INK : '#FFFFFF'}>{good ? 'ANSWER' : 'WRONG'}</text></g> })}
          <Tag x={1560} y={800} t="ONE CAN STILL SLIP THROUGH" s={0.75} fill="#FFF0D8" o={on(f, q.slip, 8)} />
          <Board x={960} y={110} w={900} h={90} c={C.navy} o={on(f, q.second, 8)}><text x={0} y={32} textAnchor="middle" style={BB(52)} fill={C.gold}>2 · CAN THEY STOP MAKING THINGS UP?</text></Board>
        </g>
      })()}
      {shot === 'office' && (() => {
        // # Q3: an office where a laptop drafts code by itself while people look on; a big book on a lectern half-written,
        //   a quill still moving — THE STORY IS STILL BEING WRITTEN
        return <g>
          <rect width={W} height={H} fill="#F4F0E4" />
          <Window id="ao-w" x={140} y={120} w={420} h={340} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A88A" />
          <rect x={200} y={700} width={700} height={30} fill={C.wood} stroke={INK} strokeWidth={4} />
          <g transform="translate(550 620)"><rect x={-180} y={-140} width={360} height={220} rx={14} fill="#2A2E3A" stroke={INK} strokeWidth={6} />{Array.from({ length: Math.round(lerp(0, 6, span(f, q.draft, q.story))) }, (_, j) => <path key={j} d={`M${-150 + (j % 3) * 20} ${-110 + j * 30} H${60 + (j % 2) * 60}`} stroke={['#5AA8FF', '#5AC86A', '#E8A04A'][j % 3]} strokeWidth={10} />)}</g>
          <Cast who="coder" pose={act(f, [[q.s128, 'armsCrossed', 'thinking'], [q.draft, 'shock', 'shocked'], [q.story, 'scratchHead', 'thinking']])} at={P(300, FL + 80, 0.72)} f={f} seed={2} />
          <g transform="translate(1400 700)"><path d="M-40 260 L0 0 L40 260 Z" fill={C.wood2} stroke={INK} strokeWidth={5} /><g transform="rotate(-8)"><rect x={-320} y={-220} width={640} height={240} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><path d="M0 -220 V20" stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, j) => <path key={j} d={`M-290 ${-180 + j * 32} H-30`} stroke={C.grey} strokeWidth={5} />)}{Array.from({ length: Math.round(lerp(0, 4, span(f, q.story, q.written + 20))) }, (_, j) => <path key={j} d={`M30 ${-180 + j * 32} H${280 - j * 40}`} stroke={C.grey} strokeWidth={5} />)}
            <g transform={`translate(${60 + Math.sin(f / 3) * 40} ${-80 + Math.floor(span(f, q.story, q.written + 20) * 4) * 32})`}><path d="M0 0 L60 -120 Q80 -100 20 10 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g></g></g>
          <Board x={960} y={110} w={900} h={90} c={C.navy} o={on(f, q.third, 8)}><text x={0} y={32} textAnchor="middle" style={BB(56)} fill={C.gold}>3 · HOW WILL WORK CHANGE?</text></Board>
          <Tag x={1400} y={300} t="STILL BEING WRITTEN" s={0.8} fill="#FFF0D8" o={on(f, q.written, 8)} />
        </g>
      })()}
      <WGrade id="ao" tint="#FFC27A" tintO={0.05} vig={0.38} />
      <Flash f={f} at={q.s125 - 4} /><Flash f={f} at={q.s127 - 4} /><Flash f={f} at={q.s128 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ aix-end (s129–s137)
const KE = {
  s129: 's129', put: 's129:put', together: 's129:together',
  s130: 's130', remember: 's130:remember', birthday: 's130:birthday', grandma: 's130:grandma',
  s131: 's131', started: 's131:started', tokens: 's131:tokens', chunks: 's131:chunks', words: 's131:words',
  s132: 's132', model: 's132:model', billions: 's132:billions', guessed: 's132:guessed', token: 's132:token', patterns: 's132:patterns', enormous: 's132:enormous', text: 's132:text',
  s133: 's133', knobs: 's133:knobs', set: 's133:set', loop: 's133:loop', guess: 's133:guess', check: 's133:check', nudge: 's133:nudge', repeat: 's133:repeat', millions: 's133:millions', times: 's133:times',
  s134: 's134', runs: 's134:runs', chips: 's134:chips', video: 's134:video', games: 's134:games', data: 's134:data', centers: 's134:centers', three: 's134:three', pouring: 's134:pouring', half: 's134:half', day: 's134:day',
  s135: 's135', isn: "s135:isn't", mind: 's135:mind', doesn: "s135:doesn't", grandma135: 's135:grandma',
  s136: 's136', very: 's136:very', guesser: 's136:guesser', world: 's136:world', betting: 's136:betting',
  s137: 's137', next: 's137:next', know: 's137:know', answer: 's137:answer', appears: 's137:appears', word: 's137:word', exactly: 's137:exactly', happening: "s137:what's", machine: 's137:machine', best: 's137:best', guess137: 's137:guess',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'card'], [q.s132 - 4, 'radio'], [q.s134 - 4, 'chips'], [q.s135 - 4, 'mind'], [q.s137 - 4, 'final']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'card' && (() => {
        // # recap 1: grandma's birthday card on the garden table splits into token blocks that float up
        const split = on(f, q.tokens, 16)
        const toks = ['HAPPY', 'BIRTH', 'DAY', 'GRAND', 'MA']
        return <g>
          <Grad id="ae-sky" top="#86CCFF" bottom="#F4FFE8" />
          <path d={`M0 640 Q960 600 ${W} 640 V${H} H0 Z`} fill="#8ED27A" />
          <Garden x={1500} y={760} s={0.7} f={f} n={3} />
          <rect x={360} y={760} width={760} height={30} fill={C.wood} stroke={INK} strokeWidth={5} /><path d="M420 790 V1000 M1060 790 V1000" stroke={C.wood2} strokeWidth={16} />
          <g transform="translate(740 620)" opacity={1 - split}><rect x={-240} y={-130} width={480} height={260} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(56)} fill={C.red}>HAPPY BIRTHDAY</text><text y={50} textAnchor="middle" style={BB(56)} fill={C.red}>GRANDMA</text></g>
          {toks.map((t, k) => <g key={t} transform={`translate(${lerp(740, 300 + k * 230, split)} ${lerp(620, 360 + Math.sin(f / 10 + k) * 20, split)})`} opacity={split}><rect x={-100} y={-44} width={200} height={88} rx={14} fill={MINI_C[k % 8]} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(50)} fill="#FFFFFF">{t}</text></g>)}
          <Tag x={760} y={150} t="LET'S PUT IT TOGETHER" s={0.9} fill={C.paper} o={on(f, q.put, 8) * (1 - on(f, q.s131, 8))} />
          <Tag x={760} y={150} t="TOKENS" s={1} fill="#B8F0A0" o={on(f, q.tokens, 8)} />
          <Cast who="aiGran" pose={act(f, [[q.s129, 'idle', 'smiling'], [q.birthday, 'holdChest', 'smiling'], [q.tokens, 'shock', 'smiling']])} at={P(1240, 1060, 0.8)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'radio' && (() => {
        // # recap 2: the token blocks file into the radio; candidate bars flicker; the loop ring GUESS · CHECK · NUDGE · REPEAT
        //   spins around it; a counter MILLIONS × climbs
        const tiles = [['GUESS', q.guess], ['CHECK', q.check], ['NUDGE', q.nudge], ['REPEAT', q.repeat]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#16283A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E3448" />
          <KnobRadio x={960} y={FL - 20} s={1} f={f} rows={5} spin={Math.sin(f / 3) * 0.25} glow={on(f, q.billions, 8)} label={f >= q.billions ? 'BILLIONS OF KNOBS' : 'MODEL'} />
          {Array.from({ length: 8 }, (_, k) => { const t = ((f - q.s132) / 40 + k / 8) % 1; return <rect key={k} x={lerp(-100, 700, t)} y={520 + Math.sin(k) * 60} width={90} height={60} rx={10} fill={MINI_C[k % 8]} stroke={INK} strokeWidth={4} /> })}
          {Array.from({ length: 12 }, (_, k) => { const t = ((f - q.s132) / 60 + k / 12) % 1; return f > q.text && <rect key={k} x={lerp(1900, 1240, t)} y={300 + (k % 4) * 80} width={60} height={80} fill="#FFFDF0" stroke={INK} strokeWidth={3} opacity={0.8} /> })}
          {f >= q.s133 && <g transform="translate(960 420)">{tiles.map(([t, at], k) => { const a = (k / 4) * Math.PI * 2 + f / 40; return <Tag key={t} x={Math.cos(a) * 560} y={Math.sin(a) * 300} t={t} s={0.8} fill={[C.sun, C.mint, C.coral, C.lilac][k]} o={on(f, at, 6)} /> })}</g>}
          <Board x={960} y={110} w={500} h={90} c="#0A1E2A" o={on(f, q.millions, 8)}><text x={0} y={32} textAnchor="middle" style={BB(60)} fill={C.gold}>MILLIONS ×</text></Board>
        </g>
      })()}
      {shot === 'chips' && (() => {
        // # recap 3: a gaming card → zoom out to a data centre → three company chip-stacks pouring $1.5B a day into it
        return <g>
          <rect width={W} height={H} fill="#0E1626" />
          <Gpu x={420} y={480} s={1} f={f} glow={on(f, q.chips, 8)} />
          <Tag x={420} y={300} t="MADE FOR VIDEO GAMES" s={0.75} fill="#FFF0D8" o={on(f, q.video, 8)} />
          <g transform="translate(1260 760)" opacity={on(f, q.data, 10)}><rect x={-360} y={-360} width={720} height={360} fill="#2A3450" stroke={INK} strokeWidth={6} />{Array.from({ length: 18 }, (_, k) => <rect key={k} x={-330 + (k % 9) * 74} y={-320 + Math.floor(k / 9) * 150} width={50} height={110} fill="#7AF0C8" opacity={(k + Math.floor(f / 6)) % 3 ? 0.7 : 0.3} />)}<text y={-390} textAnchor="middle" style={BB(46)} fill="#FFFFFF">DATA CENTERS</text></g>
          {Array.from({ length: 10 }, (_, k) => { const t = ((f - q.pouring) / 40 + k / 10) % 1; return f > q.pouring && <Bill key={k} x={lerp(1000 + (k % 3) * 260, 1260, t)} y={lerp(100, 520, t)} s={0.7} r={t * 180} /> })}
          <Board x={1260} y={960} w={520} h={100} c="#0A1E2A" o={on(f, q.half, 8)}><text x={0} y={34} textAnchor="middle" style={BB(70)} fill={C.gold}>$1.5B A DAY</text></Board>
        </g>
      })()}
      {shot === 'mind' && (() => {
        // # it isn't a mind: the radio with an EMPTY thought bubble (no grandma inside); then a trophy GUESSER, the world betting
        const guesser = f >= q.s136
        return <g>
          <rect width={W} height={H} fill={guesser ? '#FFF4E0' : '#E8ECF4'} />
          <rect x={0} y={FL} width={W} height={H - FL} fill={guesser ? '#C8A87A' : '#B8C0D0'} />
          <KnobRadio x={760} y={FL} s={0.8} f={f} rows={4} glow={guesser ? 0.6 : 0} />
          {!guesser && <g><g transform="translate(1260 340)"><ellipse rx={260} ry={170} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cx={-240} cy={170} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle cx={-300} cy={230} r={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle r={60} fill={MINI_SKIN[0]} opacity={0.15 * (1 - on(f, q.doesn, 10))} /><text y={20} textAnchor="middle" style={BB(60)} fill={C.grey} opacity={on(f, q.doesn, 8)}>(EMPTY)</text></g>
            <Tag x={1260} y={680} t="NOT A MIND" s={1} fill="#FFF0D8" o={on(f, q.mind, 8)} /></g>}
          {guesser && <g>
            <g transform={`translate(1300 520) scale(${pop(f, q.guesser)})`}><path d="M-120 -160 H120 Q120 40 0 60 Q-120 40 -120 -160 Z" fill={C.gold} stroke={INK} strokeWidth={6} /><path d="M-120 -120 Q-200 -120 -180 -40 Q-160 0 -100 10 M120 -120 Q200 -120 180 -40 Q160 0 100 10" stroke={INK} strokeWidth={8} fill="none" /><rect x={-30} y={60} width={60} height={80} fill={C.gold2} stroke={INK} strokeWidth={5} /><rect x={-100} y={140} width={200} height={50} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} /><text y={-60} textAnchor="middle" style={BB(40)} fill={INK}>VERY VERY</text><text y={-14} textAnchor="middle" style={BB(40)} fill={INK}>GOOD</text><text y={176} textAnchor="middle" style={BB(30)} fill="#FFFFFF">GUESSER</text></g>
            {Array.from({ length: 16 }, (_, k) => <Mini key={k} x={100 + k * 115} y={H - 10} s={2.4} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 5 + k)) * 8 * on(f, q.world, 8)} />)}
            {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.betting) / 40 + k / 6) % 1; return f > q.betting && <Coin key={k} x={200 + k * 280} y={lerp(1000, 700, t)} s={0.6} /> })}
            <Tag x={760} y={160} t="THE WHOLE WORLD IS BETTING ON IT" s={0.8} fill={C.paper} o={on(f, q.betting, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'final' && (() => {
        // # final: your phone and grandma's tablet side by side in the garden at golden hour; the answer appears word by word;
        //   a small caption A MACHINE MAKING ITS BEST GUESS
        const words = ['HAPPY', 'BIRTHDAY', 'GRANDMA', '—', 'MAY', 'YOUR', 'TOMATOES', 'GROW', 'AS', 'SWEET', 'AS', 'YOU']
        return <g>
          <Grad id="af2-sky" top="#FFB86A" bottom="#FFF0D8" />
          <circle cx={1600} cy={400} r={160} fill="#FFE08A" />
          <path d={`M0 640 Q960 600 ${W} 640 V${H} H0 Z`} fill="#8ED27A" />
          <Garden x={1500} y={760} s={0.75} f={f} n={3} />
          <ChatBox x={760} y={420} w={1000} h={420} user="BIRTHDAY NOTE FOR GRANDMA" reply={words.slice(0, 7).join(' ')} t={span(f, q.appears - 10, q.exactly)} />
          <Tag x={760} y={760} t="A MACHINE MAKING ITS BEST GUESS" s={0.8} fill={C.paper} o={on(f, q.machine, 8)} />
          <Cast who="hero" pose={act(f, [[q.s137, 'phone', 'smiling'], [q.know, 'thumbsUp', 'smiling']])} at={P(300, 1060, 0.8)} f={f} />
          <Cast who="aiGran" pose={act(f, [[q.s137, 'read', 'smiling'], [q.best, 'holdChest', 'smiling']])} at={P(1240, 1060, 0.8)} f={f} flip seed={2} />
          {f > q.best && Array.from({ length: 5 }, (_, k) => <Sparkle key={k} x={1100 + k * 70} y={700 - (k % 2) * 60} s={0.8} o={on(f, q.best + k * 3, 6)} />)}
        </g>
      })()}
      <WGrade id="ae" tint="#FFC27A" tintO={0.06} vig={0.36} />
      <Flash f={f} at={q.s132 - 4} /><Flash f={f} at={q.s134 - 4} /><Flash f={f} at={q.s135 - 4} /><Flash f={f} at={q.s136} /><Flash f={f} at={q.s137 - 4} />
    </g>
  )
}

export const AIX_D = [
  makePiece('aix-bet', 'Alive redraw, s113–s115: a green-felt betting table where AMAZON, ALPHABET and META chip towers slide onto the GUESSING MACHINE square under the radio, WHY SPEND THAT MUCH? → A BET: IT\'LL BE WORTH EVEN MORE, a payout board BETTER ANSWERS / FASTER CODE / QUICKER RESEARCH / WORK DONE FOR YOU; a wooden garden signpost WHERE IT\'S HEADING pointing down a path into a sunrise', {
    mood: 'light', Component: Bet, beats: Object.values(KB), sfx: [['s114:betting', 'pop', 0.05]] }),
  makePiece('aix-next', 'Alive redraw, s116–s123: ASK / ANSWER cards ping-pong between you and the radio (TODAY: IT ANSWERS), then a little brass AGENT robot steps out of the radio (CARRIES OUT TASKS); in a garden centre it finds watering-can gifts, compares $34 / $22 / $29, ticks $22 and walks off with a wrapped gift as an IF YOU LET IT switch flips green; the agent with GUESS NEXT STEP → CHECK WHAT HAPPENED → TRY AGAIN circling it; the glow jumping into ROBOTS, CARS, PHONES; a fog-wrapped mountain with an AGI flag, OPENAI\'S DEFINITION: OUTPERFORM PEOPLE AT MOST PAID WORK; eight experts split pointing up vs shrugging, NOBODY KNOWS', {
    mood: 'light', Component: Next, beats: Object.values(KX), sfx: [['s117:agent', 'pop', 0.05], ['s118:order', 'tick', 0.05]] }),
  makePiece('aix-open', 'Alive redraw, s124–s128: three tall doors swing open on glowing question marks 1 · 2 · 3 (THE BIG OPEN QUESTIONS); 1 · WILL THE SPENDING PAY OFF? cash piles 2025 → 2026 → 2027 growing, AMAZON: MEANINGFULLY MORE, ALPHABET: SIGNIFICANTLY UP, a swaying scale with cash vs ?; 2 · CAN THEY STOP MAKING THINGS UP? answer cards caught by a CHECKS sieve while a red WRONG card slips through; 3 · HOW WILL WORK CHANGE? a laptop drafting code by itself beside a surprised coder and a half-written book with a moving quill, STILL BEING WRITTEN', {
    mood: 'light', Component: Open, beats: Object.values(KO), sfx: [['s124:open', 'pop', 0.05]] }),
  makePiece('aix-end', 'Alive redraw, s129–s137: grandma\'s HAPPY BIRTHDAY card on a garden table splits into floating TOKENS; the tokens file into a BILLIONS OF KNOBS radio while text sheets stream in and GUESS · CHECK · NUDGE · REPEAT orbit it, MILLIONS ×; a gaming card MADE FOR VIDEO GAMES and a glowing data centre fed by falling cash, $1.5B A DAY; the radio with an EMPTY thought bubble, NOT A MIND; a gold VERY VERY GOOD GUESSER trophy with a cheering crowd and coins, THE WHOLE WORLD IS BETTING ON IT; golden-hour garden, the chat reply appearing word by word as grandma reads and you give a thumbs up, A MACHINE MAKING ITS BEST GUESS', {
    mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s136:guesser', 'pop', 0.05], ['s137:best', 'pop', 0.05]] }),
]
