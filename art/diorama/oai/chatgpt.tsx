// ---------------------------------------------------------------- s41–s54: ChatGPT
// A) s41–s43 November 30, 2022: the chat box opens on the internet (a glass window with FREE on it); you type a question and
//            it answers in a plain sentence.
// B) s44–s47 under the hood: the chat box opens like a cabinet: inside a writing machine; step 1 pages pour in (GUESS THE NEXT
//            WORD); step 2 three people hold thumbs up/down cards and the liked answer glows; a HELPER badge lights on "assistant".
// C) s48–s50 a counter of little people: 1 MILLION IN 5 DAYS, then a much bigger crowd 100 MILLION A MONTH; a speed trail
//            ("fastest starts").
// D) s51–s54 January 2023: MICROSOFT sends a $10B sack; GPT-4 machine glows two months later; spotlights and chat bubbles of
//            people talking all over; then the floor cracks on "fell apart".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Cal, ChatBox, Check, Coin, Day, Defs, G, Grain, IN, Mark, Night, O, Sack, Shade, Tag, Tower, cues, easeInOut, fadeIn, lerp, on, pop, rnd, scene, span, clamp01 } from './kit'

const M = {
  changed41: 's41:changed', november41: 's41:november', twentytwo41: 's41:twentytwo',
  free42: 's42:free', chat42: 's42:chat', internet42: 's42:internet', chatgpt42: 's42:chatgpt',
  typed43: 's43:typed', question43: 's43:question', answered43: 's43:answered', person43: 's43:person',
  hood44: 's44:hood', gpt44: 's44:gpt', extra44: 's44:extra', training44: 's44:training',
  first45: 's45:first', text45: 's45:text', guessing45: 's45:guessing', word45: 's45:word',
  people46: 's46:people', rated46: 's46:rated', trained46: 's46:trained', liked46: 's46:liked', best46: 's46:best',
  second47: 's47:second', guesser47: 's47:guesser', helpful47: 's47:helpful', assistant47: 's47:assistant',
  million48: 's48:million', five48: 's48:five', days48: 's48:days',
  two49: 's49:two', hundred49: 's49:hundred', million49: 's49:million', month49: 's49:month',
  fastest50: 's50:fastest', app50: 's50:app', history50: 's50:history',
  january51: 's51:january', microsoft51: 's51:microsoft', ten51: 's51:ten', billion51: 's51:billion',
  months52: 's52:months', released52: 's52:released', gpt452: 's52:gpt4', capable52: 's52:capable',
  everyone53: 's53:everyone', talking53: 's53:talking',
  almost54: 's54:almost', fell54: 's54:fell', apart54: 's54:apart',
}
const EXTRA: string[] = ["s50:time","s53:suddenly","s54:and"]

const Chatgpt: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s44') - 4, BC = c('s48') - 4, CD = c('s51') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const open = easeInOut(span(f, t.hood44 - 4, t.gpt44 + 10))
  const n1 = Math.floor(lerp(0, 10, span(f, t.million48 - 4, t.days48 + 6)) + 0.001)
  const n2 = Math.floor(lerp(0, 64, easeInOut(span(f, t.hundred49 - 6, t.month49 + 10))) + 0.001)
  const crack = easeInOut(span(f, t.fell54 - 4, t.apart54 + 12))
  return (
    <g>
      <Defs />
      {/* ---------------- A) a free chat window on the internet ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} />
        <Cal x={250} y={330} s={0.8} top="NOV 30" big="2022" o={on(f, t.november41 - 4, 8)} />
        <ChatBox x={1100} y={480} s={1.15} f={f} o={on(f, t.chat42 - 6, 10)} lines={[f >= t.question43 - 2 ? 'How do I boil an egg?' : '', f >= t.answered43 ? 'Boil it for 9 minutes.' : '']} />
        <Tag x={1380} y={180} text="FREE" size={60} bg={O.coral} o={on(f, t.free42 - 2, 8)} />
        <Tag x={1100} y={G + 80} text="CHATGPT" size={56} bg={O.ink} o={on(f, t.chatgpt42 - 2, 8)} />
        <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.typed43, 'phone', 'thinking'], [t.answered43, 'thumbsUp', 'smiling']]} x={460} y={1040} s={0.75} o={on(f, t.typed43 - 8, 8)} />
      </g>}

      {/* ---------------- B) under the hood: two steps of training ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} arches={false} />
        <g transform="translate(960 560)">
          <rect x={-300} y={-300} width={600} height={560} rx={40} fill={O.ink} />
          <rect x={-280} y={-280} width={560} height={520} rx={28} fill={O.tealL} />
          <g transform="translate(-280 -280)"><rect width={280 * (1 - open)} height={520} rx={28} fill="url(#oa-screen)" /></g>
          <g transform="translate(280 -280) scale(-1 1)"><rect width={280 * (1 - open)} height={520} rx={28} fill="url(#oa-screen)" /></g>
          <g opacity={open}>{[0, 1, 2].map((k) => <rect key={k} x={-200} y={-200 + k * 60} width={lerp(140, 400, 0.5 + 0.5 * Math.sin(f / 8 + k))} height={24} rx={12} fill={O.mint} />)}<text y={140} textAnchor="middle" fill="#fff" style={BB(64)}>GPT MODEL</text></g>
        </g>
        <g opacity={on(f, t.first45 - 4, 8) * (1 - on(f, t.people46 - 4, 8))}>
          {Array.from({ length: 5 }, (_, k) => { const p = span(f, t.text45 - 6 + k * 3, t.text45 + 12 + k * 3); return p > 0 && p < 1 && <rect key={k} x={lerp(80, 640, p)} y={lerp(300, 520, p)} width={70} height={90} rx={8} fill="#fff" transform={`rotate(${p * 120} ${lerp(80, 640, p) + 35} ${lerp(300, 520, p) + 45})`} /> })}
          <Tag x={330} y={760} text="1: GUESS THE NEXT WORD" size={40} bg={O.ink} o={on(f, t.guessing45 - 2, 8)} />
        </g>
        <g opacity={on(f, t.people46 - 4, 8)}>
          {[0, 1, 2].map((k) => <g key={k}><Mini look={['zoe', 'max', 'worker'][k]} x={220 + k * 150} y={G + 120} scale={0.95} frame={f} seed={k + 540} mood="happy" />
            <g transform={`translate(${260 + k * 150} ${lerp(G + 40, G - 120, on(f, t.rated46 + k * 3, 8))})`}><circle r={40} fill={k === 1 ? O.red : O.green} /><text y={14} textAnchor="middle" fill="#fff" style={BB(40)}>{k === 1 ? '✗' : '✓'}</text></g></g>)}
          <Tag x={370} y={560} text="2: PEOPLE RATE ANSWERS" size={40} bg={O.ink} o={on(f, t.rated46 - 2, 8)} />
          <circle cx={960} cy={560} r={330} fill="url(#oa-glow)" opacity={on(f, t.liked46, 12) * 0.7} />
        </g>
        <g transform={`translate(1560 520) scale(${pop(f, t.assistant47 - 4, 12)})`} opacity={on(f, t.assistant47 - 4, 8)}><rect x={-170} y={-60} width={340} height={120} rx={60} fill={O.mint} /><text y={20} textAnchor="middle" fill={O.ink} style={BB(60, 4)}>HELPER</text><Check x={150} y={-60} s={0.5} p={1} /></g>
        <Tag x={1560} y={360} text="TEXT GUESSER → ASSISTANT" size={40} bg={O.coral} o={on(f, t.guesser47 - 2, 8)} />
      </g>}

      {/* ---------------- C) the fastest start ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} />
        <g opacity={1 - on(f, t.two49 - 6, 8)}>{Array.from({ length: n1 }, (_, k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer'][k % 5]} x={360 + k * 130} y={G + 110} scale={0.9} frame={f} seed={k + 560} mood="happy" />)}
          <Tag x={960} y={420} text="1 MILLION IN 5 DAYS" size={64} bg={O.coral} o={on(f, t.days48 - 4, 8)} /></g>
        {f >= t.two49 - 8 && <g opacity={on(f, t.two49 - 6, 8)}>{Array.from({ length: n2 }, (_, k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k % 6]} x={140 + (k % 16) * 104} y={560 + Math.floor(k / 16) * 115} scale={0.55} frame={f} seed={k + 600} mood="happy" />)}
          <Tag x={960} y={360} text="100 MILLION A MONTH" size={64} bg={O.ink} o={on(f, t.month49 - 4, 8)} />
          <g opacity={on(f, t.fastest50 - 2, 8)}>{[0, 1, 2].map((k) => <rect key={k} x={lerp(1960, -200, ((f - t.fastest50) / 30 + k / 3) % 1)} y={250 + k * 30} width={240} height={10} rx={5} fill={O.mintD} opacity={0.6} />)}<Tag x={960} y={260} text="ONE OF THE FASTEST STARTS EVER" size={44} bg={O.mintD} /></g>
        </g>}
      </g>}

      {/* ---------------- D) $10B more, GPT-4, everyone talking — then it almost fell apart ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Night f={f} /><g opacity={1 - crack}><Day f={f} /></g>
        <g transform={`translate(${crack * 10 * Math.sin(f)} 0)`}>
          <Cal x={250} y={330} s={0.7} top="JAN" big="2023" o={on(f, t.january51 - 4, 8) * (1 - on(f, t.months52 - 6, 8))} />
          <Tower x={1640} y={G} w={300} h={600} name="MICROSOFT" color="#BFD8E6" o={on(f, t.microsoft51 - 4, 8) * (1 - on(f, t.everyone53 - 6, 8))} />
          <g transform={`translate(${lerp(1500, 1180, easeInOut(span(f, t.ten51 - 2, t.ten51 + 16)))} ${G})`} opacity={on(f, t.ten51 - 2, 8) * (1 - on(f, t.everyone53 - 6, 8))}><Sack x={0} y={0} s={0.8} text="$10B" /></g>
          <ChatBox x={760} y={480} s={lerp(0.8, 1, on(f, t.gpt452, 12))} f={f} lines={['GPT-4', 'More capable']} typed={on(f, t.gpt452 - 2, 10)} />
          <Tag x={760} y={G + 80} text="GPT-4 · MARCH 2023" size={44} bg={O.coral} o={on(f, t.released52 - 2, 8)} />
          {Array.from({ length: 7 }, (_, k) => <g key={k} opacity={on(f, t.everyone53 - 4 + k * 3, 6) * (1 - crack)}><rect x={1160 + (k % 3) * 220} y={240 + Math.floor(k / 3) * 150} width={190} height={90} rx={40} fill={k % 2 ? O.mintL : O.coralL} /><text x={1255 + (k % 3) * 220} y={298 + Math.floor(k / 3) * 150} textAnchor="middle" fill={O.ink} style={BB(36)}>OPENAI?</text></g>)}
          {crack > 0.01 && <path d={`M300 ${G} L520 ${G - 60 * crack} L700 ${G + 20} L960 ${G - 90 * crack} L1200 ${G + 10} L1500 ${G - 70 * crack} L1700 ${G}`} stroke={O.coral} strokeWidth={14} fill="none" />}
        </g>
      </g>}

      <Headline f={f} lines={[[t.changed41, 'THEN CAME CHATGPT', O.ink, 104], [t.hood44, 'UNDER THE HOOD', O.ink, 110], [t.million48, 'THE FASTEST START', O.ink, 104], [t.january51, 'THE MONEY POURS IN', O.ink, 104], [t.almost54, 'AND THEN...', O.white, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const OA_CHATGPT = makePiece('oa-chatgpt', 'ChatGPT: a Nov 30 2022 calendar and a big chat box marked FREE and CHATGPT; you ask How do I boil an egg? and it answers; the chat box opens like a cabinet onto a GPT MODEL; pages pour in (1: GUESS THE NEXT WORD), three people hold up tick/cross cards (2: PEOPLE RATE ANSWERS) and the model glows, a HELPER badge (TEXT GUESSER → ASSISTANT); a row of little people (1 MILLION IN 5 DAYS) becomes a big crowd (100 MILLION A MONTH) with speed lines (ONE OF THE FASTEST STARTS EVER); January 2023: MICROSOFT slides a $10B sack, the chat box shows GPT-4 (GPT-4 · MARCH 2023), bubbles OPENAI? pop everywhere; then the floor cracks and the world turns to night', {
  mood: 'light', Component: Chatgpt, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s48:days', 'pop', 0.08], ['s51:billion', 'thud', 0.08], ['s54:apart', 'crack', 0.1]] })
