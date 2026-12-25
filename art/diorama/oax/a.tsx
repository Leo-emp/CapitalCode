// ============================================================
// OAX part a — OpenAI full story redraw, s1–s28.
// oa-hook (s1–s8): you at a laptop typing into a chat window (recipe → cover letter → a shy question); a curtain pulls
//   back to show a giant machine room and a till — WHO PAYS?; 900M people a week as a stadium of glowing screens; a
//   charity jar with NO OWNERS grows into a skyscraper valued $852B; a winding road map of the story's stops.
// oa-charity (s9–s19): Dec 2015 a small lab opens its doors; the founders on the steps (Sam Altman, Elon Musk); a
//   NONPROFIT sign — no owners, no shares, no profits paid out; the mission banner — AI that benefits all of humanity;
//   AGI explained as a robot outworking a row of office desks; $1B pledged on a giant cheque that turns out to be a
//   promise cloud; tax records show only $133M arrived — 13¢ of every promised dollar.
// oa-scale (s20–s28): 2018 a board chair left empty; the real problem — bigger AI needs bigger machines; 2019 GPT-2
//   writing paragraphs, 2020 GPT-3 far bigger; GPT = a text-guessing machine predicting the next word; each version a
//   taller tower of computers with a cash meter spinning; a charity tin can only spend what's dropped in.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # the recurring motif of this video: a friendly chat bubble with three typing dots (our own drawing, no logo)
export const Bubble: React.FC<{ x: number; y: number; s?: number; f?: number; o?: number; col?: string }> = ({ x, y, s = 1, f = 0, o = 1, col = '#10A37F' }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-110 -70 H110 Q140 -70 140 -40 V40 Q140 70 110 70 H-30 L-80 110 L-70 70 H-110 Q-140 70 -140 40 V-40 Q-140 -70 -110 -70 Z" fill={col} stroke={INK} strokeWidth={6} />
    {[-50, 0, 50].map((dx, k) => <circle key={k} cx={dx} cy={0} r={14} fill="#FFFFFF" transform={`translate(0 ${Math.sin(f / 5 + k) * 6})`} />)}
  </g>
)
// # a chat window with lines of text appearing; `lines` = how many rows are visible
export const ChatWin: React.FC<{ x: number; y: number; s?: number; q?: string; a?: number; title?: string }> = ({ x, y, s = 1, q, a = 0, title = 'CHAT' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-220} width={640} height={440} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-320} y={-220} width={640} height={64} rx={26} fill="#10A37F" stroke={INK} strokeWidth={6} />
    <text y={-176} textAnchor="middle" style={BB(36)} fill="#FFFFFF">{title}</text>
    {q && <g><rect x={-40} y={-130} width={340} height={64} rx={20} fill="#D8F0FF" stroke={INK} strokeWidth={3} /><text x={130} y={-88} textAnchor="middle" style={BB(30)} fill={INK}>{q}</text></g>}
    {Array.from({ length: 4 }, (_, k) => <rect key={k} x={-290} y={-40 + k * 50} width={(420 - (k % 2) * 120) * clamp01(a * 4 - k)} height={30} rx={10} fill="#EEF2F0" />)}
  </g>
)
// # a server rack tower `n` units tall with blinking lights
export const Rack: React.FC<{ x: number; y: number; n: number; f: number; s?: number }> = ({ x, y, n, f, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, k) => <g key={k}><rect x={-90} y={-62 - k * 62} width={180} height={58} rx={6} fill="#1E2A3E" stroke={INK} strokeWidth={4} />{[0, 1, 2].map((j) => <circle key={j} cx={-60 + j * 22} cy={-33 - k * 62} r={6} fill={(k + j + Math.floor(f / 6)) % 3 ? '#5AE08A' : '#2A4A3A'} />)}<rect x={10} y={-42 - k * 62} width={60} height={14} rx={4} fill="#3A4A62" /></g>)}
  </g>
)

// ------------------------------------------------------------ oa-hook (s1–s8)
const KH = {
  s1: 's1', typed: 's1:typed', chatgpt: 's1:chatgpt', recipe: 's1:recipe', cover: 's1:cover', letter: 's1:letter', question: 's1:question', shy: 's1:shy', person: 's1:person',
  s2: 's2', know: 's2:know', really: 's2:really', talking: 's2:talking', pays: 's2:pays',
  s3: 's3', early: 's3:early', nine: 's3:nine', million: 's3:million', people: 's3:people', week: 's3:week', same: 's3:same',
  s4: 's4', company: 's4:company', started: 's4:started', charity: 's4:charity', owners: 's4:owners', all: 's4:all',
  s5: 's5', investors: 's5:investors', value: 's5:value', eight: 's5:eight', fiftytwo: 's5:fiftytwo', billion: 's5:billion', dollars: 's5:dollars',
  s6: 's6', thinking: 's6:thinking', turn: 's6:turn', valuable: 's6:valuable', earth: 's6:earth',
  s7: 's7', need: "s7:don't", anything: 's7:anything', tech: 's7:tech', follow: 's7:follow',
  s8: 's8', whole: 's8:whole', story: 's8:story', step: 's8:step', started8: 's8:started', money: 's8:money', night: 's8:night', fired: 's8:fired', boss: 's8:boss', makes: 's8:makes', spends: 's8:spends', owns: 's8:owns', comes: 's8:comes', next: 's8:next',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'desk'], [q.s2 - 4, 'curtain'], [q.s3 - 4, 'stadium'], [q.s4 - 4, 'jar'], [q.s7 - 4, 'road']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'desk' && (() => {
        // # cosy evening room: you at a laptop, the chat window big beside you cycling three questions
        const qs = f < q.cover ? 'A RECIPE FOR TONIGHT?' : f < q.question ? 'FIX MY COVER LETTER' : 'A QUESTION I\'M SHY TO ASK…'
        const t0 = f < q.cover ? q.recipe : f < q.question ? q.cover : q.question
        return <g>
          <rect width={W} height={H} fill="#F6EEE0" />
          <Window id="oh-w" x={120} y={90} w={420} h={320} night={1} />
          <Lamp x={700} y={0} on={1} len={200} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          <rect x={260} y={760} width={760} height={28} fill={C.wood} stroke={INK} strokeWidth={5} />
          <g transform="translate(640 760)"><rect x={-130} y={-150} width={260} height={150} rx={10} fill="#2A2E3A" stroke={INK} strokeWidth={5} /><rect x={-118} y={-138} width={236} height={126} fill="#E8FFF6" /><Bubble x={0} y={-76} s={0.32} f={f} /></g>
          <ChatWin x={1440} y={460} s={1} q={qs} a={span(f, t0 + 10, t0 + 40)} title="CHATGPT" />
          <Cast who="hero" pose={act(f, [[0, 'typeSit', 'smiling'], [q.shy, 'scratchHead', 'worried'], [q.person, 'typeSit', 'smiling']])} at={P(440, FL + 70, 0.8)} f={f} />
          <Mini x={1100} y={900} s={2.4} c={MINI_C[3]} skin={MINI_SKIN[1]} hair={MINI_HAIR[2]} o={on(f, q.shy, 8)} bob={-Math.abs(Math.sin(f / 6)) * 4} />
        </g>
      })()}
      {shot === 'curtain' && (() => {
        // # the chat window slides aside like a curtain: behind it a dark hall of humming machines, a person at a till
        //   with a big "?" — WHO PAYS FOR IT?
        const open = on(f, q.really, 24)
        return <g>
          <rect width={W} height={H} fill="#16202E" />
          {Array.from({ length: 8 }, (_, k) => <Rack key={k} x={240 + k * 210} y={900} n={8 + (k % 3)} f={f} s={0.8} />)}
          <rect x={0} y={900} width={W} height={H - 900} fill="#0E1620" />
          <g transform={`translate(${lerp(0, -1000, open)} 0)`}><rect x={0} y={0} width={960} height={H} fill="#C8443A" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${80 + k * 160} 0 V${H}`} stroke="#9A2A24" strokeWidth={14} />)}</g>
          <g transform={`translate(${lerp(960, 1960, open)} 0)`}><rect x={0} y={0} width={960} height={H} fill="#C8443A" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${80 + k * 160} 0 V${H}`} stroke="#9A2A24" strokeWidth={14} />)}</g>
          <g transform={`translate(960 420) scale(${pop(f, q.pays)})`}><circle r={130} fill={C.gold} stroke={INK} strokeWidth={8} /><text y={46} textAnchor="middle" style={BB(150)} fill={INK}>?</text></g>
          <Tag x={960} y={640} t="WHO PAYS FOR IT?" s={1} fill={C.paper} o={on(f, q.pays, 8)} />
          <Tag x={960} y={110} t="WHO WERE YOU REALLY TALKING TO?" s={0.8} fill="#FFF0D8" o={on(f, q.talking, 8)} />
        </g>
      })()}
      {shot === 'stadium' && (() => {
        // # a stadium at night: thousands of tiny phone glows switch on row by row; counter to 900M A WEEK
        const n = Math.round(lerp(0, 900, span(f, q.nine, q.million + 20)))
        return <g>
          <Grad id="ohs-sky" top="#0E1430" bottom="#3A2A5A" />
          <path d="M0 1080 L0 520 Q960 300 1920 520 L1920 1080 Z" fill="#2A2440" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 9 }, (_, r) => Array.from({ length: 30 }, (_, k) => { const x = 40 + k * 64 + (r % 2) * 32; const y = 560 + r * 56 - Math.sin((x / 1920) * Math.PI) * (220 - r * 18); return <rect key={`${r}${k}`} x={x} y={y} width={18} height={26} rx={4} fill="#9AF0E0" opacity={on(f, q.s3 + (r * 30 + k) / 3, 6) * (0.5 + 0.5 * Math.sin(f / 7 + k + r))} /> }))}
          <Board x={960} y={180} w={760} h={220} c="#0A1E2A"><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#9AF0E0">PEOPLE USING IT · EVERY WEEK</text><text x={0} y={66} textAnchor="middle" style={BB(110)} fill={C.gold}>{n}M</text></Board>
          <Tag x={960} y={1000} t="EARLY THIS YEAR" s={0.7} fill={C.paper} o={on(f, q.early, 8)} />
        </g>
      })()}
      {shot === 'jar' && (() => {
        // # a little charity tin labelled NO OWNERS; it stretches up into a glittering skyscraper with a price tag $852B;
        //   then a thinking-cloud HOW? above you
        const grow = on(f, q.s5, 40)
        const think = f >= q.s6
        return <g>
          <Grad id="ohj-sky" top={think ? '#FFC89A' : '#9AD4FF'} bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B89A" />
          <g transform={`translate(860 ${FL})`}>
            <rect x={-120 - grow * 80} y={-200 - grow * 600} width={240 + grow * 160} height={200 + grow * 600} rx={20 - grow * 16} fill={grow > 0.5 ? '#3A6AB8' : '#E8C84A'} stroke={INK} strokeWidth={8} />
            {grow > 0.5 && Array.from({ length: 24 }, (_, k) => <rect key={k} x={-170 + (k % 4) * 86} y={-760 + Math.floor(k / 4) * 120} width={60} height={80} fill="#BDE6FF" stroke={INK} strokeWidth={3} opacity={on(f, q.s5 + k, 4)} />)}
            {grow < 0.5 && <g><rect x={-60} y={-210} width={120} height={20} rx={8} fill={INK} /><text y={-90} textAnchor="middle" style={BB(40)} fill={INK}>CHARITY</text></g>}
          </g>
          <Tag x={860} y={FL + 60} t="NO OWNERS AT ALL" s={0.7} fill={C.paper} o={on(f, q.owners, 8) * (1 - grow)} />
          {f >= q.s5 && <g transform={`translate(1420 300) rotate(6) scale(${pop(f, q.eight)})`}><rect x={-220} y={-90} width={440} height={180} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cx={-180} cy={0} r={14} fill={INK} /><text y={-20} textAnchor="middle" style={BB(32)} fill={INK}>INVESTORS VALUE IT</text><text y={60} textAnchor="middle" style={BB(80)} fill={C.green2}>$852B</text></g>}
          {think && <g><Cast who="hero" pose={act(f, [[q.s6, 'think', 'worried'], [q.turn, 'scratchHead', 'worried'], [q.earth, 'shrug', 'worried']])} at={P(1460, FL + 80, 0.78)} f={f} flip /><Tag x={1460} y={560} t="A CHARITY → TOP COMPANY ON EARTH?" s={0.6} fill="#FFF0D8" o={on(f, q.turn, 8)} /></g>}
        </g>
      })()}
      {shot === 'road' && (() => {
        // # a winding storybook road with lit stops: STARTED · MONEY · THE NIGHT IT FIRED ITS BOSS · MAKES · SPENDS · OWNS · NEXT
        const stops = [['STARTED', q.started8], ['FOUND MONEY', q.money], ['FIRED ITS BOSS', q.fired], ['MAKES MONEY', q.makes], ['SPENDS', q.spends], ['WHO OWNS IT', q.owns], ['WHAT\'S NEXT', q.next]] as [string, number][]
        return <g>
          <Grad id="ohr-sky" top="#FFD8A8" bottom="#FFF6E8" />
          <rect x={0} y={560} width={W} height={H - 560} fill="#B8D88A" />
          <path d="M80 980 C400 980 300 760 640 760 S960 920 1180 820 S1500 600 1840 640" stroke="#D8B070" strokeWidth={70} fill="none" strokeLinecap="round" />
          <path d="M80 980 C400 980 300 760 640 760 S960 920 1180 820 S1500 600 1840 640" stroke="#FFF0C0" strokeWidth={6} fill="none" strokeDasharray="24 20" />
          {stops.map(([t, at], k) => { const x = 160 + k * 270; const y = [960, 860, 770, 850, 800, 690, 640][k]; return <g key={t} transform={`translate(${x} ${y - 70})`} opacity={0.35 + 0.65 * on(f, at, 8)}><path d="M0 70 V-40" stroke={INK} strokeWidth={6} /><g transform={`scale(${0.8 + 0.2 * pop(f, at)})`}><rect x={-110} y={-110} width={220} height={70} rx={10} fill={k === 2 ? '#FFD0C8' : C.paper} stroke={INK} strokeWidth={4} /><text y={-64} textAnchor="middle" style={BB(t.length > 12 ? 24 : 30)} fill={INK}>{t}</text></g></g> })}
          <Tag x={960} y={120} t="NO TECH KNOWLEDGE NEEDED" s={0.8} fill="#B8F0A0" o={on(f, q.anything, 8) * (1 - on(f, q.s8, 8))} />
          <Tag x={960} y={120} t="THE WHOLE STORY, STEP BY STEP" s={0.8} fill={C.paper} o={on(f, q.whole, 8)} />
          <Cast who="hero" pose={act(f, [[q.s7, 'walkA', 'smiling', 'walkB', 10]])} at={P(lerp(140, 1700, span(f, q.s7, q.next + 20)), 1000, 0.5)} f={f} />
        </g>
      })()}
      <WGrade id="oah" tint="#FFB86A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s2 - 4} /><Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s4 - 4} /><Flash f={f} at={q.s5} /><Flash f={f} at={q.s6} /><Flash f={f} at={q.s7 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ oa-charity (s9–s19)
const KC = {
  s9: 's9', starts: 's9:starts', december: 's9:december', fifteen: 's9:fifteen',
  s10: 's10', group: 's10:group', tech: 's10:tech', sam: 's10:sam', altman: 's10:altman', elon: 's10:elon', musk: 's10:musk', new: 's10:new', lab: 's10:lab', openai: 's10:openai',
  s11: 's11', made: 's11:made', nonprofit: 's11:nonprofit', kind: 's11:kind', charity: 's11:charity',
  s12: 's12', means: 's12:means', owners: 's12:owners', shares: 's12:shares', profits: 's12:profits', anyone: 's12:anyone',
  s13: 's13', goal: 's13:goal', powerful: 's13:powerful', benefit: 's13:benefit', humanity: 's13:humanity', one: 's13:one', company: 's13:company',
  s14: 's14', aiming: 's14:aiming', name: 's14:name', artificial: 's14:artificial', general: 's14:general', intelligence: 's14:intelligence', agi: 's14:agi',
  s15: 's15', describes: 's15:describes', systems: 's15:systems', outdo: 's15:outdo', work: 's15:work', paid: 's15:paid',
  s16: 's16', started: 's16:started', backers: 's16:backers', pledged: 's16:pledged', total: 's16:total', billion: 's16:billion',
  s17: 's17', pledge: 's17:pledge', only: 's17:only', promise: 's17:promise',
  s18: 's18', tax: 's18:tax', records: 's18:records', twentyone: 's18:twentyone', thirtythree: 's18:thirtythree', million: 's18:million', actually: 's18:actually', come: 's18:come',
  s19: 's19', thirteen: 's19:thirteen', cents: 's19:cents', every: 's19:every', promised: 's19:promised', dollar: 's19:dollar',
}
const Charity: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'door'], [q.s11 - 4, 'sign'], [q.s13 - 4, 'mission'], [q.s14 - 4, 'agi'], [q.s16 - 4, 'pledge'], [q.s18 - 4, 'records']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'door' && (() => {
        // # winter Dec 2015: snow on a small brick lab building; its door opens on "OPENAI"; founders gather on the steps
        return <g>
          <Grad id="ocd-sky" top="#8AA8D0" bottom="#E8F0FA" />
          {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={(rr(k) * 1920 + f * (0.6 + rr(k + 9))) % 1920} cy={(rr(k + 3) * 1080 + f * (1.4 + rr(k))) % 1080} r={4 + rr(k + 5) * 4} fill="#FFFFFF" opacity={0.8} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#F4F8FF" />
          <g transform="translate(960 960)"><rect x={-360} y={-520} width={720} height={520} fill="#B8624A" stroke={INK} strokeWidth={8} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-320 + (k % 3) * 240} y={-480 + Math.floor(k / 3) * 170} width={150} height={110} fill="#FFF4C8" stroke={INK} strokeWidth={4} />)}<rect x={-80} y={-220} width={160} height={220} fill="#5A3A2A" stroke={INK} strokeWidth={5} transform={`scale(${1 - on(f, q.lab, 16) * 0.8} 1)`} /><rect x={-260} y={-600} width={520} height={80} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={5} opacity={on(f, q.openai, 8)} /><text y={-546} textAnchor="middle" style={BB(50)} fill={INK} opacity={on(f, q.openai, 8)}>NEW AI LAB · OPENAI</text></g>
          <Calendar x={240} y={220} top="DECEMBER" big="2015" c={C.red} s={0.85} />
          <Cast who="ubFriendA" pose={act(f, [[q.s10, 'walkA', 'smiling', 'walkB', 10], [q.sam, 'waveA', 'smiling', 'waveB', 12], [q.openai, 'present', 'smiling']])} at={P(lerp(300, 560, span(f, q.s10, q.sam)), FL + 80, 0.78)} f={f} seed={4} />
          <Cast who="plDad" pose={act(f, [[q.s10, 'idle', 'neutral'], [q.elon, 'armsCrossed', 'smiling'], [q.openai, 'clapA', 'smiling', 'clapB', 8]])} at={P(1400, FL + 80, 0.8)} f={f} flip seed={7} />
          <Tag x={560} y={600} t="SAM ALTMAN" s={0.55} fill={C.paper} o={on(f, q.sam, 6)} /><Tag x={1400} y={600} t="ELON MUSK" s={0.55} fill={C.paper} o={on(f, q.elon, 6)} />
        </g>
      })()}
      {shot === 'sign' && (() => {
        // # a NONPROFIT board on a stand; three ideas crossed out in turn: OWNERS, SHARES, PROFITS PAID OUT; a sealed donations
        //   box with a padlock — nothing goes out
        const items = [['OWNERS', q.owners], ['SHARES', q.shares], ['PROFITS PAID OUT', q.profits]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <g transform={`translate(560 500) scale(${pop(f, q.nonprofit)})`}><rect x={-320} y={-200} width={640} height={300} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><path d="M-60 -60 Q-60 -110 0 -70 Q60 -110 60 -60 Q60 -10 0 30 Q-60 -10 -60 -60 Z" fill="#F26A7A" stroke={INK} strokeWidth={5} /><text y={70} textAnchor="middle" style={BB(70)} fill={INK}>NONPROFIT</text><path d="M-20 100 V460 M20 100 V460" stroke={INK} strokeWidth={10} /></g>
          <Tag x={560} y={180} t="A KIND OF CHARITY" s={0.8} fill="#FFF0D8" o={on(f, q.charity, 8)} />
          {items.map(([t, at], k) => <g key={t} transform={`translate(1360 ${300 + k * 200})`} opacity={on(f, at - 6, 6)}><rect x={-260} y={-60} width={520} height={120} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(50)} fill={INK}>{t}</text><path d="M-240 0 H240" stroke={C.red} strokeWidth={14} transform={`scale(${on(f, at, 10)} 1)`} /></g>)}
          <Tag x={1360} y={960} t="NOTHING PAID OUT TO ANYONE" s={0.7} fill={C.paper} o={on(f, q.anyone, 8)} />
        </g>
      })()}
      {shot === 'mission' && (() => {
        // # a globe with people of every kind holding hands around it; a banner MAKE POWERFUL AI BENEFIT ALL OF HUMANITY; a
        //   single company tower set off to the side, crossed out — NOT JUST ONE COMPANY
        return <g>
          <Grad id="ocm-sky" top="#7AC0F0" bottom="#E8F6FF" />
          <g transform="translate(860 560)"><circle r={300} fill="#5AA8E8" stroke={INK} strokeWidth={8} /><path d="M-200 -120 Q-120 -200 -40 -140 Q20 -80 -60 -20 Q-140 40 -220 -20 Z M60 40 Q160 0 220 80 Q180 200 80 180 Q20 120 60 40 Z M40 -220 Q120 -240 160 -170 Q100 -130 40 -160 Z" fill="#7AC85A" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2 + f / 200; return <g key={k} transform={`translate(${Math.cos(a) * 340} ${Math.sin(a) * 340})`} opacity={on(f, q.benefit + k, 4)}><Mini x={0} y={0} s={1.8} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} /></g> })}</g>
          <Board x={860} y={110} w={980} h={110} c={C.navy} o={on(f, q.goal, 8)}><text x={0} y={36} textAnchor="middle" style={BB(46)} fill={C.gold}>POWERFUL AI THAT BENEFITS ALL OF HUMANITY</text></Board>
          <g transform="translate(1620 820)" opacity={on(f, q.one, 8)}><rect x={-110} y={-420} width={220} height={420} fill="#5A6A88" stroke={INK} strokeWidth={6} /><text y={-200} textAnchor="middle" style={BB(30)} fill="#FFFFFF">ONE CO.</text><path d="M-140 -440 L140 20 M140 -440 L-140 20" stroke={C.red} strokeWidth={14} opacity={on(f, q.company, 8)} /></g>
        </g>
      })()}
      {shot === 'agi' && (() => {
        // # a word card AGI = ARTIFICIAL GENERAL INTELLIGENCE spelled out letter by letter; then a friendly robot zips along a
        //   row of office desks doing each job faster than the person sitting there
        const desks = f >= q.s15
        return <g>
          <rect width={W} height={H} fill="#EEF2FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          {!desks && <g>{[['A', 'ARTIFICIAL', q.artificial], ['G', 'GENERAL', q.general], ['I', 'INTELLIGENCE', q.intelligence]].map(([l, w, at], k) => <g key={l as string} transform={`translate(${460 + k * 500} 500) scale(${pop(f, at as number)})`}><rect x={-200} y={-240} width={400} height={480} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(260)} fill="#10A37F">{l as string}</text><text y={180} textAnchor="middle" style={BB(46)} fill={INK}>{w as string}</text></g>)}<Tag x={960} y={120} t="THE KIND OF AI IT WAS AIMING FOR" s={0.8} fill={C.paper} o={on(f, q.aiming, 8)} /><Tag x={960} y={900} t="AGI" s={1.2} fill={C.gold} o={on(f, q.agi, 8)} /></g>}
          {desks && <g>
            {Array.from({ length: 5 }, (_, k) => { const x = 260 + k * 340; const done = f > q.outdo + k * 10; return <g key={k}><rect x={x - 130} y={760} width={260} height={24} fill={C.wood} stroke={INK} strokeWidth={4} /><rect x={x - 60} y={650} width={120} height={100} rx={8} fill="#2A2E3A" stroke={INK} strokeWidth={4} /><rect x={x - 50} y={660} width={100} height={80} fill={done ? '#B8F0A0' : '#DDE6F0'} />{done && <path d={`M${x - 24} 700 l16 16 l30 -34`} stroke={C.green2} strokeWidth={10} fill="none" />}<Mini x={x + 90} y={900} s={2.4} c={MINI_C[k]} skin={MINI_SKIN[k]} hair={MINI_HAIR[k]} /></g> })}
            <g transform={`translate(${lerp(140, 1760, span(f, q.outdo, q.paid + 20))} ${700 + Math.sin(f / 3) * 10})`}><rect x={-60} y={-80} width={120} height={110} rx={24} fill="#E8F0F8" stroke={INK} strokeWidth={6} /><circle cx={-22} cy={-30} r={12} fill="#10A37F" /><circle cx={22} cy={-30} r={12} fill="#10A37F" /><path d="M0 -80 V-120" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-126} r={10} fill={C.red} /><path d="M-40 40 L-60 100 M40 40 L60 100" stroke={INK} strokeWidth={8} /></g>
            <Tag x={960} y={140} t="OUTDO PEOPLE AT MOST PAID WORK" s={0.8} fill={C.paper} o={on(f, q.outdo, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'pledge' && (() => {
        // # a giant golden cheque PLEDGED $1B carried in by backers… then it puffs into a cloud of a speech bubble "I PROMISE"
        const puff = on(f, q.promise, 20)
        return <g>
          <rect width={W} height={H} fill="#F4F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <g transform={`translate(960 480) scale(${1 - puff * 0.3})`} opacity={1 - puff}><rect x={-460} y={-200} width={920} height={400} rx={14} fill="#FFF4C8" stroke={INK} strokeWidth={8} /><text x={-420} y={-120} style={BB(40)} fill={INK}>PLEDGED BY BACKERS</text><text y={60} textAnchor="middle" style={BB(190)} fill={C.green2}>$1B</text></g>
          <g transform={`translate(960 460) scale(${0.6 + puff * 0.5})`} opacity={puff}>{[[-180, 0, 160], [0, -60, 200], [180, 0, 160], [-60, 80, 150], [100, 80, 150]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={6} />)}{[[-180, 0, 150], [0, -60, 190], [180, 0, 150], [-60, 80, 140], [100, 80, 140]].map(([x, y, r], k) => <circle key={`i${k}`} cx={x} cy={y} r={r} fill="#FFFFFF" />)}<text y={30} textAnchor="middle" style={BB(90)} fill={INK}>JUST A PROMISE</text></g>
          {['plDad', 'bbHost', 'lawyer'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s16, 'carry', 'smiling'], [q.promise, 'shrug', 'neutral']])} at={P(500 + k * 460, FL + 80, 0.6)} f={f} flip={k === 2} seed={k + 3} />)}
        </g>
      })()}
      {shot === 'records' && (() => {
        // # a tax-records filing drawer slides open: by 2021 only $133M actually arrived; a $1 coin sliced so only a 13¢ wedge
        //   is gold
        const coin = f >= q.s19
        return <g>
          <rect width={W} height={H} fill="#EAE6DC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9A8A70" />
          {!coin && <g>
            <g transform="translate(560 960)"><rect x={-260} y={-640} width={520} height={640} fill="#8A9AA8" stroke={INK} strokeWidth={8} />{[0, 1, 2].map((k) => <rect key={k} x={-220} y={-600 + k * 200} width={440} height={170} rx={10} fill="#A8B8C4" stroke={INK} strokeWidth={5} />)}<g transform={`translate(${on(f, q.records, 16) * 180} 0)`}><rect x={-220} y={-600} width={440} height={170} rx={10} fill="#C8D4DC" stroke={INK} strokeWidth={5} /><text y={-500} textAnchor="middle" style={BB(40)} fill={INK}>TAX RECORDS</text></g></g>
            <Board x={1360} y={420} w={720} h={300} c="#0A1E2A" o={on(f, q.twentyone, 8)}><text x={0} y={-90} textAnchor="middle" style={BB(40)} fill="#9AF0E0">BY 2021 · ACTUALLY ARRIVED</text><text x={0} y={40} textAnchor="middle" style={BB(130)} fill={C.gold}>$133M</text><text x={0} y={110} textAnchor="middle" style={BB(32)} fill="#FF9A8A">OF $1B PROMISED</text></Board>
          </g>}
          {coin && <g>
            <g transform="translate(760 520)"><circle r={300} fill="#E8E8E8" stroke={INK} strokeWidth={10} strokeDasharray="20 12" /><path d={`M0 0 L0 -300 A300 300 0 0 1 ${300 * Math.sin(0.13 * 2 * Math.PI)} ${-300 * Math.cos(0.13 * 2 * Math.PI)} Z`} fill={C.gold} stroke={INK} strokeWidth={8} transform={`scale(${on(f, q.thirteen, 16)})`} /><text y={120} textAnchor="middle" style={BB(70)} fill={C.grey}>$1 PROMISED</text></g>
            <g transform={`translate(1460 420) scale(${pop(f, q.cents)})`}><circle r={150} fill={C.gold} stroke={INK} strokeWidth={8} /><text y={36} textAnchor="middle" style={BB(110)} fill={INK}>13¢</text></g>
            <Tag x={1460} y={720} t="ARRIVED OF EVERY PROMISED DOLLAR" s={0.6} fill={C.paper} o={on(f, q.promised, 8)} />
          </g>}
        </g>
      })()}
      <WGrade id="oac" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s11 - 4} /><Flash f={f} at={q.s13 - 4} /><Flash f={f} at={q.s14 - 4} /><Flash f={f} at={q.s15} /><Flash f={f} at={q.s16 - 4} /><Flash f={f} at={q.s18 - 4} /><Flash f={f} at={q.s19} />
    </g>
  )
}

// ------------------------------------------------------------ oa-scale (s20–s28)
const KS = {
  s20: 's20', eighteen: 's20:eighteen', elon: 's20:elon', left: 's20:left', board: 's20:board',
  s21: 's21', lab: 's21:lab', soon: 's21:soon', bigger: 's21:bigger', problem: 's21:problem', donations: 's21:donations',
  s22: 's22', researchers: 's22:researchers', found: 's22:found', best: 's22:best', biggest: 's22:biggest', systems: 's22:systems',
  s23: 's23', showed: 's23:showed', program: 's23:program', write: 's23:write', paragraphs: 's23:paragraphs', sounded: 's23:sounded', human: 's23:human',
  s24: 's24', year: 's24:year', later: 's24:later', far: 's24:far', bigger24: 's24:bigger',
  s25: 's25', stands: 's25:stands', generative: 's25:generative', pretrained: 's25:pretrained', transformer: 's25:transformer',
  s26: 's26', plain: 's26:plain', trained: 's26:trained', huge: 's26:huge', text: 's26:text', guess: 's26:guess', next: 's26:next', word: 's26:word', write26: 's26:write',
  s27: 's27', each: 's27:each', version: 's27:version', needed: 's27:needed', computer: 's27:computer', power: 's27:power', costs: 's27:costs', fortune: 's27:fortune',
  s28: 's28', charity: 's28:charity', spend: 's28:spend', people: 's28:people', give: 's28:give',
}
const Scale: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'board'], [q.s22 - 4, 'size'], [q.s25 - 4, 'gpt'], [q.s27 - 4, 'towers'], [q.s28 - 4, 'tin']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'board' && (() => {
        // # 2018 boardroom: one high-backed chair is pushed back and left empty; behind the table a small DONATIONS jar and,
        //   looming far bigger, a mountain of computers with a PROBLEM sign
        const big = on(f, q.s21, 24)
        return <g>
          <rect width={W} height={H} fill="#EAE4D8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <g opacity={big} transform={`translate(1460 ${FL}) scale(${0.6 + big * 0.4})`}>{Array.from({ length: 4 }, (_, k) => <Rack key={k} x={-240 + k * 160} y={0} n={9} f={f} s={0.8} />)}<g transform="translate(0 -660)"><rect x={-200} y={-50} width={400} height={100} rx={12} fill={C.red} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(50)} fill="#FFFFFF">BIGGER PROBLEM</text></g></g>
          <rect x={200} y={700} width={900} height={40} fill={C.wood} stroke={INK} strokeWidth={6} />
          {Array.from({ length: 5 }, (_, k) => { const empty = k === 2; const out = empty ? on(f, q.left, 20) : 0; return <g key={k} transform={`translate(${280 + k * 190 + out * 60} 700) rotate(${out * 12})`}><rect x={-60} y={-200} width={120} height={200} rx={20} fill={empty ? '#C8443A' : '#5A6A88'} stroke={INK} strokeWidth={5} />{!empty && <circle cx={0} cy={-230} r={34} fill={MINI_SKIN[k]} stroke={INK} strokeWidth={4} />}{empty && <circle cx={0} cy={-230} r={34} fill={MINI_SKIN[2]} stroke={INK} strokeWidth={4} opacity={1 - out} />}</g> })}
          <g transform="translate(400 900)" opacity={big}><rect x={-60} y={-120} width={120} height={120} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} opacity={0.6} /><Coin x={0} y={-30} s={0.4} /><text y={40} textAnchor="middle" style={BB(28)} fill={INK}>DONATIONS</text></g>
          <Calendar x={240} y={200} top="YEAR" big="2018" c={C.red} s={0.8} />
          <Tag x={660} y={380} t="ELON MUSK LEFT THE BOARD" s={0.7} fill={C.paper} o={on(f, q.left, 8) * (1 - big)} />
        </g>
      })()}
      {shot === 'size' && (() => {
        // # researchers at a whiteboard plot: bigger system → smarter AI (a rising line of brains); 2019 a small brain writes a
        //   paragraph on a typewriter; 2020 a far bigger brain fills the screen
        const ph = f < q.s23 ? 0 : f < q.s24 ? 1 : 2
        return <g>
          <rect width={W} height={H} fill="#F4F6FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          {ph === 0 && <g><g transform="translate(860 520)"><rect x={-520} y={-320} width={1040} height={560} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><path d="M-440 180 H440 M-440 180 V-260" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${-320 + k * 240} ${120 - k * 110}) scale(${(0.4 + k * 0.25) * on(f, q.found + k * 8, 10)})`}><circle r={60} fill="#F4B8C8" stroke={INK} strokeWidth={5} /></g>)}<text x={0} y={230} textAnchor="middle" style={BB(36)} fill={INK}>SIZE OF THE SYSTEM →</text></g><Tag x={860} y={110} t="BEST AI CAME FROM THE BIGGEST SYSTEMS" s={0.75} fill={C.paper} o={on(f, q.best, 8)} />{['coder', 'bbSara'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s22, 'point', 'smiling'], [q.biggest, 'explain', 'smiling']])} at={P(1500 + k * 240, FL + 80, 0.7)} f={f} flip seed={k + 2} />)}</g>}
          {ph >= 1 && <g>
            <g transform={`translate(${ph === 1 ? 560 : 360} 520) scale(${ph === 1 ? 1 : 0.6})`}><circle r={140} fill="#F4B8C8" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" style={BB(60)} fill={INK}>GPT-2</text><text y={220} textAnchor="middle" style={BB(46)} fill={INK}>2019</text></g>
            {ph === 1 && <g transform="translate(1300 520)"><rect x={-320} y={-260} width={640} height={520} fill="#FFFDF0" stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-280} y={-210 + k * 56} width={(520 - (k % 3) * 80) * clamp01(span(f, q.write, q.human) * 8 - k)} height={24} rx={6} fill="#4A4A5A" />)}<Tag x={0} y={320} t="SOUNDED ALMOST HUMAN" s={0.7} fill="#B8F0A0" o={on(f, q.human, 8)} /></g>}
            {ph === 2 && <g transform={`translate(1160 540) scale(${lerp(0.4, 1, on(f, q.s24, 24))})`}><circle r={380} fill="#F49AB8" stroke={INK} strokeWidth={8} /><text y={30} textAnchor="middle" style={BB(140)} fill={INK}>GPT-3</text><text y={160} textAnchor="middle" style={BB(56)} fill={INK}>2020 · FAR BIGGER</text></g>}
          </g>}
        </g>
      })()}
      {shot === 'gpt' && (() => {
        // # G · P · T cards then a text-guessing machine: a sentence on a conveyor "THE CAT SAT ON THE ___" and the machine
        //   lights up its top guess MAT (with smaller dimmer guesses beside)
        const m = f >= q.s26
        return <g>
          <rect width={W} height={H} fill="#EEF6F2" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8C0B4" />
          {!m && [['G', 'GENERATIVE', q.generative], ['P', 'PRE-TRAINED', q.pretrained], ['T', 'TRANSFORMER', q.transformer]].map(([l, w, at], k) => <g key={l as string} transform={`translate(${460 + k * 500} 500) scale(${pop(f, at as number)})`}><rect x={-200} y={-240} width={400} height={480} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(260)} fill="#10A37F">{l as string}</text><text y={180} textAnchor="middle" style={BB(46)} fill={INK}>{w as string}</text></g>)}
          {m && <g>
            <g transform="translate(400 520)">{Array.from({ length: 9 }, (_, k) => <rect key={k} x={-160 + (k % 3) * 20} y={-200 + k * 40} width={300} height={34} rx={4} fill={['#FFE8A0', '#C8E8FF', '#E8FFE0'][k % 3]} stroke={INK} strokeWidth={3} opacity={on(f, q.huge + k * 3, 4)} />)}<text y={240} textAnchor="middle" style={BB(40)} fill={INK}>HUGE PILE OF TEXT</text></g>
            <g transform="translate(1000 520)"><rect x={-200} y={-200} width={400} height={400} rx={30} fill="#3A4A62" stroke={INK} strokeWidth={8} />{Array.from({ length: 9 }, (_, k) => <circle key={k} cx={-120 + (k % 3) * 120} cy={-120 + Math.floor(k / 3) * 120} r={22} fill={(k + Math.floor(f / 4)) % 4 ? '#5AE08A' : '#FFE08A'} />)}</g>
            <path d="M600 520 H800 M1200 520 H1340" stroke={INK} strokeWidth={10} markerEnd="" />
            <g transform="translate(960 900)"><rect x={-520} y={-60} width={1040} height={120} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={-460} y={22} style={BB(60)} fill={INK}>THE CAT SAT ON THE</text><text x={240} y={22} style={BB(60)} fill="#10A37F" opacity={on(f, q.word, 8)}>MAT</text></g>
            {['MAT 62%', 'SOFA 21%', 'ROOF 9%'].map((t, k) => <g key={t} transform={`translate(1600 ${360 + k * 110}) scale(${pop(f, q.next + k * 4)})`}><rect x={-160} y={-40} width={320} height={80} rx={12} fill={k === 0 ? '#B8F0A0' : '#FFFFFF'} stroke={INK} strokeWidth={4} /><text y={18} textAnchor="middle" style={BB(42)} fill={INK}>{t}</text></g>)}
            <Tag x={1000} y={160} t="GUESS THE NEXT WORD" s={0.9} fill={C.paper} o={on(f, q.guess, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'towers' && (() => {
        // # three versions as three rack towers growing taller left → right; a cash meter above each spinning faster; coins
        //   pour into the towers — COSTS A FORTUNE
        return <g>
          <rect width={W} height={H} fill="#1A2234" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#121828" />
          {[[4, 'V1'], [8, 'V2'], [13, 'V3']].map(([n, t], k) => <g key={t as string} opacity={on(f, q.each + k * 12, 10)}><Rack x={460 + k * 500} y={FL} n={Math.round((n as number) * on(f, q.each + k * 12, 30))} f={f} s={1} /><text x={460 + k * 500} y={FL + 70} textAnchor="middle" style={BB(46)} fill="#FFFFFF">{t as string}</text></g>)}
          {f > q.costs && Array.from({ length: 10 }, (_, k) => { const t = ((f - q.costs) / 30 + k / 10) % 1; return <Coin key={k} x={460 + (k % 3) * 500 + (rr(k) - 0.5) * 80} y={lerp(-40, 300, t)} s={0.6} /> })}
          <Tag x={960} y={120} t="EACH VERSION: FAR MORE COMPUTER POWER" s={0.8} fill={C.paper} o={on(f, q.needed, 8) * (1 - on(f, q.costs, 8))} />
          <Tag x={960} y={120} t="AND THAT COSTS A FORTUNE" s={0.9} fill={C.red} ink="#FFFFFF" o={on(f, q.costs, 8)} />
        </g>
      })()}
      {shot === 'tin' && (() => {
        // # a charity collection tin on a table: coins dropped in by passers-by; the lab tries to pull out a huge bill — the
        //   tin only holds what was given
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <g transform="translate(960 820)"><rect x={-160} y={-300} width={320} height={300} rx={30} fill="#E8C84A" stroke={INK} strokeWidth={8} /><rect x={-60} y={-310} width={120} height={20} rx={8} fill={INK} /><text y={-130} textAnchor="middle" style={BB(46)} fill={INK}>CHARITY</text></g>
          {Array.from({ length: 4 }, (_, k) => { const t = span(f, q.people + k * 10, q.people + k * 10 + 20); return <Coin key={k} x={lerp(600 + k * 260, 960, t)} y={lerp(500, 500, t) - Math.sin(t * Math.PI) * 140} s={0.6} /> })}
          {Array.from({ length: 4 }, (_, k) => <Cast key={k} who={['plMum', 'coder', 'aiGran', 'bbHost'][k]} pose={act(f, [[q.s28, 'idle', 'smiling'], [q.people + k * 10, 'offer', 'smiling']])} at={P([380, 620, 1300, 1560][k], FL + 80, 0.6)} f={f} flip={k > 1} seed={k + 2} />)}
          <Tag x={960} y={140} t="CAN ONLY SPEND WHAT PEOPLE GIVE" s={0.9} fill={C.paper} o={on(f, q.spend, 8)} />
        </g>
      })()}
      <WGrade id="oas" tint="#FFB86A" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s22 - 4} /><Flash f={f} at={q.s23} /><Flash f={f} at={q.s24} /><Flash f={f} at={q.s25 - 4} /><Flash f={f} at={q.s26} /><Flash f={f} at={q.s27 - 4} /><Flash f={f} at={q.s28 - 4} />
    </g>
  )
}

export const OAX_A = [
  makePiece('oa-hook', 'Alive redraw, s1–s8: you type at a laptop in a cosy evening room while a big CHATGPT chat window cycles A RECIPE FOR TONIGHT? / FIX MY COVER LETTER / A QUESTION I\'M SHY TO ASK…; red curtains part on a dark hall of blinking server racks and a gold "?" — WHO PAYS FOR IT?; a night stadium lighting up row by row, PEOPLE USING IT · EVERY WEEK 900M; a little CHARITY tin (NO OWNERS AT ALL) grows into a glass skyscraper, INVESTORS VALUE IT $852B, you scratch your head; a storybook road with lit stops STARTED · FOUND MONEY · FIRED ITS BOSS · MAKES MONEY · SPENDS · WHO OWNS IT · WHAT\'S NEXT', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s2:pays', 'pop', 0.05], ['s5:eight', 'pop', 0.05]] }),
  makePiece('oa-charity', 'Alive redraw, s9–s19: snowy DECEMBER 2015, a brick lab whose door opens under NEW AI LAB · OPENAI as SAM ALTMAN waves and ELON MUSK claps; a heart NONPROFIT sign, A KIND OF CHARITY, with OWNERS / SHARES / PROFITS PAID OUT struck through; a globe ringed by people of every kind, POWERFUL AI THAT BENEFITS ALL OF HUMANITY, a lone ONE CO. tower crossed out; A · G · I cards spelled ARTIFICIAL GENERAL INTELLIGENCE, then a little robot zooms past five desks ticking each job, OUTDO PEOPLE AT MOST PAID WORK; backers carry a gold $1B PLEDGED cheque that puffs into a cloud JUST A PROMISE; a TAX RECORDS drawer, BY 2021 · ACTUALLY ARRIVED $133M OF $1B; a grey $1 coin with only a gold 13¢ wedge', {
    mood: 'light', Component: Charity, beats: Object.values(KC), sfx: [['s16:billion', 'pop', 0.05], ['s19:cents', 'pop', 0.05]] }),
  makePiece('oa-scale', 'Alive redraw, s20–s28: a 2018 boardroom where one red chair rolls away empty (ELON MUSK LEFT THE BOARD), then a tiny DONATIONS box dwarfed by a wall of server racks, BIGGER PROBLEM; researchers chart brains growing with system size, BEST AI CAME FROM THE BIGGEST SYSTEMS; a small GPT-2 (2019) brain types a page, SOUNDED ALMOST HUMAN, then a giant GPT-3 2020 · FAR BIGGER brain; G · P · T cards GENERATIVE PRE-TRAINED TRANSFORMER; a text pile feeds a blinking machine finishing THE CAT SAT ON THE MAT with guesses MAT 62% / SOFA 21% / ROOF 9%, GUESS THE NEXT WORD; three rack towers V1 · V2 · V3 rising as coins rain in, AND THAT COSTS A FORTUNE; passers-by drop coins into a CHARITY tin, CAN ONLY SPEND WHAT PEOPLE GIVE', {
    mood: 'light', Component: Scale, beats: Object.values(KS), sfx: [['s20:left', 'tick', 0.05], ['s27:fortune', 'pop', 0.05]] }),
]
