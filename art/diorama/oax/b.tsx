// ============================================================
// OAX part b — s29–s65.
// oa-capped (s29–s39): 2019 something unusual — a two-storey building: CHARITY on the top floor, a new COMPANY underneath
//   with a door for investor money; a ceiling line 100× drawn on the wall; worked example: $10M in → up to $1B back
//   (a stack hitting a glass ceiling) and everything above spills upstairs to the charity; CAPPED PROFIT sign; the same
//   year Microsoft's $1B, the lab's work moves onto Microsoft's cloud; why: Microsoft uses the tech inside its products;
//   cash + computers ↔ a front-row seat.
// oa-chat (s40–s53): money but nothing people could see → Nov 30 2022 a free chat window goes live; you type, it answers
//   in plain sentences; under the hood: step 1 guess the next word from a mountain of text; step 2 people give thumbs
//   up/down and it learns the liked answers → a text guesser becomes a helpful assistant; 1M sign-ups in 5 days, ~100M
//   a month within 2 months — a rocket race against other apps; Jan 2023 Microsoft $10B more; two months later GPT-4;
//   everyone talking about it (newspapers, TV, cafés).
// oa-fired (s54–s65): it almost fell apart — Nov 17 2023 a video-call board meeting fires the boss; LOST CONFIDENCE;
//   the chairman removed and quits the same day; a co-founder regrets it days later; the board answers to the charity,
//   not the investors (a ladder chart); Microsoft offers to hire him; 738 of 770 staff sign a letter — the office
//   empties; five days later he's back, most of the old board gone; the charity board used its power and it was undone.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag, Tiles } from '../msx/a'
import { Bubble, ChatWin, Rack } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// ------------------------------------------------------------ oa-capped (s29–s39)
const KC = {
  s29: 's29', nineteen: 's29:nineteen', openai: 's29:openai', unusual: 's29:unusual',
  s30: 's30', kept: 's30:kept', charity: 's30:charity', top: 's30:top', set: 's30:set', company: 's30:company', underneath: 's30:underneath', take: 's30:take', money: 's30:money',
  s31: 's31', put: 's31:put', limit: 's31:limit', much: 's31:much', earn: 's31:earn', first: 's31:first', hundred: 's31:hundred', times: 's31:times',
  s32: 's32', works: 's32:works',
  s33: 's33', say: 's33:say', investor: 's33:investor', ten: 's33:ten', million: 's33:million',
  s34: 's34', well: 's34:well', back: 's34:back', billion: 's34:billion', hundred34: 's34:hundred', money34: 's34:money',
  s35: 's35', above: 's35:above', line: 's35:line', meant: 's35:meant', charity35: 's35:charity',
  s36: 's36', called: 's36:called', capped: 's36:capped', profit: 's36:profit',
  s37: 's37', same: 's37:same', microsoft: 's37:microsoft', invested: 's37:invested', billion37: 's37:billion', moved: 's37:moved', cloud: 's37:cloud', computers: 's37:computers',
  s38: 's38', why: 's38:why', agree: 's38:agree', return: 's38:return', technology: 's38:technology', inside: 's38:inside', products: 's38:products',
  s39: 's39', cash: 's39:cash', computers39: 's39:computers', microsoft39: 's39:microsoft', frontrow: 's39:frontrow', seat: 's39:seat',
}
const Capped: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'house'], [q.s32 - 4, 'jar'], [q.s36 - 4, 'sign'], [q.s37 - 4, 'cloud'], [q.s39 - 4, 'seat']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'house' && (() => {
        // # a cutaway two-storey building: upstairs CHARITY office (heart sign); the ground floor gets built in under it — a
        //   COMPANY with a revolving door where investors bring bags of money; a red ceiling line 100× painted on the wall
        const build = on(f, q.set, 30)
        return <g>
          <Grad id="obc-sky" top="#9AC8F0" bottom="#F0F6FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B898" />
          <Calendar x={220} y={200} top="YEAR" big="2019" c={C.red} s={0.8} />
          <g transform="translate(960 960)">
            <rect x={-420} y={-760} width={840} height={360} fill="#FFE8EE" stroke={INK} strokeWidth={8} /><path d="M-40 -640 Q-40 -680 0 -650 Q40 -680 40 -640 Q40 -600 0 -570 Q-40 -600 -40 -640 Z" fill="#F26A7A" stroke={INK} strokeWidth={4} /><text y={-480} textAnchor="middle" style={BB(56)} fill={INK}>CHARITY · ON TOP</text>
            <g transform={`translate(0 ${(1 - build) * 400})`} opacity={build}><rect x={-420} y={-400} width={840} height={400} fill="#DDE8F4" stroke={INK} strokeWidth={8} /><text y={-300} textAnchor="middle" style={BB(56)} fill={INK}>COMPANY UNDERNEATH</text><rect x={-90} y={-200} width={180} height={200} fill="#BDE6FF" stroke={INK} strokeWidth={6} /><path d="M0 -200 V0" stroke={INK} strokeWidth={5} transform={`rotate(${f * 4} 0 -100) `} /></g>
            <path d="M-460 -360 H460" stroke={C.red} strokeWidth={10} strokeDasharray="26 14" opacity={on(f, q.limit, 10)} /><text x={480} y={-350} style={BB(46)} fill={C.red} opacity={on(f, q.limit, 10)}>LIMIT</text>
          </g>
          {f > q.take && Array.from({ length: 3 }, (_, k) => <Cast key={k} who={['lawyer', 'bbHost', 'plDad'][k]} pose={act(f, [[q.take, 'walkA', 'smiling', 'walkB', 10], [q.limit, 'carry', 'smiling']])} at={P(lerp(1900 + k * 180, 1440 + k * 150, span(f, q.take, q.money + 30)), FL + 80, 0.62)} f={f} flip seed={k + 3} />)}
          <Tag x={960} y={110} t="SOMETHING UNUSUAL" s={0.9} fill={C.paper} o={on(f, q.unusual, 8) * (1 - on(f, q.s31, 8))} />
          <Tag x={960} y={110} t="FIRST INVESTORS: CAPPED AT 100× WHAT THEY PUT IN" s={0.7} fill="#FFF0D8" o={on(f, q.hundred, 8)} />
        </g>
      })()}
      {shot === 'jar' && (() => {
        // # worked example: a $10M stack walks in; it grows up a tall glass tube to the red line at $1B (100×); more money keeps
        //   coming and spills over the line, flowing up a pipe to the heart CHARITY box
        const g = f < q.s34 ? 0.02 : Math.min(1, span(f, q.well, q.billion + 10))
        const over = on(f, q.above, 30)
        return <g>
          <rect width={W} height={H} fill="#F4F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <Tag x={960} y={100} t="HERE'S HOW IT WORKS" s={0.8} fill={C.paper} o={on(f, q.s32, 8)} />
          <g transform="translate(400 900)" opacity={on(f, q.ten, 8)}>{Array.from({ length: 3 }, (_, k) => <rect key={k} x={-90} y={-24 - k * 24} width={180} height={22} rx={3} fill="#5AAF6A" stroke={INK} strokeWidth={2} />)}<text y={60} textAnchor="middle" style={BB(50)} fill={INK}>PUTS IN $10M</text></g>
          <g transform="translate(960 920)"><rect x={-140} y={-700} width={280} height={700} rx={20} fill="#FFFFFF" opacity={0.35} stroke={INK} strokeWidth={6} /><rect x={-134} y={-640 * g} width={268} height={640 * g} fill="#5AAF6A" /><path d="M-200 -640 H200" stroke={C.red} strokeWidth={10} strokeDasharray="22 12" /><text x={220} y={-630} style={BB(46)} fill={C.red}>$1B · 100×</text>
            <text y={60} textAnchor="middle" style={BB(40)} fill="#FFFFFF">INVESTOR GETS BACK</text></g>
          <path d="M960 280 Q960 200 1200 200 H1440 V300" stroke="#5AAF6A" strokeWidth={30} fill="none" opacity={over} />
          {over > 0 && Array.from({ length: 6 }, (_, k) => { const t = ((f - q.above) / 30 + k / 6) % 1; return <Coin key={k} x={t < 0.5 ? 960 + t * 2 * 480 : 1440} y={t < 0.5 ? 200 : 200 + (t - 0.5) * 2 * 200} s={0.5} /> })}
          <g transform="translate(1440 500)" opacity={on(f, q.s35, 8)}><rect x={-200} y={-160} width={400} height={320} rx={20} fill="#FFE8EE" stroke={INK} strokeWidth={6} /><path d="M-50 -40 Q-50 -90 0 -50 Q50 -90 50 -40 Q50 10 0 50 Q-50 10 -50 -40 Z" fill="#F26A7A" stroke={INK} strokeWidth={5} /><text y={120} textAnchor="middle" style={BB(46)} fill={INK}>CHARITY</text></g>
          <Tag x={1440} y={780} t="ANYTHING ABOVE THE LINE" s={0.6} fill="#FFF0D8" o={on(f, q.line, 8)} />
        </g>
      })()}
      {shot === 'sign' && (() => {
        // # a brass company plaque being screwed on: CAPPED-PROFIT COMPANY, with a little lid drawn on a jar icon
        return <g>
          <rect width={W} height={H} fill="#E8EEF4" />
          <rect x={0} y={0} width={W} height={H} fill="#D8DEE8" />
          {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M0 ${k * 140} H${W}`} stroke="#C8CED8" strokeWidth={6} />)}
          <g transform={`translate(960 520) scale(${pop(f, q.capped)})`}><rect x={-560} y={-180} width={1120} height={360} rx={30} fill={C.gold} stroke={INK} strokeWidth={10} />{[[-520, -140], [520, -140], [-520, 140], [520, 140]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={16} fill="#C8A040" stroke={INK} strokeWidth={4} />)}<text y={-30} textAnchor="middle" style={BB(110)} fill={INK}>CAPPED-PROFIT</text><text y={100} textAnchor="middle" style={BB(80)} fill={INK}>COMPANY</text></g>
          <Cast who="ubFriendA" pose={act(f, [[q.s36, 'present', 'smiling'], [q.profit, 'thumbsUp', 'smiling']])} at={P(1700, 1060, 0.7)} f={f} flip seed={4} />
        </g>
      })()}
      {shot === 'cloud' && (() => {
        // # Microsoft's $1B cheque; the lab's boxes ride a cable car up into a blue cloud full of computers; then inside
        //   Microsoft products (window tiles) a little chat bubble glows — IN RETURN: USE THE TECH IN ITS OWN PRODUCTS
        const why = f >= q.s38
        return <g>
          <Grad id="obl-sky" top="#5AA8F0" bottom="#DDF0FF" />
          {!why && <g>
            <g transform={`translate(${lerp(-300, 460, on(f, q.invested, 24))} 760) rotate(-4)`}><rect x={-300} y={-130} width={600} height={260} rx={10} fill="#E8F4E0" stroke={INK} strokeWidth={6} /><Tiles x={-220} y={-60} s={0.4} /><text y={60} textAnchor="middle" style={BB(120)} fill="#2A6A3A">$1B</text></g>
            <g transform="translate(1360 320)">{[[-200, 0, 160], [0, -60, 200], [200, 0, 160], [-80, 80, 150], [120, 80, 150]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={6} />)}{[[-200, 0, 150], [0, -60, 190], [200, 0, 150], [-80, 80, 140], [120, 80, 140]].map(([x, y, r], k) => <circle key={`i${k}`} cx={x} cy={y} r={r} fill="#FFFFFF" />)}{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-200 + k * 70} y={-20} width={50} height={90} fill="#1E2A3E" stroke={INK} strokeWidth={3} />)}<text y={-120} textAnchor="middle" style={BB(46)} fill="#2A6AC8">MICROSOFT CLOUD</text></g>
            <path d="M300 1000 L1300 420" stroke={INK} strokeWidth={6} />
            <g transform={`translate(${lerp(400, 1200, span(f, q.moved, q.computers + 20))} ${lerp(940, 480, span(f, q.moved, q.computers + 20))})`}><rect x={-80} y={-60} width={160} height={110} rx={10} fill="#C8A070" stroke={INK} strokeWidth={5} /><Bubble x={0} y={-6} s={0.3} f={f} /><path d="M0 -60 V-90" stroke={INK} strokeWidth={5} /></g>
            <Calendar x={220} y={220} top="SAME YEAR" big="2019" c={C.blue} s={0.8} />
          </g>}
          {why && <g>
            <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C4D0" />
            {['WORD', 'EXCEL', 'SEARCH', 'CLOUD'].map((t, k) => <g key={t} transform={`translate(${330 + k * 420} 520)`}><rect x={-170} y={-200} width={340} height={400} rx={18} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-170} y={-200} width={340} height={70} rx={18} fill="#2A6AC8" stroke={INK} strokeWidth={6} /><text y={-152} textAnchor="middle" style={BB(40)} fill="#FFFFFF">{t}</text><Bubble x={0} y={60} s={0.6} f={f} o={on(f, q.inside + k * 6, 8)} /></g>)}
            <Tag x={960} y={120} t="IN RETURN: OPENAI'S TECH INSIDE ITS OWN PRODUCTS" s={0.7} fill={C.paper} o={on(f, q.return, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'seat' && (() => {
        // # a deal table: lab side receives CASH + COMPUTERS; Microsoft side gets a plush front-row theatre seat facing the
        //   stage where the lab's AI will perform
        return <g>
          <rect width={W} height={H} fill="#2A1E30" />
          <path d="M260 600 Q960 520 1660 600 V780 H260 Z" fill="#8A2A3A" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${260 + k * 280} 300 V600`} stroke="#5A1A2A" strokeWidth={20} />)}
          <rect x={260} y={280} width={1400} height={40} fill="#C8A040" stroke={INK} strokeWidth={4} />
          <g transform={`translate(960 460) scale(${pop(f, q.s39)})`}><Bubble x={0} y={0} s={1} f={f} /></g>
          <g transform="translate(960 960)">{Array.from({ length: 7 }, (_, k) => <g key={k} transform={`translate(${-600 + k * 200} 0)`}><rect x={-70} y={-150} width={140} height={150} rx={20} fill={k === 3 ? '#C8443A' : '#5A2A3A'} stroke={INK} strokeWidth={5} />{k === 3 && <g transform="translate(0 -60)" opacity={on(f, q.seat, 8)}><Tiles x={0} y={0} s={0.5} /></g>}</g>)}</g>
          <g transform="translate(360 300)" opacity={on(f, q.cash, 8)}><rect x={-180} y={-70} width={360} height={140} rx={14} fill="#E8F4E0" stroke={INK} strokeWidth={5} /><text y={-10} textAnchor="middle" style={BB(40)} fill={INK}>OPENAI GOT</text><text y={46} textAnchor="middle" style={BB(40)} fill={C.green2}>CASH + COMPUTERS</text></g>
          <g transform="translate(1560 300)" opacity={on(f, q.microsoft39, 8)}><rect x={-180} y={-70} width={360} height={140} rx={14} fill="#DDE8F4" stroke={INK} strokeWidth={5} /><text y={-10} textAnchor="middle" style={BB(40)} fill={INK}>MICROSOFT GOT</text><text y={46} textAnchor="middle" style={BB(40)} fill="#2A6AC8">A FRONT-ROW SEAT</text></g>
        </g>
      })()}
      <WGrade id="obc" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s32 - 4} /><Flash f={f} at={q.s36 - 4} /><Flash f={f} at={q.s37 - 4} /><Flash f={f} at={q.s38} /><Flash f={f} at={q.s39 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ oa-chat (s40–s53)
const KT = {
  s40: 's40', lab: 's40:lab', money: 's40:money', didn: "s40:didn't", product: 's40:product', see: 's40:see',
  s41: 's41', changed: 's41:changed', november: 's41:november', thirtieth: 's41:thirtieth', twentytwo: 's41:twentytwo',
  s42: 's42', put: 's42:put', free: 's42:free', chat: 's42:chat', window: 's42:window', internet: 's42:internet', called: 's42:called', chatgpt: 's42:chatgpt',
  s43: 's43', typed: 's43:typed', question: 's43:question', answered: 's43:answered', plain: 's43:plain', sentences: 's43:sentences', person: 's43:person',
  s44: 's44', hood: 's44:hood', model: 's44:model', extra: 's44:extra', step: 's44:step', training: 's44:training',
  s45: 's45', first: 's45:first', learned: 's45:learned', huge: 's45:huge', text: 's45:text', guessing: 's45:guessing', word: 's45:word',
  s46: 's46', then: 's46:then', people: 's46:people', rated: 's46:rated', answers: 's46:answers', trained: 's46:trained', liked: 's46:liked', best: 's46:best',
  s47: 's47', second: 's47:second', turned: 's47:turned', guesser: 's47:guesser', felt: 's47:felt', helpful: 's47:helpful', assistant: 's47:assistant',
  s48: 's48', one: 's48:one', million: 's48:million', signed: 's48:signed', five: 's48:five', days: 's48:days',
  s49: 's49', within: 's49:within', months: 's49:months', hundred: 's49:hundred', month: 's49:month', using: 's49:using',
  s50: 's50', time: 's50:time', fastest: 's50:fastest', starts: 's50:starts', app: 's50:app', history: 's50:history',
  s51: 's51', january: 's51:january', twentythree: 's51:twentythree', microsoft: 's51:microsoft', invest: 's51:invest', ten: 's51:ten', billion: 's51:billion',
  s52: 's52', even52: 's52:even', months52: 's52:months', later: 's52:later', released: 's52:released', capable: 's52:capable',
  s53: 's53', suddenly: 's53:suddenly', everyone: 's53:everyone', talking: 's53:talking',
}
const Chat: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'shelf'], [q.s42 - 4, 'launch'], [q.s44 - 4, 'hood'], [q.s46 - 4, 'rate'], [q.s48 - 4, 'race'], [q.s51 - 4, 'gpt4'], [q.s53 - 4, 'buzz']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'shelf' && (() => {
        // # a lab full of money bags but an empty shop window — NOTHING TO SEE YET; then a calendar flips to NOV 30 2022
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform="translate(620 960)">{Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${-220 + (k % 3) * 200} ${-Math.floor(k / 3) * 160})`}><path d="M-70 0 Q-90 -120 -30 -140 H30 Q90 -120 70 0 Z" fill="#C8A86A" stroke={INK} strokeWidth={5} /><text y={-50} textAnchor="middle" style={BB(50)} fill={INK}>$</text></g>)}<Tag x={0} y={-420} t="THE LAB HAD MONEY" s={0.7} fill={C.paper} o={on(f, q.money, 8)} /></g>
          <g transform="translate(1360 600)"><rect x={-340} y={-300} width={680} height={460} fill="#BDE6FF" stroke={INK} strokeWidth={10} opacity={0.6} /><rect x={-340} y={160} width={680} height={40} fill={C.wood} stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" style={BB(56)} fill={C.grey}>SHOP WINDOW</text><text y={50} textAnchor="middle" style={BB(46)} fill={C.red} opacity={on(f, q.didn, 8)}>NO PRODUCT YET</text></g>
          {f >= q.s41 && <g transform={`translate(960 540) scale(${pop(f, q.november)}) translate(-960 -540)`}><rect x={0} y={0} width={W} height={H} fill="#FFFFFF" opacity={0.6} /><Calendar x={960} y={540} top="NOV 30" big="2022" c={C.red} s={1.6} /></g>}
        </g>
      })()}
      {shot === 'launch' && (() => {
        // # a free chat window drops onto the internet (a globe of connection lines); its sign reads CHATGPT · FREE; you type a
        //   question and it answers in plain sentences like a person
        const you = f >= q.s43
        return <g>
          <Grad id="obh-sky" top="#E8F6F2" bottom="#FFFFFF" />
          {!you && <g>
            <g transform="translate(960 640)"><circle r={300} fill="#BDE6FF" stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <path key={k} d={`M0 0 L${Math.cos(a) * 300} ${Math.sin(a) * 300}`} stroke="#2A8AC8" strokeWidth={3} opacity={0.6} /> })}</g>
            <g transform={`translate(960 ${lerp(-300, 380, on(f, q.put, 24))})`}><ChatWin x={0} y={0} s={0.9} title="CHATGPT · FREE" a={on(f, q.chatgpt, 20)} /></g>
          </g>}
          {you && <g>
            <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D8D0" />
            <ChatWin x={1300} y={460} s={1.1} q="WHY IS THE SKY BLUE?" a={span(f, q.answered, q.person)} title="CHATGPT" />
            <Cast who="hero" pose={act(f, [[q.s43, 'typeSit', 'smiling'], [q.answered, 'shock', 'smiling'], [q.person, 'thumbsUp', 'smiling']])} at={P(460, FL + 70, 0.8)} f={f} />
            <Tag x={1300} y={880} t="PLAIN SENTENCES, LIKE A PERSON" s={0.7} fill="#B8F0A0" o={on(f, q.plain, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'hood' && (() => {
        // # a car-bonnet style lid lifts off the chat window; inside a GPT engine + an extra bolted-on part EXTRA TRAINING;
        //   STEP 1 — a mountain of text pours in and the engine guesses the next word over and over
        const lift = on(f, q.hood, 20)
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C0" />
          <g transform="translate(860 640)"><rect x={-400} y={-240} width={800} height={480} rx={30} fill="#3A4A62" stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={-300 + (k % 6) * 120} cy={-100 + Math.floor(k / 6) * 140} r={30} fill={(k + Math.floor(f / 4)) % 3 ? '#5AE08A' : '#FFE08A'} stroke={INK} strokeWidth={3} />)}<text y={190} textAnchor="middle" style={BB(56)} fill="#FFFFFF">GPT MODEL</text>
            <g transform={`translate(${lift * 0} ${-240 - lift * 280}) rotate(${-lift * 10})`}><rect x={-420} y={-40} width={840} height={60} rx={20} fill="#10A37F" stroke={INK} strokeWidth={6} /></g>
            <g transform="translate(460 0)" opacity={on(f, q.extra, 10)}><rect x={-60} y={-180} width={160} height={360} rx={20} fill={C.gold} stroke={INK} strokeWidth={6} /><text x={20} y={10} textAnchor="middle" style={BB(30)} fill={INK} transform="rotate(-90 20 10)">EXTRA TRAINING</text></g></g>
          {f >= q.s45 && <g>{Array.from({ length: 14 }, (_, k) => { const t = ((f - q.s45) / 40 + k / 14) % 1; return <rect key={k} x={lerp(1800, 1260, t)} y={300 + (k % 5) * 80} width={120} height={30} rx={6} fill={['#FFE8A0', '#C8E8FF', '#E8FFE0'][k % 3]} stroke={INK} strokeWidth={2} /> })}<Board x={1500} y={150} w={560} h={110} c={C.navy}><text x={0} y={36} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 1 · GUESS THE NEXT WORD</text></Board></g>}
          <Tag x={860} y={110} t="UNDER THE HOOD" s={0.9} fill={C.paper} o={on(f, q.hood, 8) * (1 - on(f, q.s45, 8))} />
        </g>
      })()}
      {shot === 'rate' && (() => {
        // # STEP 2: a row of people hold up thumbs-up / thumbs-down cards over answers A and B; liked answers grow, others
        //   fade; the text-guesser robot morphs into a friendly assistant with a bow tie
        const morph = f >= q.s47
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          {!morph && <g>
            {['A', 'B', 'C'].map((l, k) => { const good = k !== 1; const s = good ? 1 + on(f, q.liked, 20) * 0.15 : 1 - on(f, q.liked, 20) * 0.3; return <g key={l} transform={`translate(${460 + k * 500} 420) scale(${s})`} opacity={good ? 1 : 1 - on(f, q.liked, 20) * 0.6}><rect x={-200} y={-150} width={400} height={300} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-80} textAnchor="middle" style={BB(46)} fill={INK}>ANSWER {l}</text>{Array.from({ length: 3 }, (_, j) => <rect key={j} x={-160} y={-30 + j * 50} width={320 - j * 60} height={24} rx={8} fill="#EEF2F0" />)}<g transform="translate(0 210)" opacity={on(f, q.rated + k * 6, 8)}><circle r={50} fill={good ? '#B8F0A0' : '#FFD0C8'} stroke={INK} strokeWidth={5} /><text y={22} textAnchor="middle" style={BB(34)} fill={INK}>{good ? 'LIKE' : 'NOPE'}</text></g></g> })}
            {['plMum', 'coder', 'aiGran'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s46, 'holdUp', 'smiling']])} at={P(460 + k * 500, FL + 90, 0.5)} f={f} seed={k + 2} />)}
            <Board x={960} y={100} w={620} h={100} c={C.navy}><text x={0} y={34} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 2 · PEOPLE RATE ANSWERS</text></Board>
          </g>}
          {morph && <g>
            <g transform={`translate(960 560)`}><g opacity={1 - on(f, q.turned, 24)}><rect x={-160} y={-200} width={320} height={300} rx={20} fill="#9AA4B0" stroke={INK} strokeWidth={8} /><text y={-30} textAnchor="middle" style={BB(50)} fill={INK}>TEXT</text><text y={30} textAnchor="middle" style={BB(50)} fill={INK}>GUESSER</text></g>
              <g opacity={on(f, q.turned, 24)}><rect x={-170} y={-210} width={340} height={320} rx={60} fill="#E8FFF6" stroke={INK} strokeWidth={8} /><circle cx={-60} cy={-80} r={22} fill="#10A37F" /><circle cx={60} cy={-80} r={22} fill="#10A37F" /><path d="M-60 0 Q0 50 60 0" stroke={INK} strokeWidth={8} fill="none" /><path d="M-50 130 L0 110 L50 130 L50 90 L0 110 L-50 90 Z" fill={C.red} stroke={INK} strokeWidth={4} /><text y={240} textAnchor="middle" style={BB(50)} fill={INK}>HELPFUL ASSISTANT</text></g></g>
            {on(f, q.helpful, 8) > 0.5 && <Sparkle x={1200} y={360} s={1.2} o={1} />}
          </g>}
        </g>
      })()}
      {shot === 'race' && (() => {
        // # a race track of app rockets; the chat rocket shoots ahead: 1M SIGN-UPS IN 5 DAYS, ~100M A MONTH WITHIN 2 MONTHS,
        //   ONE OF THE FASTEST STARTS IN HISTORY
        const p = span(f, q.s48, q.history + 20)
        return <g>
          <Grad id="obr-sky" top="#0E1838" bottom="#3A4A8A" />
          {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={rr(k) * 1920} cy={rr(k + 4) * 600} r={2 + rr(k + 2) * 3} fill="#FFFFFF" opacity={0.6} />)}
          {[0, 1, 2, 3].map((k) => { const me = k === 1; const x = 200 + (me ? p * 1400 : p * (300 + k * 140)); return <g key={k} transform={`translate(${x} ${360 + k * 160})`}><path d="M-120 -40 H60 Q120 -40 140 0 Q120 40 60 40 H-120 Z" fill={me ? '#10A37F' : '#8A9AB0'} stroke={INK} strokeWidth={5} /><path d="M-120 -40 L-160 -70 V-40 M-120 40 L-160 70 V40" fill={me ? '#10A37F' : '#8A9AB0'} stroke={INK} strokeWidth={4} /><path d={`M-130 0 L${-200 - (me ? 120 : 40)} 0`} stroke={C.sun} strokeWidth={me ? 26 : 12} strokeLinecap="round" />{me && <Bubble x={-20} y={0} s={0.22} f={f} />}</g> })}
          <Board x={1500} y={150} w={700} h={200} c="#0A1E2A"><text x={0} y={-40} textAnchor="middle" style={BB(40)} fill="#9AF0E0">{f < q.s49 ? 'SIGN-UPS · FIRST 5 DAYS' : 'USERS A MONTH · WITHIN 2 MONTHS'}</text><text x={0} y={60} textAnchor="middle" style={BB(100)} fill={C.gold}>{f < q.s49 ? `${(Math.round(span(f, q.one, q.days) * 10) / 10).toFixed(1)}M+` : `~${Math.round(lerp(1, 100, span(f, q.months, q.using)))}M`}</text></Board>
          <Tag x={960} y={1000} t="ONE OF THE FASTEST STARTS OF ANY APP IN HISTORY" s={0.7} fill={C.paper} o={on(f, q.fastest, 8)} />
        </g>
      })()}
      {shot === 'gpt4' && (() => {
        // # Jan 2023: Microsoft's $10B stack lands with a thud; two months later a stage curtain opens on a bigger shinier
        //   brain GPT-4 — EVEN MORE CAPABLE
        const four = f >= q.s52
        return <g>
          <rect width={W} height={H} fill={four ? '#1E1A2E' : '#F4F0E4'} />
          <rect x={0} y={FL} width={W} height={H - FL} fill={four ? '#2A2440' : '#8A6A4A'} />
          {!four && <g><Calendar x={240} y={220} top="JANUARY" big="2023" c={C.red} s={0.8} /><g transform="translate(960 960)">{Array.from({ length: Math.round(22 * on(f, q.invest, 30)) }, (_, j) => <rect key={j} x={-200} y={-28 - j * 28} width={400} height={26} rx={3} fill={j % 2 ? '#6ABF7A' : '#5AAF6A'} stroke={INK} strokeWidth={2} />)}</g><Board x={1500} y={300} w={560} h={220} c="#0A1E2A" o={on(f, q.microsoft, 8)}><text x={0} y={-40} textAnchor="middle" style={BB(38)} fill="#9AF0E0">MICROSOFT AGREES · MORE</text><text x={0} y={70} textAnchor="middle" style={BB(110)} fill={C.gold}>$10B</text></Board></g>}
          {four && <g><Lamp x={960} y={0} on={1} len={260} /><g transform={`translate(960 520) scale(${lerp(0.3, 1, on(f, q.released, 24))})`}><circle r={300} fill="#F49AB8" stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(150)} fill={INK}>GPT-4</text></g>{[0, 1].map((k) => <rect key={k} x={k ? lerp(960, 1920, on(f, q.released, 24)) : lerp(0, -960, on(f, q.released, 24))} y={0} width={960} height={H} fill="#8A2A3A" />)}<Tag x={960} y={950} t="EVEN MORE CAPABLE" s={0.9} fill={C.gold} o={on(f, q.capable, 8)} /><Tag x={960} y={110} t="TWO MONTHS LATER" s={0.7} fill={C.paper} o={on(f, q.later, 8)} /></g>}
        </g>
      })()}
      {shot === 'buzz' && (() => {
        // # a busy café street: newspapers, a TV in a window, people chatting — every speech bubble shows the chat bubble motif
        return <g>
          <Grad id="obz-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={FL - 40} width={W} height={H - FL + 40} fill="#C8B8A0" />
          <g transform="translate(1500 600)"><rect x={-260} y={-200} width={520} height={320} rx={16} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-240} y={-180} width={480} height={280} fill="#FFF4E8" /><text y={-100} textAnchor="middle" style={BB(40)} fill={C.red}>BREAKING</text><Bubble x={0} y={20} s={0.7} f={f} /></g>
          <g transform="translate(360 560) rotate(-6)"><rect x={-200} y={-150} width={400} height={300} fill="#F4F4EC" stroke={INK} strokeWidth={5} /><text y={-90} textAnchor="middle" style={BB(40)} fill={INK}>THE DAILY</text><Bubble x={0} y={30} s={0.6} f={f} /></g>
          {Array.from({ length: 6 }, (_, k) => <g key={k}><Cast who={['bbSara', 'ikWorker', 'plDad', 'arTeen', 'lawyer', 'plMum'][k]} pose={act(f, [[q.s53, 'talk', 'smiling']])} at={P(220 + k * 300, 1040, 0.55)} f={f} flip={k % 2 === 1} seed={k + 2} /><Bubble x={220 + k * 300 + (k % 2 ? -60 : 60)} y={640 + Math.sin(f / 6 + k) * 10} s={0.35} f={f + k * 5} o={on(f, q.everyone + k * 4, 6)} /></g>)}
          <Tag x={960} y={110} t="SUDDENLY EVERYONE WAS TALKING ABOUT OPENAI" s={0.75} fill={C.paper} o={on(f, q.suddenly, 8)} />
        </g>
      })()}
      <WGrade id="obt" tint="#9AF0D0" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s41} /><Flash f={f} at={q.s42 - 4} /><Flash f={f} at={q.s43} /><Flash f={f} at={q.s44 - 4} /><Flash f={f} at={q.s46 - 4} /><Flash f={f} at={q.s47} /><Flash f={f} at={q.s48 - 4} /><Flash f={f} at={q.s51 - 4} /><Flash f={f} at={q.s52} /><Flash f={f} at={q.s53 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ oa-fired (s54–s65)
const KF = {
  s54: 's54', then: 's54:then', almost: 's54:almost', fell: 's54:fell', apart: 's54:apart',
  s55: 's55', november: 's55:november', seventeenth: 's55:seventeenth', board: "s55:openai's", fired: 's55:fired', boss: 's55:boss', sam: 's55:sam', altman: 's55:altman',
  s56: 's56', said: 's56:said', lost: 's56:lost', confidence: 's56:confidence', few: 's56:few', details: 's56:details',
  s57: 's57', chairman: 's57:chairman', greg: 's57:greg', removed: 's57:removed', quit: 's57:quit', day: 's57:day',
  s58: 's58', members: 's58:members', voted: 's58:voted', remove: 's58:remove', cofounder: 's58:cofounder', ilya: 's58:ilya', later: 's58:later', deeply: 's58:deeply', regretted: 's58:regretted',
  s59: 's59', remember: 's59:remember', worked: 's59:worked', charity: 's59:charity', not: 's59:not', investors: 's59:investors',
  s60: 's60', including: 's60:including', microsoft: 's60:microsoft', simply: 's60:simply', overrule: 's60:overrule',
  s61: 's61', hire: 's61:hire', instead: 's61:instead',
  s62: 's62', seven: 's62:seven', thirtyeight: 's62:thirtyeight', seventy: 's62:seventy', employees: 's62:employees', signed: 's62:signed', letter: 's62:letter', leave: 's62:leave',
  s63: 's63', company: 's63:company', mostly: 's63:mostly', people: 's63:people', without: 's63:without', nothing: 's63:nothing', left: 's63:left',
  s64: 's64', five: 's64:five', days: 's64:days', back: 's64:back', chief: 's64:chief', old: 's64:old', gone: 's64:gone',
  s65: 's65', used: 's65:used', power: 's65:power', within: 's65:within', move: 's65:move', undone: 's65:undone',
}
const Fired: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KF)
  const shot = cut(f, [[0, 'crack'], [q.s55 - 4, 'call'], [q.s57 - 4, 'chair'], [q.s59 - 4, 'ladder'], [q.s61 - 4, 'hire'], [q.s62 - 4, 'letter'], [q.s64 - 4, 'back']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'crack' && (() => {
        // # the shiny lab building; a jagged crack zig-zags down its front as the sky darkens
        const k = on(f, q.fell, 24)
        return <g>
          <Grad id="ofc-sky" top={k > 0.5 ? '#3A3050' : '#9AC8F0'} bottom={k > 0.5 ? '#8A6A8A' : '#F0F6FF'} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A8A90" />
          <g transform="translate(960 960)"><rect x={-360} y={-640} width={720} height={640} fill="#E8F4F0" stroke={INK} strokeWidth={8} />{Array.from({ length: 12 }, (_, j) => <rect key={j} x={-310 + (j % 4) * 160} y={-590 + Math.floor(j / 4) * 180} width={110} height={120} fill="#BDE6FF" stroke={INK} strokeWidth={4} />)}<Bubble x={0} y={-720} s={0.7} f={f} /><path d="M-20 -640 L40 -520 L-30 -400 L50 -280 L-20 -140 L30 0" stroke={INK} strokeWidth={10} fill="none" strokeDasharray="800" strokeDashoffset={800 - k * 800} /></g>
          <Tag x={960} y={110} t="AND THEN IT ALMOST FELL APART" s={0.9} fill={C.red} ink="#FFFFFF" o={on(f, q.almost, 8)} />
        </g>
      })()}
      {shot === 'call' && (() => {
        // # Nov 17 2023: a grid video call — four board squares, the boss's square in the middle; a red YOU'RE FIRED banner
        //   slides over his tile; a cold note: LOST CONFIDENCE · FEW OTHER DETAILS
        const fire = on(f, q.fired, 12)
        return <g>
          <rect width={W} height={H} fill="#1E2230" />
          <Calendar x={180} y={180} top="NOV 17" big="2023" c={C.red} s={0.75} />
          {Array.from({ length: 6 }, (_, k) => { const boss = k === 4; const x = 560 + (k % 3) * 420; const y = 300 + Math.floor(k / 3) * 360; return <g key={k} transform={`translate(${x} ${y})`}><rect x={-190} y={-150} width={380} height={300} rx={14} fill={boss ? '#2A3A4A' : '#3A4458'} stroke={boss && fire > 0.5 ? C.red : INK} strokeWidth={boss ? 10 : 5} /><circle cx={0} cy={-20} r={60} fill={MINI_SKIN[k % 5]} stroke={INK} strokeWidth={4} /><path d="M-90 120 Q0 40 90 120" fill={MINI_C[k]} stroke={INK} strokeWidth={4} /><text x={-170} y={130} style={BB(28)} fill="#FFFFFF">{boss ? 'SAM ALTMAN' : 'BOARD'}</text>{boss && <g opacity={fire}><rect x={-190} y={-40} width={380} height={80} fill={C.red} /><text y={22} textAnchor="middle" style={BB(56)} fill="#FFFFFF">FIRED</text></g>}</g> })}
          {f >= q.s56 && <g transform="translate(1620 900) rotate(3)" opacity={on(f, q.said, 8)}><rect x={-260} y={-90} width={520} height={180} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" style={BB(40)} fill={INK}>"LOST CONFIDENCE"</text><text y={44} textAnchor="middle" style={BB(32)} fill={C.grey} opacity={on(f, q.few, 6)}>FEW OTHER DETAILS</text></g>}
        </g>
      })()}
      {shot === 'chair' && (() => {
        // # the chairman (Greg Brockman) is lifted off the board table, then walks out the door with a box the same day; a
        //   board member on the side later holds a REGRET note — the co-founder deeply regretted it
        const reg = f >= q.s58
        return <g>
          <rect width={W} height={H} fill="#EAE6F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A0B8" />
          <rect x={260} y={700} width={900} height={36} fill={C.wood} stroke={INK} strokeWidth={6} />
          <g transform="translate(1600 960)"><rect x={-120} y={-360} width={240} height={360} fill="#5A5A6A" stroke={INK} strokeWidth={6} /><rect x={-100} y={-340} width={200} height={340} fill="#FFF4C8" transform={`scale(${1 - on(f, q.quit, 12) * 0.7} 1)`} /><text y={-380} textAnchor="middle" style={BB(32)} fill={INK}>EXIT</text></g>
          {!reg && <g><Cast who="bbHost" pose={act(f, [[q.s57, 'idle', 'neutral'], [q.removed, 'shrug', 'worried'], [q.quit, 'carry', 'worried']])} at={P(lerp(700, 1600, span(f, q.quit, q.day + 20)), FL + 80, 0.78)} f={f} seed={6} /><Tag x={700} y={360} t="CHAIRMAN GREG BROCKMAN · REMOVED" s={0.6} fill={C.paper} o={on(f, q.removed, 8)} /><Tag x={1500} y={420} t="QUIT THE SAME DAY" s={0.6} fill="#FFD0C8" o={on(f, q.quit, 8)} /></g>}
          {reg && <g><Cast who="coder" pose={act(f, [[q.s58, 'idle', 'neutral'], [q.regretted, 'holdChest', 'worried']])} at={P(700, FL + 80, 0.8)} f={f} seed={3} /><g transform={`translate(1000 420) rotate(-4) scale(${pop(f, q.deeply)})`}><rect x={-240} y={-100} width={480} height={200} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" style={BB(40)} fill={INK}>"I DEEPLY REGRET IT"</text><text y={46} textAnchor="middle" style={BB(28)} fill={C.grey}>A FEW DAYS LATER</text></g><Tag x={700} y={300} t="CO-FOUNDER ILYA SUTSKEVER" s={0.6} fill={C.paper} o={on(f, q.ilya, 8)} /></g>}
        </g>
      })()}
      {shot === 'ladder' && (() => {
        // # who answers to whom: a tall ladder — CHARITY at the top, BOARD under it; INVESTORS (incl. Microsoft) on the ground
        //   pull a rope that's cut — can't overrule
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform="translate(760 960)"><path d="M-120 0 V-860 M120 0 V-860" stroke={C.wood2} strokeWidth={14} />{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M-120 ${-90 - k * 90} H120`} stroke={C.wood2} strokeWidth={10} />)}
            <g transform="translate(0 -880)"><rect x={-180} y={-60} width={360} height={110} rx={16} fill="#FFE8EE" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" style={BB(46)} fill={INK}>CHARITY</text></g>
            <g transform="translate(0 -600)" opacity={on(f, q.worked, 8)}><rect x={-160} y={-50} width={320} height={100} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" style={BB(46)} fill={INK}>BOARD</text></g></g>
          <g transform="translate(1440 960)" opacity={on(f, q.investors, 8)}><Cast who="lawyer" pose={act(f, [[q.s59, 'push', 'angry'], [q.simply, 'shrug', 'worried']])} at={P(-80, 80, 0.7)} f={f} flip seed={3} /><Tiles x={140} y={-360} s={0.5} o={on(f, q.microsoft, 8)} /><text x={0} y={60} textAnchor="middle" style={BB(40)} fill={INK}>INVESTORS</text></g>
          <path d="M1360 760 Q1100 500 880 340" stroke={INK} strokeWidth={6} fill="none" strokeDasharray={f > q.overrule ? '18 18' : '0'} />
          {f > q.overrule && <g transform="translate(1100 520)"><path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke={C.red} strokeWidth={12} /></g>}
          <Tag x={960} y={110} t="THE BOARD WORKED FOR THE CHARITY, NOT THE INVESTORS" s={0.65} fill={C.paper} o={on(f, q.remember, 8)} />
          <Tag x={1440} y={300} t="COULD NOT OVERRULE IT" s={0.7} fill="#FFD0C8" o={on(f, q.overrule, 8)} />
        </g>
      })()}
      {shot === 'hire' && (() => {
        // # Microsoft's door opens with a welcome mat: WE'LL HIRE ALTMAN INSTEAD; he looks over his shoulder
        return <g>
          <rect width={W} height={H} fill="#EAF2FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          <g transform="translate(1300 960)"><rect x={-300} y={-560} width={600} height={560} fill="#C8D4E4" stroke={INK} strokeWidth={6} /><Tiles x={0} y={-460} s={0.7} /><rect x={-110} y={-320} width={220} height={320} fill="#BDE6FF" stroke={INK} strokeWidth={5} /><rect x={-160} y={0} width={320} height={30} rx={8} fill="#E8C84A" stroke={INK} strokeWidth={4} /><text y={22} textAnchor="middle" style={BB(24)} fill={INK}>WELCOME</text></g>
          <Cast who="ubFriendA" pose={act(f, [[q.s61, 'walkA', 'neutral', 'walkB', 10], [q.instead, 'lookFar', 'neutral']])} at={P(lerp(300, 760, span(f, q.s61, q.instead)), FL + 80, 0.8)} f={f} seed={4} />
          <Tag x={1300} y={240} t="MICROSOFT: WE'LL HIRE ALTMAN" s={0.75} fill="#B8F0A0" o={on(f, q.hire, 8)} />
        </g>
      })()}
      {shot === 'letter' && (() => {
        // # an open-plan office where 770 little figures sit; a letter scroll gathers signatures 738/770; then the desks start
        //   emptying — WITHOUT THEM, NOTHING LEFT
        const n = Math.round(lerp(0, 738, span(f, q.signed, q.leave + 20)))
        const empty = on(f, q.without, 40)
        return <g>
          <rect width={W} height={H} fill="#F4F0EA" />
          {Array.from({ length: 6 }, (_, r) => Array.from({ length: 16 }, (_, k) => { const idx = r * 16 + k; const gone = rr(idx) < empty * 0.96; const x = 120 + k * 112; const y = 380 + r * 110; return <g key={idx}><rect x={x - 46} y={y + 20} width={92} height={14} fill={C.wood} stroke={INK} strokeWidth={2} />{!gone && <Mini x={x} y={y + 20} s={1.4} c={MINI_C[idx % 8]} skin={MINI_SKIN[idx % 5]} hair={MINI_HAIR[idx % 5]} bob={-Math.abs(Math.sin(f / 6 + idx)) * 3} />}</g> }))}
          <g transform="translate(1540 200)"><rect x={-280} y={-150} width={560} height={300} rx={10} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-80} textAnchor="middle" style={BB(36)} fill={INK}>LETTER: WE MIGHT LEAVE TOO</text><text y={50} textAnchor="middle" style={BB(100)} fill={C.red}>{n}</text><text y={120} textAnchor="middle" style={BB(32)} fill={C.grey}>OF 770 STAFF SIGNED</text></g>
          <Tag x={560} y={200} t="A COMPANY IS MOSTLY ITS PEOPLE" s={0.75} fill={C.paper} o={on(f, q.mostly, 8)} />
        </g>
      })()}
      {shot === 'back' && (() => {
        // # 5 days later: the boss walks back in under a CHIEF EXECUTIVE sign as old board chairs roll away; a rewind arrow
        //   spins — UNDONE WITHIN 5 DAYS
        const back = on(f, q.back, 20)
        return <g>
          <Grad id="ofb-sky" top="#9AC8F0" bottom="#F0F6FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B8A8" />
          <g transform="translate(760 960)"><rect x={-360} y={-560} width={720} height={560} fill="#E8F4F0" stroke={INK} strokeWidth={8} /><rect x={-110} y={-320} width={220} height={320} fill="#BDE6FF" stroke={INK} strokeWidth={5} /><g transform={`translate(0 -460) scale(${pop(f, q.chief)})`}><rect x={-240} y={-44} width={480} height={88} rx={12} fill={C.gold} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(46)} fill={INK}>CHIEF EXECUTIVE</text></g></g>
          <Cast who="ubFriendA" pose={act(f, [[q.s64, 'walkA', 'smiling', 'walkB', 10], [q.back, 'celebrate', 'smiling']])} at={P(lerp(1800, 760, span(f, q.s64, q.back)), FL + 80, 0.8)} f={f} flip seed={4} />
          {f < q.s65 && Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${1300 + k * 150 + on(f, q.gone, 30) * 600} ${FL - 40}) rotate(${on(f, q.gone, 30) * 20})`}><rect x={-50} y={-150} width={100} height={150} rx={16} fill="#5A6A88" stroke={INK} strokeWidth={4} /><text y={-60} textAnchor="middle" style={BB(22)} fill="#FFFFFF">OLD</text></g>)}
          <Tag x={760} y={110} t="FIVE DAYS AFTER BEING FIRED" s={0.8} fill={C.paper} o={on(f, q.five, 8)} />
          {f >= q.s65 && <g transform={`translate(1460 460) rotate(${-on(f, q.undone, 30) * 360})`}><path d="M0 -160 A160 160 0 1 1 -150 60" stroke={C.red} strokeWidth={26} fill="none" /><path d="M-190 40 L-150 100 L-100 40 Z" fill={C.red} /></g>}
          {f >= q.s65 && <Tag x={1460} y={720} t="THE CHARITY BOARD'S MOVE — UNDONE" s={0.6} fill="#FFF0D8" o={on(f, q.undone, 8)} />}
        </g>
      })()}
      <WGrade id="obf" tint="#B89AFF" tintO={0.04} vig={0.4} />
      <Flash f={f} at={q.s55 - 4} /><Flash f={f} at={q.s57 - 4} /><Flash f={f} at={q.s58} /><Flash f={f} at={q.s59 - 4} /><Flash f={f} at={q.s61 - 4} /><Flash f={f} at={q.s62 - 4} /><Flash f={f} at={q.s64 - 4} /><Flash f={f} at={q.s65} />
    </g>
  )
}

export const OAX_B = [
  makePiece('oa-capped', 'Alive redraw, s29–s39: 2019, a cutaway building with CHARITY · ON TOP and a COMPANY UNDERNEATH sliding in below as investors carry money in, a red dashed LIMIT line, FIRST INVESTORS: CAPPED AT 100×; HERE\'S HOW IT WORKS — PUTS IN $10M, a glass tube filling green to the red $1B · 100× line, the overflow piping coins up to a heart CHARITY box, ANYTHING ABOVE THE LINE; a brass plaque CAPPED-PROFIT COMPANY; Microsoft\'s $1B cheque and the lab\'s boxes riding a cable up into the MICROSOFT CLOUD; WORD / EXCEL / SEARCH / CLOUD windows each lighting a chat bubble, IN RETURN: OPENAI\'S TECH INSIDE ITS OWN PRODUCTS; a velvet theatre where OPENAI GOT CASH + COMPUTERS and MICROSOFT GOT A FRONT-ROW SEAT', {
    mood: 'light', Component: Capped, beats: Object.values(KC), sfx: [['s34:billion', 'pop', 0.05], ['s36:capped', 'pop', 0.05]] }),
  makePiece('oa-chat', 'Alive redraw, s40–s53: money bags beside an empty SHOP WINDOW, NO PRODUCT YET, then a giant NOV 30 2022 calendar; a CHATGPT · FREE window drops onto a wired globe; you type WHY IS THE SKY BLUE? and gasp as it answers, PLAIN SENTENCES, LIKE A PERSON; UNDER THE HOOD a lid lifts off a blinking GPT MODEL with a gold EXTRA TRAINING block as text strips pour in, STEP 1 · GUESS THE NEXT WORD; STEP 2 · PEOPLE RATE ANSWERS with thumbs up/down cards, a grey TEXT GUESSER morphs into a smiling bow-tied HELPFUL ASSISTANT; a space race where the green chat rocket rockets ahead, SIGN-UPS · FIRST 5 DAYS 1.0M+, USERS A MONTH ~100M, FASTEST STARTS IN HISTORY; JANUARY 2023 a $10B stack piles up; stage curtains open on GPT-4, EVEN MORE CAPABLE; a café street with a BREAKING TV and newspapers, everyone chatting in bubbles', {
    mood: 'light', Component: Chat, beats: Object.values(KT), sfx: [['s42:chatgpt', 'pop', 0.05], ['s48:days', 'pop', 0.05], ['s52:released', 'pop', 0.05]] }),
  makePiece('oa-fired', 'Alive redraw, s54–s65: a crack zig-zags down the lab building as the sky darkens, AND THEN IT ALMOST FELL APART; NOV 17 2023 a video call grid where a red FIRED bar drops over SAM ALTMAN\'s tile, a note "LOST CONFIDENCE · FEW OTHER DETAILS"; CHAIRMAN GREG BROCKMAN · REMOVED carries a box out the EXIT, QUIT THE SAME DAY; CO-FOUNDER ILYA SUTSKEVER holds "I DEEPLY REGRET IT"; a ladder with CHARITY over BOARD while INVESTORS with Microsoft\'s tiles tug a cut rope, COULD NOT OVERRULE IT; Microsoft\'s WELCOME door, WE\'LL HIRE ALTMAN; an office of 770 tiny staff, a letter counter to 738 OF 770 STAFF SIGNED, desks emptying; FIVE DAYS AFTER BEING FIRED he strides back under CHIEF EXECUTIVE as OLD board chairs roll away, a red rewind arrow, THE CHARITY BOARD\'S MOVE — UNDONE', {
    mood: 'light', Component: Fired, beats: Object.values(KF), sfx: [['s55:fired', 'tick', 0.06], ['s64:back', 'pop', 0.05]] }),
]
