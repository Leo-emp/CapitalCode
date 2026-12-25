// ---------------------------------------------------------------- s1–s8: the hook
// A) s1–s2  you at a desk with the chat box: a recipe, a cover letter, a shy question appear as your messages; on
//           "talking to" the chat box turns and a cable runs behind it to a misty tower with a question mark; coins on "pays".
// B) s3     a field of little people each holding a phone fills in on "nine hundred million" (≈900 MILLION A WEEK).
// C) s4–s5  a small glass greenhouse NONPROFIT on "charity"; an OWNER chair gets a cross on "no owners"; then the
//           greenhouse grows into a tall glass tower and a $852B tag on "fifty-two".
// D) s6–s7  you think: a dotted arrow from the greenhouse to the tower with a big "?"; on "tech" you relax, thumbs up.
// E) s8     the road of the video: seven stops (greenhouse, money sack, an empty boss chair, a coin, a server rack,
//           a share ticket, a calendar) light up on their words.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Cal, ChatBox, Coin, Cross, Day, Defs, G, Grain, Greenhouse, IN, Mark, Night, O, Rack, Sack, Shade, Tag, Ticket, Tower, cues, easeInOut, fadeIn, lerp, on, pop, scene, span } from './kit'

const M = {
  typed1: 's1:typed', chatgpt1: 's1:chatgpt', recipe1: 's1:recipe', letter1: 's1:letter', question1: 's1:question', person1: 's1:person',
  know2: 's2:know', talking2: 's2:talking', pays2: 's2:pays',
  early3: 's3:early', nine3: 's3:nine', million3: 's3:million', week3: 's3:week', same3: 's3:same',
  company4: 's4:company', charity4: 's4:charity', owners4: 's4:owners',
  today5: 's5:today', investors5: 's5:investors', fiftytwo5: 's5:fiftytwo', billion5: 's5:billion',
  thinking6: 's6:thinking', charity6: 's6:charity', turn6: 's6:turn', valuable6: 's6:valuable', earth6: 's6:earth',
  tech7: 's7:tech', follow7: 's7:follow',
  story8: 's8:story', started8: 's8:started', found8: 's8:found', fired8: 's8:fired', makes8: 's8:makes', spends8: 's8:spends', owns8: 's8:owns', next8: 's8:next',
}
const EXTRA: string[] = ["s7:need","s8:we'll","s8:step"]

// # an office chair (the boss's seat)
export const Chair: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string; tilt?: number }> = ({ x, y, s = 1, o = 1, color = O.coral, tilt = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}><Shade x={0} y={0} w={260} />
    <rect x={-80} y={-330} width={160} height={190} rx={40} fill={color} /><rect x={-100} y={-150} width={200} height={44} rx={18} fill={color} /><rect x={-10} y={-106} width={20} height={70} fill={O.ink} />
    <path d="M-80 -20 L80 -20 M0 -36 L-60 0 M0 -36 L60 0" stroke={O.ink} strokeWidth={10} strokeLinecap="round" /></g>
)

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s3') - 4, BC = c('s4') - 4, CD = c('s6') - 4, DE = c('s8') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = scene(f, CD, DE), Es = fadeIn(f, DE)
  const msgs = ['A recipe?', 'Cover letter', 'A shy question']
  const at = [t.recipe1, t.letter1, t.question1]
  const crowd = Math.floor(lerp(0, 60, easeInOut(span(f, t.nine3 - 6, t.week3 + 6))) + 0.001)
  const growT = easeInOut(span(f, t.today5 - 4, t.fiftytwo5 + 6))
  const stops: [string, number][] = [['house', t.started8], ['sack', t.found8], ['chair', t.fired8], ['coin', t.makes8], ['rack', t.spends8], ['ticket', t.owns8], ['cal', t.next8]]
  return (
    <g>
      <Defs />
      {/* ---------------- A) you, the chat box, and who is behind it ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} />
        <g opacity={on(f, t.talking2 - 6, 10)}>
          <Tower x={1640} y={G} w={260} h={620} color="#C6DDE0" lit={0.2} />
          <text x={1640} y={520} textAnchor="middle" fill={O.ink} opacity={0.6} style={BB(160)}>?</text>
          <path d={`M1240 560 Q1400 ${640} 1520 ${600}`} stroke={O.ink} strokeWidth={8} fill="none" strokeDasharray={`${400 * span(f, t.talking2, t.talking2 + 16)} 400`} />
        </g>
        <rect x={260} y={760} width={820} height={30} rx={12} fill={O.ink2} /><rect x={300} y={790} width={20} height={G - 790} fill={O.ink2} /><rect x={1020} y={790} width={20} height={G - 790} fill={O.ink2} />
        <Person f={f} who="hero" beats={[[0, 'type', 'neutral'], [t.question1, 'type', 'smiling'], [t.know2, 'think', 'thinking'], [t.pays2, 'scratchHead', 'shocked']]} x={420} y={1040} s={0.78} />
        <ChatBox x={1000} y={480} s={1} f={f} lines={msgs.map((m, k) => (f >= at[k] - 2 ? m : ''))} typed={1} o={on(f, t.typed1 - 6, 10)} />
        {[0, 1, 2].map((k) => { const p = span(f, t.pays2 + k * 4, t.pays2 + 20 + k * 4); return p > 0 && <Coin key={k} x={1250 + k * 70} y={lerp(560, G - 30, easeInOut(p))} r={30} spin={f / 6 + k} /> })}
      </g>}

      {/* ---------------- B) about 900 million people a week ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} arches={false} />
        {Array.from({ length: crowd }, (_, k) => { const col = k % 15, row = Math.floor(k / 15); return <g key={k}><Mini look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k % 6]} x={180 + col * 112 + (row % 2) * 40} y={500 + row * 140} scale={0.62} frame={f} seed={k} mood="happy" /><rect x={196 + col * 112 + (row % 2) * 40} y={430 + row * 140} width={18} height={28} rx={4} fill={O.ink} /></g> })}
        <Tag x={960} y={330} text="≈900 MILLION A WEEK" size={60} bg={O.coral} o={on(f, t.million3 - 2, 8)} />
      </g>}

      {/* ---------------- C) a charity with no owners → $852B ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} />
        <g opacity={1 - growT}><Greenhouse x={760} y={G} s={1.1} o={on(f, t.charity4 - 6, 10)} />
          <Chair x={1420} y={G} o={on(f, t.owners4 - 10, 8)} /><Tag x={1420} y={G + 70} text="OWNERS" size={40} bg={O.ink2} o={on(f, t.owners4 - 6, 8)} /><Cross x={1420} y={700} s={0.9} p={on(f, t.owners4, 12)} /></g>
        <g opacity={growT}><Tower x={960} y={G} w={lerp(300, 420, growT)} h={lerp(300, 700, growT)} color={O.mint} lit={0.9} /></g>
        <Tag x={960} y={G + 80} text="$852 BILLION" size={60} bg={O.ink} o={on(f, t.fiftytwo5 - 2, 8)} />
      </g>}

      {/* ---------------- D) how? ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Day f={f} />
        <Greenhouse x={720} y={G} s={0.7} sign="" o={on(f, t.charity6 - 4, 8)} />
        <Tower x={1560} y={G} w={300} h={620} color={O.mint} lit={0.9} o={on(f, t.valuable6 - 6, 8)} />
        <path d={`M920 600 Q1180 ${380} ${lerp(920, 1380, on(f, t.turn6 - 2, 18))} 520`} stroke={O.coral} strokeWidth={14} fill="none" strokeDasharray="26 18" opacity={on(f, t.turn6 - 4, 8)} />
        <text x={1150} y={430} textAnchor="middle" fill={O.coral} style={BB(170)} opacity={on(f, t.turn6, 8) * (1 - on(f, t.tech7, 8))}>?</text>
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.turn6, 'scratchHead', 'thinking'], [t.tech7, 'relax', 'smiling'], [t.follow7, 'thumbsUp', 'smiling']]} x={300} y={1040} s={0.78} />
      </g>}

      {/* ---------------- E) the road of the video ---------------- */}
      {Es > 0 && <g opacity={Es}>
        <Day f={f} arches={false} />
        <rect x={120} y={G - 20} width={1680} height={20} rx={10} fill={O.stoneD} />
        <rect x={120} y={G - 20} width={1680 * easeInOut(span(f, t.story8, t.next8 + 10))} height={20} rx={10} fill={O.mint} />
        {stops.map(([kind, a], k) => { const x = 230 + k * 243, o = on(f, a - 2, 8); return o > 0.01 && <g key={k} opacity={o} transform={`translate(${x} ${G - 40}) scale(${0.9 + 0.1 * pop(f, a - 2, 12)})`}>
          {kind === 'house' && <Greenhouse x={0} y={0} s={0.36} sign="" />}
          {kind === 'sack' && <Sack x={0} y={0} s={0.5} text="$" />}
          {kind === 'chair' && <Chair x={0} y={0} s={0.5} />}
          {kind === 'coin' && <Coin x={0} y={-80} r={70} />}
          {kind === 'rack' && <Rack x={0} y={0} s={0.34} f={f} />}
          {kind === 'ticket' && <Ticket x={0} y={-80} s={0.8} />}
          {kind === 'cal' && <Cal x={0} y={-110} s={0.5} top="NEXT" big="?" />}
          <Tag x={0} y={120} text={['STARTED', 'MONEY', 'THE FIRING', 'MONEY IN', 'SPENDING', 'OWNERS', "WHAT'S NEXT"][k]} size={32} bg={O.ink} />
        </g> })}
      </g>}

      <Headline f={f} lines={[[t.early3, 'EVERY WEEK', O.ink, 110], [t.company4, 'IT STARTED AS A CHARITY', O.ink, 100], [t.today5, 'TODAY', O.ink, 110], [t.thinking6, 'HOW?', O.ink, 120], [t.story8, 'THE WHOLE STORY OF OPENAI', O.ink, 96]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const OA_HOOK = makePiece('oa-hook', 'Hook: you type at a desk beside a big chat box (A recipe?, Cover letter, A shy question); a cable runs behind it to a misty tower with a question mark and coins drop; a field of little people each holding a phone fills in (≈900 MILLION A WEEK); a glass greenhouse NONPROFIT and a crossed-out OWNERS chair, then a tall mint glass tower $852 BILLION; a dotted arrow and a big ? from greenhouse to tower, you relax and give a thumbs up; a road of seven stops (greenhouse, money sack, chair, coin, server rack, share ticket, calendar)', {
  mood: 'light', Component: Hook, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s2:pays', 'coin', 0.1], ['s5:fiftytwo', 'ding', 0.1]] })
