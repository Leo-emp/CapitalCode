// ---------------------------------------------------------------- s27–s33: what Anthropic makes — a language model, step one
// A) s27–s29  the lantern (Claude) lights on a desk; letter tiles stream into it on "reads" and out of it as a written
//             line on "writes" (LARGE LANGUAGE MODEL); on "three steps" three small stations appear: books, a rating
//             card, a rulebook.
// B) s30–s32  step one, the library: a shelf fills with books and code pages; a word strip THE CAT SAT ON THE ___;
//             the blank fills with MAT on "mat" with a tick; a counter spins on "repeat"; subject badges circle on
//             "subject"; puzzle pieces (grammar, facts, ideas) snap together on "together".
// C) s33      it only continues text: you ask "Can you help me?" and it keeps rolling out a strip "…and the…and…";
//             a dashed, empty HELPER badge on "assistant".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { BB, Book, Bubble, Check, Cut, Day, Defs, Desk, G, Grain, IN, K, Lantern, Mark, Room, Shelf, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  claude27: 's27:claude', one27: 's27:one',
  large28: 's28:large', model28: 's28:model', reads28: 's28:reads', writes28: 's28:writes',
  three29: 's29:three', steps29: 's29:steps',
  step30: 's30:step', huge30: 's30:huge', text30: 's30:text', code30: 's30:code', learns30: 's30:learns', guessing30: 's30:guessing', next30: 's30:next', piece30: 's30:piece', over30: 's30:over#2',
  give31: 's31:give', cat31: 's31:cat', sat31: 's31:sat', on31: 's31:on', mat31: 's31:mat', guess31: 's31:guess',
  repeat32: 's32:repeat', enormous32: 's32:enormous', subject32: 's32:subject', grammar32: 's32:grammar', facts32: 's32:facts', ideas32: 's32:ideas', together32: 's32:together',
  point33: 's33:point', continue33: 's33:continue', helpful33: 's33:helpful', assistant33: 's33:assistant', yet33: 's33:yet',
}
const EXTRA: string[] = ["s30:program","s32:almost"]

// # a paper letter tile
const Tile: React.FC<{ x: number; y: number; ch: string; o?: number; s?: number; color?: string }> = ({ x, y, ch, o = 1, s = 1, color = K.paperL }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Cut d={3}><rect x={-30} y={-34} width={60} height={68} rx={10} fill={color} /></Cut><text y={16} textAnchor="middle" fill={K.ink} style={BB(46)}>{ch}</text></g>
)
// # a word card in the sentence strip
const Word: React.FC<{ x: number; y: number; w: string; o?: number; color?: string; blank?: boolean }> = ({ x, y, w, o = 1, color = K.paperL, blank }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${0.9 + 0.1 * o})`}><Cut d={5}><rect x={-110} y={-56} width={220} height={112} rx={18} fill={color} /></Cut>
    {blank ? <rect x={-70} y={20} width={140} height={10} rx={5} fill={K.ink2} /> : <text y={22} textAnchor="middle" fill={K.ink} style={BB(72)}>{w}</text>}</g>
)
// # a puzzle piece
const Puzzle: React.FC<{ x: number; y: number; color: string; label: string; o?: number; r?: number }> = ({ x, y, color, label, o = 1, r = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r})`}><Cut d={6}><path d="M-110 -110 L-20 -110 Q-20 -150 10 -150 Q40 -150 40 -110 L110 -110 L110 -20 Q150 -20 150 10 Q150 40 110 40 L110 110 L-110 110 Z" fill={color} /></Cut><text y={14} textAnchor="middle" fill="#fff" style={BB(44)}>{label}</text></g>
)

const Make1: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s30') - 4, BC = c('s33') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const sent = ['THE', 'CAT', 'SAT', 'ON', 'THE']
  const sentAt = [t.give31, t.cat31, t.sat31, t.on31, t.on31 + 6]
  const together = easeInOut(span(f, t.together32 - 8, t.together32 + 10))
  const strip = span(f, t.continue33 - 10, t.yet33 + 30)
  return (
    <g>
      <Defs />
      {/* ---------------- A) a program that reads and writes language ---------------- */}
      {A > 0 && <g opacity={A}>
        <Room wall="#F2E7D4" />
        <Desk x={960} y={760} w={760} />
        <Lantern x={960} y={520} s={lerp(1.05, 0.8, on(f, t.three29 - 4, 12))} f={f} glow={on(f, t.claude27 - 4, 14)} />
        {'HELLO'.split('').map((ch, k) => { const p = span(f, t.reads28 - 10 + k * 3, t.reads28 + 14 + k * 3); return p > 0 && p < 1 && <Tile key={k} x={lerp(160, 820, easeInOut(p))} y={lerp(400 + k * 30, 520, p)} ch={ch} o={1 - span(f, t.reads28 + 8 + k * 3, t.reads28 + 14 + k * 3)} /> })}
        <g opacity={on(f, t.writes28 - 2, 8) * (1 - on(f, t.three29 - 4, 8))}>{'HI THERE'.split('').map((ch, k) => ch !== ' ' && <Tile key={k} x={1170 + k * 72} y={520} ch={ch} o={on(f, t.writes28 - 2 + k * 2, 6)} color={K.goldL} />)}</g>
        <Tag x={960} y={870} text="A LARGE LANGUAGE MODEL" size={50} bg={K.terra} o={on(f, t.model28 - 2, 8) * (1 - on(f, t.three29 - 4, 8))} />
        {[0, 1, 2].map((k) => { const o = on(f, t.three29 + k * 4, 8); return o > 0.01 && <g key={k} transform={`translate(${[360, 1560, 1560][k]} ${[560, 380, 700][k]}) scale(${pop(f, t.three29 + k * 4, 12)})`} opacity={o}>
          <Cut d={6}><circle r={120} fill={[K.sky, K.goldL, K.terraL][k]} /></Cut>
          {k === 0 && <g transform="translate(0 60)">{[-40, 0, 40].map((d, j) => <Book key={d} x={d} y={0} w={36} h={120} color={[K.terra, K.sage, K.navyL][j]} />)}</g>}
          {k === 1 && <g><rect x={-60} y={-70} width={120} height={140} rx={12} fill={K.paperL} /><path d="M-30 -10 L-30 30 L30 30 L30 -10 L10 -10 L10 -50 Q0 -60 -10 -50 L-10 -10 Z" fill={K.green} /></g>}
          {k === 2 && <g><rect x={-80} y={-60} width={160} height={120} rx={10} fill={K.paperL} /><rect x={-4} y={-60} width={8} height={120} fill={K.paper3} />{[0, 1, 2].map((j) => <rect key={j} x={-64} y={-34 + j * 28} width={50} height={8} rx={4} fill={K.terra} />)}</g>}
          <text y={160} textAnchor="middle" fill={K.ink} style={BB(52)}>{`STEP ${k + 1}`}</text>
        </g> })}
      </g>}

      {/* ---------------- B) step one: guess the next word, again and again ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Room wall="#EFE4D0" window={false} />
        <Shelf x={90} y={G - 10} w={520} rows={3} fill={span(f, t.huge30 - 6, t.code30 + 10)} o={on(f, AB, 8)} />
        <g opacity={on(f, t.code30 - 2, 8)}>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${720 + k * 26} ${780 - k * 22}) rotate(${-8 + k * 6})`}><Cut d={4}><rect x={-80} y={-100} width={160} height={200} rx={10} fill={K.navy} /></Cut>{[0, 1, 2, 3].map((j) => <rect key={j} x={-60 + (j % 2) * 20} y={-70 + j * 36} width={90} height={12} rx={6} fill={[K.gold, K.sage, K.terraL, K.sky][j]} />)}</g>)}</g>
        <Lantern x={1640} y={600} s={0.6} f={f} glow={0.5 + 0.5 * Math.abs(Math.sin(f / 10))} />
        {/* # the sentence strip: first the abstract next-word idea, then the cat example */}
        <g opacity={on(f, t.guessing30 - 2, 8) * (1 - on(f, t.give31 - 4, 8))}>
          {['ONCE', 'UPON', 'A'].map((w, k) => <Word key={k} x={760 + k * 240} y={340} w={w} o={on(f, t.guessing30 + k * 3, 6)} />)}
          <Word x={1480} y={340} w="?" blank o={on(f, t.next30 - 2, 6)} color={K.goldL} />
          <g opacity={on(f, t.piece30 - 2, 8)}><Word x={1480} y={340} w="TI-" color={K.goldL} /></g>
        </g>
        {f >= t.give31 - 8 && <g opacity={on(f, t.give31 - 4, 8) * (1 - on(f, t.repeat32 - 4, 8))}>
          {sent.map((w, k) => <Word key={k} x={560 + k * 230} y={340} w={w} o={on(f, sentAt[k] - 2, 6)} />)}
          <Word x={1710} y={340} w="" blank o={on(f, t.on31 + 6, 6) * (1 - on(f, t.mat31 - 2, 4))} color={K.goldL} />
          <Word x={1710} y={340} w="MAT" o={on(f, t.mat31 - 2, 6)} color={K.greenL} />
          <Check x={1710} y={200} s={0.7} p={on(f, t.guess31 - 4, 10)} />
        </g>}
        {f >= t.repeat32 - 8 && <g opacity={on(f, t.repeat32 - 4, 8)}>
          <g transform="translate(1180 330)" opacity={1 - on(f, t.grammar32 - 6, 8)}>
            <Cut d={6}><rect x={-300} y={-80} width={600} height={160} rx={24} fill={K.ink} /></Cut>
            <g transform={`translate(-200 0) rotate(${f * 6})`}><circle r={52} fill="none" stroke={K.gold} strokeWidth={12} strokeDasharray="240 90" /><path d="M40 -46 L70 -20 L30 -10 Z" fill={K.gold} /></g><text x={60} y={30} textAnchor="middle" fill={K.gold} style={BB(84, 4)}>AGAIN &amp; AGAIN</text>
          </g>
          {['SCIENCE', 'HISTORY', 'MATHS', 'COOKING', 'LAW', 'MUSIC'].map((w, k) => { const a = (k / 6) * Math.PI * 2 + f / 40; return <Tag key={k} x={1180 + Math.cos(a) * 420} y={600 + Math.sin(a) * 150} text={w} size={38} bg={[K.sky, K.terra, K.sage, K.gold, K.plum, K.navyL][k]} color={k === 3 ? K.ink : '#fff'} o={on(f, t.subject32 - 6 + k * 2, 6) * (1 - on(f, t.grammar32 - 6, 8))} /> })}
          {f >= t.grammar32 - 10 && <g opacity={on(f, t.grammar32 - 6, 8)}>
            <Puzzle x={lerp(800, 1040, together)} y={lerp(380, 520, together)} color={K.terra} label="GRAMMAR" o={on(f, t.grammar32 - 2, 6)} r={lerp(-12, 0, together)} />
            <Puzzle x={lerp(1560, 1260, together)} y={lerp(360, 520, together)} color={K.sage} label="FACTS" o={on(f, t.facts32 - 2, 6)} r={lerp(14, 0, together)} />
            <Puzzle x={lerp(1180, 1150, together)} y={lerp(820, 740, together)} color={K.navyL} label="IDEAS" o={on(f, t.ideas32 - 2, 6)} r={lerp(-8, 0, together)} />
          </g>}
        </g>}
      </g>}

      {/* ---------------- C) it can only continue text — not a helper yet ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} hills />
        <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.continue33 - 20, 'talk', 'smiling'], [t.helpful33, 'facepalm', 'worried'], [t.yet33, 'shrug', 'thinking']]} x={380} y={1045} s={0.78} />
        <Bubble x={560} y={420} w={420} text="Can you help me?" size={40} side="l" o={on(f, t.point33 - 4, 8)} fill={K.skyL} />
        <Lantern x={1180} y={560} s={0.7} f={f} />
        <g opacity={on(f, t.continue33 - 6, 8)}>
          <rect x={1340} y={490} width={lerp(0, 520, strip)} height={130} fill={K.paperL} />
          {Array.from({ length: Math.floor(strip * 5) }, (_, k) => <text key={k} x={1360 + k * 110} y={570} fill={K.ink2} style={IN(36, 600)}>{['…and', 'the', 'cat', 'and', 'the'][k]}</text>)}
        </g>
        <g transform="translate(1180 880)" opacity={on(f, t.assistant33 - 4, 8)}><rect x={-200} y={-50} width={400} height={100} rx={50} fill="none" stroke={K.inkL} strokeWidth={6} strokeDasharray="18 12" /><text y={18} textAnchor="middle" fill={K.inkL} style={BB(54, 4)}>HELPER?</text></g>
        <Tag x={1180} y={990} text="NOT YET" size={46} bg={K.red} o={on(f, t.yet33 - 2, 8)} />
      </g>}

      <Headline f={f} lines={[[t.claude27, 'CLAUDE', K.ink, 116], [t.step30, 'STEP 1: GUESS THE NEXT WORD', K.ink, 92], [t.repeat32, 'AGAIN AND AGAIN', K.ink, 100], [t.point33, 'ONLY CONTINUES TEXT', K.ink, 100]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_MAKE1 = makePiece('an-make1', 'What it makes: the Claude lantern lights on a desk; letter tiles stream into it and a written line comes out (A LARGE LANGUAGE MODEL); three step stations pop up (books, a rating card, a rulebook); step one in a library: a shelf fills with books and code pages, a word strip ONCE UPON A ___, then THE CAT SAT ON THE ___ fills with MAT and a tick; a counter spins up to billions while subject badges circle; GRAMMAR, FACTS and IDEAS puzzle pieces snap together; you ask "Can you help me?" and the lantern just keeps rolling out text, an empty dashed HELPER? badge, NOT YET', {
  mood: 'light', Component: Make1, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s31:mat', 'ding', 0.1], ['s32:together', 'click', 0.1]] })
