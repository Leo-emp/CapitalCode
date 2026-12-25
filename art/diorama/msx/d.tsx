// ============================================================
// MSX part d — s97–s124.
// ms-subs (s97–s104): Office as a boxed CD on a shop shelf, bought ONCE; now a monthly calendar plan, "365"; the
//   made-up example: $120 once vs $10 a month — two piggy banks filled side by side over 1 year (both $120) then 5 years
//   ($120 vs $600, 5×); renting computers + subscriptions → a turnstile of coins that never stops.
// ms-buys (s105–s111): a big shopping cart rolling through a city of busy places: 2014 the blocky-world game maker
//   $2.5B, 2016 the professional network $26.2B, 2018 the code-sharing site $7.5B, 2023 the game giant $68.7B (biggest
//   ever); a crowd counter of daily users; THE BIGGEST BET WAS STILL TO COME.
// ms-openai (s112–s117): 2019 a $1B cheque into a small lab; the lab's AI training needs mountains of compute → it moves
//   onto the Azure hall; Microsoft as investor AND landlord; Nov 2022 the chat launch, 1M sign-ups in 5 days; ~2 months
//   later a bigger cheque, reported $10B; Copilot badges stuck onto Word, Excel, Outlook, Teams.
// ms-stake (s118–s124): Nov 2023 the board removes the boss; Microsoft offers him a desk; within days he's back; Oct 2025
//   the lab reorganises into shares — a pie with a 27% slice, worth ~$135B; access to the tech until 2032 (a key with
//   a date tag); summer 2026 30M+ Copilot seats drawn as office chairs; a seat = one worker's paid licence.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag, Tiles, BeigePC } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
// # a piggy bank filled to `fill` (0..1) with a label
const Piggy: React.FC<{ x: number; y: number; s?: number; fill: number; col?: string; label?: string }> = ({ x, y, s = 1, fill, col = '#FF9AB0', label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={`pg-${x}`}><ellipse cx={0} cy={0} rx={200} ry={150} /></clipPath></defs>
    <ellipse cx={0} cy={0} rx={200} ry={150} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-200} y={150 - 300 * clamp01(fill)} width={400} height={300} fill={col} clipPath={`url(#pg-${x})`} />
    <ellipse cx={0} cy={0} rx={200} ry={150} fill="none" stroke={INK} strokeWidth={6} />
    <ellipse cx={210} cy={-10} rx={36} ry={44} fill={col} stroke={INK} strokeWidth={5} /><circle cx={120} cy={-60} r={10} fill={INK} />
    <path d="M-60 -150 l20 -30 l20 30 M60 -150 l20 -30 l20 30" fill={col} stroke={INK} strokeWidth={4} />
    {[-120, -40, 60, 140].map((lx) => <rect key={lx} x={lx - 18} y={130} width={36} height={50} rx={8} fill={col} stroke={INK} strokeWidth={4} />)}
    <rect x={-50} y={-160} width={100} height={14} rx={6} fill={INK} />
    {label && <text y={250} textAnchor="middle" style={BB(46)} fill={INK}>{label}</text>}
  </g>
)

// ------------------------------------------------------------ ms-subs (s97–s104)
const KS = {
  s97: 's97', office: 's97:office', changed: 's97:changed', similar: 's97:similar',
  s98: 's98', used: 's98:used', box: 's98:box', bought: 's98:bought', once: 's98:once',
  s99: 's99', businesses: 's99:businesses', pay: 's99:pay', three: 's99:three', sixtyfive: 's99:sixtyfive', month: 's99:month', year: 's99:year',
  s100: 's100', madeup: 's100:madeup', example: 's100:example', matters: 's100:matters',
  s101: 's101', program: 's101:program', costs: 's101:costs', twenty: 's101:twenty', once101: 's101:once', ten: 's101:ten', month101: 's101:month',
  s102: 's102', after: 's102:after', year102: 's102:year', both: 's102:both', ways: 's102:ways', same: 's102:same',
  s103: 's103', five: 's103:five', years: 's103:years', monthly: 's103:monthly', six: 's103:six', times: 's103:times',
  s104: 's104', renting: 's104:renting', computers: 's104:computers', subscriptions: 's104:subscriptions', turned: 's104:turned', paid: 's104:paid', again: 's104:again', not: 's104:not', once104: 's104:once',
}
const Subs: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'shelf'], [q.s100 - 4, 'pigs'], [q.s104 - 4, 'turnstile']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'shelf' && (() => {
        // # a shop shelf with an OFFICE box and a till ringing ONCE; then the box dissolves into a wall calendar where every
        //   month tears off with a coin: OFFICE 365 · EVERY MONTH OR YEAR
        const sub = f >= q.s99
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A88A" />
          {!sub && <g>
            {[360, 620].map((y) => <rect key={y} x={300} y={y} width={1000} height={24} fill={C.wood} stroke={INK} strokeWidth={4} />)}
            {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${380 + k * 160} ${k === 2 ? 600 : 600})`}><rect x={-60} y={-200} width={120} height={200} fill={k === 2 ? '#F25A3A' : ['#C8D8E8', '#E8D8C8', '#D8E8C8'][k % 3]} stroke={INK} strokeWidth={4} />{k === 2 && <text y={-90} textAnchor="middle" style={BB(28)} fill="#FFFFFF">OFFICE</text>}</g>)}
            <g transform="translate(1520 760)"><rect x={-160} y={-200} width={320} height={200} rx={14} fill="#5A6070" stroke={INK} strokeWidth={6} /><rect x={-120} y={-170} width={240} height={70} fill="#0A1408" /><text y={-118} textAnchor="middle" style={BB(46)} fill="#5AE08A" opacity={on(f, q.bought, 6)}>$$$</text></g>
            <Tag x={1520} y={360} t="BOUGHT ONCE" s={0.9} fill="#FFF0D8" o={on(f, q.once, 8)} />
            <Cast who="plDad" pose={act(f, [[q.s97, 'walkA', 'neutral', 'walkB', 10], [q.box, 'carry', 'smiling'], [q.once, 'offer', 'smiling']])} at={P(lerp(700, 1260, span(f, q.s97, q.box)), FL + 80, 0.78)} f={f} seed={5} />
          </g>}
          {sub && <g>
            <g transform="translate(760 520)"><rect x={-380} y={-320} width={760} height={640} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-380} y={-320} width={760} height={120} rx={20} fill="#F25A3A" stroke={INK} strokeWidth={6} /><text y={-240} textAnchor="middle" style={BB(60)} fill="#FFFFFF">MICROSOFT 365</text>
              {Array.from({ length: 12 }, (_, k) => { const torn = f > q.month + k * 4; return <g key={k} transform={`translate(${-270 + (k % 4) * 180} ${-130 + Math.floor(k / 4) * 140})`}><rect x={-80} y={-56} width={160} height={112} rx={8} fill={torn ? '#FFE8A0' : '#F4F4F4'} stroke={INK} strokeWidth={3} /><text y={0} textAnchor="middle" style={BB(30)} fill={INK}>{['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][k]}</text>{torn && <Coin x={0} y={30} s={0.4} />}</g> })}</g>
            <Tag x={1520} y={360} t="PAY EVERY MONTH OR YEAR" s={0.8} fill="#B8F0A0" o={on(f, q.month, 8)} />
            {Array.from({ length: 5 }, (_, k) => <Cast key={k} who={['lawyer', 'bbSara', 'coder', 'ikWorker', 'bbHost'][k]} pose={act(f, [[q.s99, 'typeSit', 'neutral'], [q.pay + k * 3, 'typeSit', 'smiling']])} at={P(1260 + (k % 3) * 210, 760 + Math.floor(k / 3) * 220, 0.46)} f={f} seed={k + 3} />)}
          </g>}
        </g>
      })()}
      {shot === 'pigs' && (() => {
        // # made-up example: piggy A ($120 once) and piggy B ($10 a month); a year counter; after 1 year both full to $120;
        //   after 5 years B is 5× — $600 vs $120
        const yrs = f < q.s102 ? 0 : f < q.s103 ? span(f, q.after, q.same) : lerp(1, 5, span(f, q.five, q.times))
        const a = f < q.once101 ? 0 : 1
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <Tag x={960} y={110} t="A MADE-UP EXAMPLE" s={0.9} fill={C.paper} o={on(f, q.madeup, 8)} />
          <Piggy x={520} y={560} s={1} fill={a * 0.2} col="#9AC8F0" label={`ONCE · $${a ? 120 : 0}`} />
          <Piggy x={1340} y={560} s={1} fill={Math.min(1, yrs) * 0.2 + Math.max(0, yrs - 1) * 0.2} col="#FF9AB0" label={`$10/MONTH · $${Math.round(Math.min(yrs, 5) * 120)}`} />
          <Tag x={520} y={260} t="$120 ONCE" s={0.8} fill="#FFF0D8" o={on(f, q.costs, 8)} />
          <Tag x={1340} y={260} t="OR $10 A MONTH" s={0.8} fill="#FFF0D8" o={on(f, q.ten, 8)} />
          <Calendar x={960} y={560} top="AFTER" big={`${Math.max(0, Math.floor(yrs + 0.001))} YR`} c={C.red} s={0.8} />
          {f >= q.s103 && <g transform={`translate(960 900) scale(${pop(f, q.times)})`}><rect x={-240} y={-60} width={480} height={120} rx={20} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(80)} fill={INK}>5× AS MUCH</text></g>}
          {f >= q.s102 && f < q.s103 && <Tag x={960} y={900} t="SAME $120 AFTER ONE YEAR" s={0.8} fill="#B8F0A0" o={on(f, q.same, 8)} />}
        </g>
      })()}
      {shot === 'turnstile' && (() => {
        // # a turnstile at the Microsoft hall: renters and subscribers walk through, each one drops a coin — again and again
        return <g>
          <rect width={W} height={H} fill="#EAF2FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          <g transform="translate(1300 960)"><rect x={-360} y={-460} width={720} height={460} fill="#C8D4E4" stroke={INK} strokeWidth={6} /><Tiles x={0} y={-320} s={1} /><text y={-160} textAnchor="middle" style={BB(46)} fill={INK}>MICROSOFT</text></g>
          <g transform="translate(860 960)"><rect x={-20} y={-200} width={40} height={200} fill="#5A6070" stroke={INK} strokeWidth={4} /><g transform={`rotate(${f * 6} 0 -140)`}>{[0, 120, 240].map((a) => <rect key={a} x={0} y={-146} width={120} height={12} fill="#9AA4B0" stroke={INK} strokeWidth={3} transform={`rotate(${a} 0 -140)`} />)}</g></g>
          {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.s104) / 90 + k / 6) % 1; return <g key={k}><Mini x={lerp(-80, 1000, t)} y={FL + 40} s={2.4} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 8} />{t > 0.78 && t < 0.95 && <Coin x={860} y={700 - (t - 0.78) * 400} s={0.5} />}</g> })}
          <Board x={760} y={260} w={760} h={170} c="#0A1E2A"><text x={0} y={-24} textAnchor="middle" style={BB(40)} fill="#9AF0E0">RENTING COMPUTERS + SUBSCRIPTIONS</text><text x={0} y={52} textAnchor="middle" style={BB(56)} fill={C.gold} opacity={on(f, q.paid, 8)}>PAID AGAIN AND AGAIN</text></Board>
          <Tag x={760} y={480} t="NOT JUST ONCE" s={0.8} fill="#FFF0D8" o={on(f, q.not, 8)} />
        </g>
      })()}
      <WGrade id="msb" tint="#FFB86A" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s99 - 4} /><Flash f={f} at={q.s100 - 4} /><Flash f={f} at={q.s103} /><Flash f={f} at={q.s104 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-buys (s105–s111)
const KB = {
  s105: 's105', also: 's105:also', bought: 's105:bought', places: 's105:places', lots: 's105:lots', people: 's105:people', spent: 's105:spent', time: 's105:time',
  s106: 's106', fourteen: 's106:fourteen', mojang: 's106:mojang', minecraft: 's106:minecraft', billion: 's106:billion',
  s107: 's107', sixteen: 's107:sixteen', twentysix: 's107:twentysix', linkedin: 's107:linkedin', working: 's107:working', lives: 's107:lives',
  s108: 's108', eighteen: 's108:eighteen', github: 's108:github', programmers: 's108:programmers', code: 's108:code', seven: 's108:seven', billion108: 's108:billion',
  s109: 's109', twentythree: 's109:twentythree', biggest: 's109:biggest', ever: 's109:ever', game: 's109:game', activision: 's109:activision', sixtyeight: 's109:sixtyeight', billion109: 's109:billion',
  s110: 's110', brought: 's110:brought', more: 's110:more', services: 's110:services', single: 's110:single', day: 's110:day',
  s111: 's111', bet: 's111:bet', still: 's111:still', come: 's111:come',
}
const Buys: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'street'], [q.s110 - 4, 'crowd']] as [number, string][])
  const FL = 960
  const shops = [['BLOCK GAME MAKER', '2014', '$2.5B', q.s106, '#5AB84A'], ['JOB NETWORK', '2016', '$26.2B', q.s107, '#2A6AB8'], ['CODE-SHARING SITE', '2018', '$7.5B', q.s108, '#3A3A44'], ['GAME GIANT', '2023', '$68.7B', q.s109, '#C8443A']] as [string, string, string, number, string][]
  return (
    <g>
      {shot === 'street' && (() => {
        // # a city street of four busy buildings (each full of tiny people); a giant shopping cart with the window tiles rolls
        //   along and each building pops a SOLD tag with year + price as it passes; the last one is huge — BIGGEST EVER
        const idx = f < q.s106 ? -1 : f < q.s107 ? 0 : f < q.s108 ? 1 : f < q.s109 ? 2 : 3
        const cx = idx < 0 ? 160 : 300 + idx * 440
        return <g>
          <Grad id="mbs-sky" top="#9AD4FF" bottom="#FFF0D8" />
          <rect x={0} y={FL - 40} width={W} height={H - FL + 40} fill="#A8A8B0" />
          {shops.map(([n, y, p, at, col], k) => { const big = k === 3 ? 1.35 : 1; return <g key={n} transform={`translate(${380 + k * 440} ${FL - 40}) scale(${big})`}>
            <rect x={-180} y={-460} width={360} height={460} fill={col} stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, j) => <g key={j}><rect x={-150 + (j % 4) * 76} y={-420 + Math.floor(j / 4) * 110} width={60} height={80} fill="#FFF4C8" stroke={INK} strokeWidth={3} /><circle cx={-120 + (j % 4) * 76} cy={-370 + Math.floor(j / 4) * 110} r={12} fill={MINI_SKIN[j % 5]} /></g>)}
            <text y={-490} textAnchor="middle" style={BB(30)} fill={INK}>{n}</text>
            <g transform={`translate(0 -560) rotate(-6) scale(${pop(f, at)})`}><rect x={-140} y={-56} width={280} height={112} rx={12} fill="#FFFFFF" stroke={C.red} strokeWidth={8} /><text y={-8} textAnchor="middle" style={BB(32)} fill={C.red}>SOLD · {y}</text><text y={38} textAnchor="middle" style={BB(44)} fill={INK}>{p}</text></g></g> })}
          <g transform={`translate(${cx} ${FL + 40})`}><path d="M-140 -140 H140 L110 0 H-110 Z" fill="#C8D4E4" stroke={INK} strokeWidth={6} /><path d="M-140 -140 L-180 -200 H-220" stroke={INK} strokeWidth={8} fill="none" /><circle cx={-80} cy={30} r={26} fill={INK} /><circle cx={80} cy={30} r={26} fill={INK} /><Tiles x={0} y={-70} s={0.7} /></g>
          <Tag x={960} y={110} t="BUYING PLACES WHERE PEOPLE ALREADY SPEND TIME" s={0.7} fill={C.paper} o={on(f, q.places, 8) * (1 - on(f, q.s109, 8))} />
          <Tag x={960} y={110} t="BIGGEST DEAL EVER" s={1} fill={C.red} ink="#FFFFFF" o={on(f, q.biggest, 8)} />
        </g>
      })()}
      {shot === 'crowd' && (() => {
        // # a giant crowd streaming into the Microsoft hall every day; a sunrise → a distant glowing spark: BIGGEST BET TO COME
        const bet = f >= q.s111
        return <g>
          <Grad id="mcr-sky" top={bet ? '#2A2A5A' : '#9AD4FF'} bottom={bet ? '#FF9A6A' : '#FFF4E0'} />
          <rect x={0} y={FL - 80} width={W} height={H - FL + 80} fill={bet ? '#3A3048' : '#C8C0B0'} />
          <g transform="translate(1400 880)"><rect x={-300} y={-420} width={600} height={420} fill="#C8D4E4" stroke={INK} strokeWidth={6} /><Tiles x={0} y={-260} s={1} /></g>
          {Array.from({ length: 40 }, (_, k) => { const t = ((f - q.s110) / 120 + k / 40) % 1; return <Mini key={k} x={lerp(-60, 1180, t)} y={FL - 40 + (k % 4) * 22} s={1.8} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 6} /> })}
          <Tag x={760} y={180} t="MORE PEOPLE USING ITS SERVICES EVERY DAY" s={0.7} fill="#B8F0A0" o={on(f, q.services, 8) * (1 - on(f, q.s111, 8))} />
          {bet && <g><g transform={`translate(960 300) scale(${pop(f, q.bet)})`}><circle r={90 + Math.sin(f / 5) * 10} fill="#FFE88A" opacity={0.6} /><circle r={50} fill="#FFFFFF" /></g><Tag x={960} y={520} t="THE BIGGEST BET WAS STILL TO COME" s={0.8} fill={C.paper} o={on(f, q.still, 8)} /></g>}
        </g>
      })()}
      <WGrade id="mby" tint="#FFB86A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s110 - 4} /><Flash f={f} at={q.s111} />
    </g>
  )
}

// ------------------------------------------------------------ ms-openai (s112–s117)
const KO = {
  s112: 's112', nineteen: 's112:nineteen', invested: 's112:invested', billion: 's112:billion', small: 's112:small', research: 's112:research', lab: 's112:lab', openai: 's112:openai',
  s113: 's113', needed: 's113:needed', huge: 's113:huge', power: 's113:power', train: 's113:train', moved: 's113:moved', azure: 's113:azure',
  s114: 's114', both: 's114:both', investor: 's114:investor', place: 's114:place', ran: 's114:ran',
  s115: 's115', november: 's115:november', released: 's115:released', chatgpt: 's115:chatgpt', million: 's115:million', signed: 's115:signed', five: 's115:five', days: 's115:days',
  s116: 's116', months: 's116:months', announced: 's116:announced', bigger: 's116:bigger', investment: 's116:investment', reported: 's116:reported', ten: 's116:ten', billion116: 's116:billion',
  s117: 's117', began: 's117:began', putting: 's117:putting', models: 's117:models', products: 's117:products', name: 's117:name', copilot: 's117:copilot',
}
const OpenAi: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KO)
  const shot = cut(f, [[0, 'cheque'], [q.s113 - 4, 'move'], [q.s115 - 4, 'launch'], [q.s116 - 4, 'big'], [q.s117 - 4, 'copilot']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'cheque' && (() => {
        // # 2019: a giant $1B cheque slides across to a tiny lab (a small house with a lab flask sign)
        return <g>
          <Grad id="moc-sky" top="#9AC8F0" bottom="#F4F8FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B8A0" />
          <g transform="translate(1400 960)"><rect x={-200} y={-300} width={400} height={300} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M-230 -300 L0 -440 L230 -300 Z" fill="#3A3A44" stroke={INK} strokeWidth={6} /><path d="M-30 -220 V-170 L-70 -90 H70 L30 -170 V-220 Z" fill="#9AF0E0" stroke={INK} strokeWidth={5} /><text y={-30} textAnchor="middle" style={BB(40)} fill={INK}>OPENAI LAB</text></g>
          <g transform={`translate(${lerp(-400, 640, on(f, q.invested, 24))} 520) rotate(-3)`}><rect x={-380} y={-160} width={760} height={320} rx={10} fill="#E8F4E0" stroke={INK} strokeWidth={6} /><text x={-340} y={-90} style={BB(36)} fill={INK}>PAY TO: A SMALL RESEARCH LAB</text><text y={40} textAnchor="middle" style={BB(150)} fill="#2A6A3A">$1B</text><Tiles x={300} y={-90} s={0.45} /></g>
          <Calendar x={260} y={200} top="YEAR" big="2019" c={C.red} s={0.8} />
        </g>
      })()}
      {shot === 'move' && (() => {
        // # the lab's AI is a hungry glowing brain needing mountains of computers; moving boxes go into the AZURE hall;
        //   the landlord + investor badges on Microsoft
        const both = f >= q.s114
        return <g>
          <rect width={W} height={H} fill="#12203A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E3448" />
          <g transform="translate(1300 960)"><rect x={-480} y={-480} width={960} height={480} fill="#2A3450" stroke={INK} strokeWidth={6} />{Array.from({ length: 24 }, (_, k) => <rect key={k} x={-440 + (k % 12) * 74} y={-440 + Math.floor(k / 12) * 210} width={56} height={180} fill="#7AF0C8" opacity={(k + Math.floor(f / 5)) % 3 ? 0.7 : 0.25} />)}<rect x={-480} y={-540} width={960} height={60} fill="#2A6AC8" stroke={INK} strokeWidth={5} /><text y={-498} textAnchor="middle" style={BB(44)} fill="#FFFFFF">AZURE</text></g>
          <g transform={`translate(${lerp(360, 1100, on(f, q.moved, 30))} ${lerp(520, 640, on(f, q.moved, 30))}) scale(${lerp(1, 0.6, on(f, q.moved, 30))})`}><circle r={160} fill="#FF9AD5" opacity={0.3} /><path d="M-110 20 Q-130 -60 -60 -80 Q0 -120 60 -80 Q130 -60 110 20 Q100 70 40 70 L20 100 L-10 70 Q-100 80 -110 20 Z" fill="#F4B8C8" stroke={INK} strokeWidth={5} /><text y={170} textAnchor="middle" style={BB(40)} fill="#FFFFFF">LAB'S AI</text></g>
          {f < q.moved && Array.from({ length: 8 }, (_, k) => <rect key={k} x={200 + k * 40} y={800 - k * 12} width={60} height={40} fill="#C8A070" stroke={INK} strokeWidth={3} opacity={on(f, q.huge + k * 2, 4)} />)}
          <Tag x={420} y={180} t="NEEDS HUGE COMPUTER POWER" s={0.7} fill={C.paper} o={on(f, q.huge, 8)} />
          {both && <g><Tag x={1100} y={160} t="INVESTOR" s={0.8} fill="#FFE8A0" o={on(f, q.investor, 8)} /><Tag x={1500} y={160} t="+ WHERE ITS AI RUNS" s={0.8} fill="#B8F0A0" o={on(f, q.place, 8)} /></g>}
        </g>
      })()}
      {shot === 'launch' && (() => {
        // # Nov 2022: a chat window rocket launch; sign-up counter to 1M in 5 days with a crowd rushing in
        const n = Math.round(lerp(0, 1000000, span(f, q.million - 30, q.days)))
        return <g>
          <rect width={W} height={H} fill="#EAF6F2" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8C0" />
          <g transform={`translate(560 ${lerp(820, 420, on(f, q.released, 30))})`}><rect x={-240} y={-180} width={480} height={300} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-240} y={-180} width={480} height={60} rx={26} fill="#2A8A6A" stroke={INK} strokeWidth={6} /><text y={-138} textAnchor="middle" style={BB(36)} fill="#FFFFFF">CHATGPT</text><rect x={-200} y={-90} width={300} height={50} rx={12} fill="#D8F0FF" /><rect x={-100} y={-20} width={300} height={50} rx={12} fill="#FFF0D8" />{on(f, q.released, 30) > 0.05 && <path d={`M-60 120 Q0 ${200 + Math.sin(f) * 20} 60 120`} fill={C.sun} stroke={INK} strokeWidth={4} />}</g>
          <Calendar x={200} y={220} top="NOVEMBER" big="2022" c={C.red} s={0.8} />
          <Board x={1360} y={300} w={640} h={220} c="#0A1E2A" o={on(f, q.million - 30, 8)}><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#9AF0E0">SIGN-UPS · FIRST 5 DAYS</text><text x={0} y={60} textAnchor="middle" style={BB(100)} fill={C.gold}>{n.toLocaleString('en-US')}{n >= 1000000 ? '+' : ''}</text></Board>
          {Array.from({ length: 24 }, (_, k) => <Mini key={k} x={1000 + (k % 12) * 74} y={FL + 20 + Math.floor(k / 12) * 40} s={2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={on(f, q.signed + k * 2, 4)} bob={-Math.abs(Math.sin(f / 4 + k)) * 8} />)}
        </g>
      })()}
      {shot === 'big' && (() => {
        // # ~2 months later a much bigger cheque: REPORTED $10B, a stack of cash towering over the earlier $1B one
        const h = on(f, q.investment, 24)
        return <g>
          <rect width={W} height={H} fill="#F4F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <g transform="translate(560 960)">{Array.from({ length: 2 }, (_, j) => <rect key={j} x={-110} y={-24 - j * 24} width={220} height={22} rx={3} fill="#5AAF6A" stroke={INK} strokeWidth={2} />)}<text y={60} textAnchor="middle" style={BB(46)} fill="#FFFFFF">2019 · $1B</text></g>
          <g transform="translate(1260 960)">{Array.from({ length: Math.round(20 * h) }, (_, j) => <rect key={j} x={-160} y={-24 - j * 24} width={320} height={22} rx={3} fill={j % 2 ? '#6ABF7A' : '#5AAF6A'} stroke={INK} strokeWidth={2} />)}<text y={60} textAnchor="middle" style={BB(46)} fill="#FFFFFF">2023 · REPORTED $10B</text></g>
          <Tag x={760} y={200} t="~2 MONTHS LATER: MUCH BIGGER" s={0.8} fill={C.paper} o={on(f, q.months, 8)} />
        </g>
      })()}
      {shot === 'copilot' && (() => {
        // # a row of app windows (WORD, EXCEL, OUTLOOK, TEAMS) each gets a COPILOT sticker slapped on
        const apps = [['WORD', '#2A6AC8'], ['EXCEL', '#2A8A4A'], ['OUTLOOK', '#2A8AD8'], ['TEAMS', '#5A5AB8']]
        return <g>
          <rect width={W} height={H} fill="#EEF0FA" />
          {apps.map(([t, col], k) => <g key={t} transform={`translate(${300 + k * 440} 540)`}><rect x={-180} y={-220} width={360} height={440} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-180} y={-220} width={360} height={80} rx={20} fill={col} stroke={INK} strokeWidth={6} /><text y={-166} textAnchor="middle" style={BB(44)} fill="#FFFFFF">{t}</text>{Array.from({ length: 5 }, (_, j) => <path key={j} d={`M-140 ${-90 + j * 50} H${140 - (j % 2) * 60}`} stroke={C.grey} strokeWidth={8} />)}
            <g transform={`translate(80 140) rotate(-10) scale(${pop(f, q.putting + k * 8)})`}><rect x={-110} y={-44} width={220} height={88} rx={44} fill="#FFE08A" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(40)} fill={INK}>COPILOT</text></g></g>)}
          <Tag x={960} y={110} t="ITS AI INSIDE MICROSOFT'S OWN PRODUCTS" s={0.75} fill={C.paper} o={on(f, q.models, 8)} />
          <Tag x={960} y={960} t="ONE NAME: COPILOT" s={0.9} fill="#B8F0A0" o={on(f, q.copilot, 8)} />
        </g>
      })()}
      <WGrade id="moa" tint="#9AD4FF" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s113 - 4} /><Flash f={f} at={q.s115 - 4} /><Flash f={f} at={q.s116 - 4} /><Flash f={f} at={q.s117 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-stake (s118–s124)
const KT = {
  s118: 's118', november: 's118:november', board: 's118:board', suddenly: 's118:suddenly', removed: 's118:removed', boss: 's118:boss', sam: 's118:sam', altman: 's118:altman', hire: 's118:hire',
  s119: 's119', within: 's119:within', back: 's119:back', bet: 's119:bet', safe: 's119:safe',
  s120: 's120', october: 's120:october', reorganized: 's120:reorganized', shares: 's120:shares', owning: 's120:owning', twentyseven: 's120:twentyseven', percent: 's120:percent',
  s121: 's121', stake: 's121:stake', worth: 's121:worth', thirtyfive: 's121:thirtyfive', billion: 's121:billion',
  s122: 's122', keeps: 's122:keeps', access: 's122:access', technology: 's122:technology', thirtytwo: 's122:thirtytwo',
  s123: 's123', summer: 's123:summer', businesses: 's123:businesses', thirty: 's123:thirty', million: 's123:million', seats: 's123:seats', copilot: 's123:copilot',
  s124: 's124', seat: 's124:seat', worker: "s124:worker's", license: 's124:license',
}
const Stake: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'drama'], [q.s120 - 4, 'pie'], [q.s122 - 4, 'key'], [q.s123 - 4, 'seats']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'drama' && (() => {
        // # Nov 2023: a boardroom door slams, the boss walks out with a box; Microsoft's door opens WE'LL HIRE YOU; days later
        //   he walks back into the lab; a safe dial clicks shut — BET SAFE
        const back = f >= q.s119
        return <g>
          <rect width={W} height={H} fill="#EAE6F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A0B8" />
          <g transform="translate(400 960)"><rect x={-200} y={-520} width={400} height={520} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-450} textAnchor="middle" style={BB(40)} fill={INK}>OPENAI BOARD</text><rect x={-90} y={-300} width={180} height={300} fill="#5A5A6A" stroke={INK} strokeWidth={5} /></g>
          <g transform="translate(1520 960)"><rect x={-220} y={-520} width={440} height={520} fill="#C8D4E4" stroke={INK} strokeWidth={6} /><Tiles x={0} y={-420} s={0.6} /><rect x={-90} y={-300} width={180} height={300} fill="#BDE6FF" stroke={INK} strokeWidth={5} /><Tag x={0} y={-620} t="WE'LL HIRE YOU" s={0.7} fill="#B8F0A0" o={on(f, q.hire, 8) * (1 - on(f, q.back, 8))} /></g>
          <Cast who="ubFriendA" pose={act(f, [[q.s118, 'carry', 'worried'], [q.hire, 'carry', 'smiling'], [q.back, 'walkA', 'smiling', 'walkB', 10], [q.safe, 'celebrate', 'smiling']])} at={P(back ? lerp(1300, 520, span(f, q.within, q.back + 20)) : lerp(520, 1300, span(f, q.removed, q.hire)), FL + 80, 0.8)} f={f} flip={back} seed={4} />
          <Tag x={960} y={240} t="BOSS REMOVED — SUDDENLY" s={0.8} fill={C.red} ink="#FFFFFF" o={on(f, q.removed, 8) * (1 - on(f, q.s119, 8))} />
          <Tag x={960} y={240} t="BACK WITHIN DAYS · BET SAFE" s={0.8} fill="#B8F0A0" o={on(f, q.back, 8)} />
          <Calendar x={960} y={500} top="NOVEMBER" big="2023" c={C.red} s={0.7} />
          <Tag x={520} y={1010} t="SAM ALTMAN" s={0.55} fill={C.paper} o={on(f, q.sam, 6) * (1 - on(f, q.s119, 8))} />
        </g>
      })()}
      {shot === 'pie' && (() => {
        // # Oct 2025: the lab becomes a company with shares → a pie chart; a 27% slice slides out to Microsoft, worth ~$135B
        const sl = on(f, q.twentyseven, 18)
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(760 560)"><circle r={300} fill="#9AC8E8" stroke={INK} strokeWidth={8} />
            <g transform={`translate(${sl * 90} ${-sl * 50})`}><path d={`M0 0 L300 0 A300 300 0 0 0 ${300 * Math.cos(-0.27 * Math.PI * 2)} ${300 * Math.sin(-0.27 * Math.PI * 2)} Z`} fill={C.gold} stroke={INK} strokeWidth={8} /><text x={170} y={-110} textAnchor="middle" style={BB(70)} fill={INK} opacity={sl}>27%</text></g>
            <text x={-60} y={120} textAnchor="middle" style={BB(44)} fill={INK}>OPENAI SHARES</text></g>
          <Calendar x={260} y={200} top="OCTOBER" big="2025" c={C.red} s={0.8} />
          <Board x={1460} y={540} w={620} h={240} c="#0A1E2A" o={on(f, q.stake, 8)}><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#9AF0E0">MICROSOFT'S STAKE · WORTH ROUGHLY</text><text x={0} y={70} textAnchor="middle" style={BB(120)} fill={C.gold}>$135B</text></Board>
          <Tag x={1460} y={240} t="REORGANIZED INTO A COMPANY WITH SHARES" s={0.6} fill={C.paper} o={on(f, q.reorganized, 8)} />
        </g>
      })()}
      {shot === 'key' && (() => {
        // # a golden key labelled ACCESS TO THE TECH on a hook, its tag reads UNTIL 2032
        return <g>
          <rect width={W} height={H} fill="#1E2A3A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A3448" />
          <g transform={`translate(960 480) rotate(${Math.sin(f / 18) * 6}) scale(${pop(f, q.access)})`}><path d="M0 -300 V-180" stroke="#9AA4B0" strokeWidth={10} /><circle cx={0} cy={-120} r={80} fill="none" stroke={C.gold} strokeWidth={36} /><rect x={-20} y={-40} width={40} height={360} fill={C.gold} stroke={INK} strokeWidth={4} /><rect x={20} y={220} width={80} height={36} fill={C.gold} /><rect x={20} y={280} width={60} height={30} fill={C.gold} />
            <g transform="translate(-200 120) rotate(-10)"><rect x={-110} y={-56} width={220} height={112} rx={12} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-10} textAnchor="middle" style={BB(30)} fill={INK}>UNTIL</text><text y={38} textAnchor="middle" style={BB(56)} fill={C.red} opacity={on(f, q.thirtytwo, 6)}>2032</text></g></g>
          <Tag x={960} y={950} t="KEEPS ACCESS TO OPENAI'S TECHNOLOGY" s={0.75} fill={C.paper} o={on(f, q.technology, 8)} />
        </g>
      })()}
      {shot === 'seats' && (() => {
        // # summer 2026: an endless office of chairs, each with a COPILOT tag; counter 30M+ SEATS; a seat = one worker's licence
        const n = Math.round(lerp(0, 30, span(f, q.thirty - 20, q.seats)))
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          {Array.from({ length: 5 }, (_, r) => Array.from({ length: 10 }, (_, k) => { const s = 0.4 + r * 0.12; const x = 960 + (k - 4.5) * 200 * s * 1.4; const y = 360 + r * 140; return <g key={`${r}${k}`} transform={`translate(${x} ${y}) scale(${s})`} opacity={on(f, q.businesses + (r * 10 + k), 4)}><rect x={-60} y={-120} width={120} height={120} rx={20} fill="#5A6A88" stroke={INK} strokeWidth={4} /><rect x={-70} y={0} width={140} height={30} rx={8} fill="#3A4A68" stroke={INK} strokeWidth={4} /><path d="M0 30 V90 M-40 100 H40" stroke={INK} strokeWidth={8} /><rect x={-50} y={-100} width={100} height={36} rx={18} fill="#FFE08A" stroke={INK} strokeWidth={3} /></g> }))}
          <Board x={960} y={130} w={640} h={170} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(40)} fill="#9AF0E0">SUMMER 2026 · COPILOT SEATS</text><text x={0} y={56} textAnchor="middle" style={BB(90)} fill={C.gold}>{n}M+</text></Board>
          {f >= q.s124 && <g transform={`translate(1500 860) scale(${pop(f, q.seat)})`}><rect x={-300} y={-80} width={600} height={160} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" style={BB(40)} fill={INK}>1 SEAT =</text><text y={40} textAnchor="middle" style={BB(40)} fill={INK} opacity={on(f, q.license, 6)}>ONE WORKER'S PAID LICENCE</text></g>}
        </g>
      })()}
      <WGrade id="mst" tint="#9AD4FF" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s119} /><Flash f={f} at={q.s120 - 4} /><Flash f={f} at={q.s122 - 4} /><Flash f={f} at={q.s123 - 4} />
    </g>
  )
}

export const MSX_D = [
  makePiece('ms-subs', 'Alive redraw, s97–s104: a shopper carries an OFFICE box from a shelf to the till, BOUGHT ONCE; a MICROSOFT 365 wall calendar where each month turns gold and drops a coin as office workers type, PAY EVERY MONTH OR YEAR; A MADE-UP EXAMPLE with two piggy banks — $120 ONCE vs OR $10 A MONTH — equal after 1 year, then after 5 years the monthly piggy is full at $600, 5× AS MUCH; a turnstile into the MICROSOFT hall where an endless line drops a coin each pass, RENTING COMPUTERS + SUBSCRIPTIONS — PAID AGAIN AND AGAIN, NOT JUST ONCE', {
    mood: 'light', Component: Subs, beats: Object.values(KS), sfx: [['s103:times', 'pop', 0.05]] }),
  makePiece('ms-buys', 'Alive redraw, s105–s111: a giant shopping cart with window tiles rolls down a street of four buildings full of people, each popping a red SOLD tag — BLOCK GAME MAKER 2014 $2.5B, JOB NETWORK 2016 $26.2B, CODE-SHARING SITE 2018 $7.5B, GAME GIANT 2023 $68.7B (BIGGEST DEAL EVER); a crowd streaming into the Microsoft hall, MORE PEOPLE USING ITS SERVICES EVERY DAY; dusk with a bright spark rising, THE BIGGEST BET WAS STILL TO COME', {
    mood: 'light', Component: Buys, beats: Object.values(KB), sfx: [['s109:biggest', 'pop', 0.06]] }),
  makePiece('ms-openai', 'Alive redraw, s112–s117: 2019 a giant $1B cheque slides to a small OPENAI LAB house with a flask sign; the lab\'s glowing AI brain, NEEDS HUGE COMPUTER POWER, moves into the blinking AZURE hall — INVESTOR + WHERE ITS AI RUNS; November 2022 a CHATGPT window launches like a rocket, SIGN-UPS · FIRST 5 DAYS 1,000,000+ as a crowd rushes in; ~2 MONTHS LATER a cash tower REPORTED $10B dwarfs the 2019 $1B stack; WORD, EXCEL, OUTLOOK and TEAMS windows each get a yellow COPILOT sticker, ONE NAME: COPILOT', {
    mood: 'light', Component: OpenAi, beats: Object.values(KO), sfx: [['s112:invested', 'pop', 0.05], ['s116:ten', 'pop', 0.05]] }),
  makePiece('ms-stake', 'Alive redraw, s118–s124: November 2023 the boss (SAM ALTMAN) walks out of the OPENAI BOARD door carrying a box, BOSS REMOVED — SUDDENLY, Microsoft\'s door says WE\'LL HIRE YOU, then he walks back, BACK WITHIN DAYS · BET SAFE; October 2025 an OPENAI SHARES pie with a gold 27% slice sliding out, MICROSOFT\'S STAKE · WORTH ROUGHLY $135B; a swinging golden key tagged UNTIL 2032, KEEPS ACCESS TO OPENAI\'S TECHNOLOGY; an endless office of chairs with COPILOT tags, SUMMER 2026 · 30M+ SEATS, 1 SEAT = ONE WORKER\'S PAID LICENCE', {
    mood: 'light', Component: Stake, beats: Object.values(KT), sfx: [['s120:twentyseven', 'pop', 0.05]] }),
]
