// ---------------------------------------------------------------- s67–s71: stage two — people rate the answers
// A) s67–s68 you ask the radio-machine a question in a speech bubble (WHAT SHOULD I COOK TONIGHT?); it just carries
//            on with more questions in its own bubbles (WHAT SHOULD I EAT? WHAT SHOULD I BUY?): you scratch your head.
// B) s69–s71 the machine offers two answer cards, A and B; two people rate them: thumbs-up stamps land on A, a
//            thumbs-down on B; a teal arrow pulls the machine's knobs toward A; plate: STAGE TWO.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, Cabinet, Mark, RDefs, RGrain, R, Tag, Workshop, cues, fadeIn, scene } from './kit'

const K = {
  model67: 's67:model', only67: 's67:only', helpful67: 's67:helpful', assistant67: 's67:assistant',
  ask68: 's68:ask', question68: 's68:question', carry68: 's68:carry', questions68: 's68:questions', internet68: 's68:internet',
  second69: 's69:second', stage69: 's69:stage',
  people70: 's70:people', rate70: 's70:rate', answers70: "s70:answers", trained70: 's70:trained', prefer70: 's70:prefer',
  reinforcement71: 's71:reinforcement', human71: 's71:human', feedback71: 's71:feedback', helpful71: 's71:helpful',
}
const Say: React.FC<{ x: number; y: number; text: string; o: number; w?: number; tail?: 'l' | 'r'; color?: string }> = ({ x, y, text, o, w = 520, tail = 'l', color = '#FFFFFF' }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <rect x={x - w / 2} y={y - 50} width={w} height={100} rx={24} fill={color} stroke={R.wallD} strokeWidth={4} />
    <path d={tail === 'l' ? `M${x - w / 2 + 50} ${y + 48} l-30 40 l70 -40 Z` : `M${x + w / 2 - 50} ${y + 48} l30 40 l-70 -40 Z`} fill={color} />
    <text x={x} y={y + 16} textAnchor="middle" fill={R.ink} style={{ font: '400 46px "Bebas Neue"', letterSpacing: 2 }}>{text}</text>
  </g>
)
const Thumb: React.FC<{ x: number; y: number; up: boolean; p: number }> = ({ x, y, up, p }) => p <= 0.01 ? null : (
  <g opacity={p} transform={`translate(${x} ${y}) scale(${lerp(1.6, 1, p)}) rotate(${up ? 0 : 180})`}>
    <circle r={46} fill={up ? R.green : R.red} />
    <path d="M-18 22 V-4 h10 l12 -26 q8 -4 10 6 l-4 16 h18 q10 2 8 12 l-6 20 q-2 6 -10 6 Z" fill="#FFFFFF" />
  </g>
)
const Feedback: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s69') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const pull = easeInOut(span(f, t.trained70 - 4, t.prefer70 + 10))
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        <Person f={f} who="hero" beats={[[0, 'talk', 'neutral'], [t.ask68, 'explain', 'smiling'], [t.carry68, 'scratchHead', 'thinking'], [t.internet68, 'shrug', 'worried']]} x={330} y={1050} s={0.85} />
        <Cabinet x={1380} y={940} s={0.95} knobs={[20, -40, 60, 0, -70, 30, 45, -20]} meter={0.5} name="BASE MODEL" o={on(f, t.model67 - 6, 10)} />
        <Tag x={1380} y={330} text="NOT AN ASSISTANT YET" size={44} bg={R.inkSoft} o={on(f, t.assistant67 - 2, 8) * (1 - on(f, t.ask68 - 6, 8))} />
        <Say x={720} y={360} text="WHAT SHOULD I COOK TONIGHT?" o={on(f, t.question68 - 4, 8)} w={600} />
        <Say x={780} y={540} text="WHAT SHOULD I EAT?" o={on(f, t.carry68 - 2, 8)} w={440} tail="r" color={R.tealLL} />
        <Say x={1500} y={330} text="WHAT SHOULD I BUY?" o={on(f, t.questions68 - 2, 8)} w={440} tail="r" color={R.tealLL} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Cabinet x={960} y={980} s={0.75} knobs={[20, -40, 60, 0, -70, 30, 45, -20].map((a, k) => a + pull * (k % 2 ? 12 : -12))} meter={lerp(0.5, 0.85, pull)} name="STAGE TWO" />
        {[['A', 640, true], ['B', 1280, false]].map(([l, x, good]) => <g key={String(l)} opacity={on(f, t.answers70 - 6, 10)}>
          <rect x={Number(x) - 170} y={330} width={340} height={260} rx={18} fill="#FFFDF5" stroke={good ? R.green : R.inkL} strokeWidth={5} />
          <text x={Number(x)} y={410} textAnchor="middle" fill={R.ink} style={{ font: '400 64px "Bebas Neue"' }}>{`ANSWER ${l}`}</text>
          {[0, 1, 2].map((q) => <rect key={q} x={Number(x) - 130} y={450 + q * 36} width={q === 2 ? 160 : 260} height={14} rx={7} fill="#CFC6B4" />)}
          <Thumb x={Number(x) + 150} y={340} up={Boolean(good)} p={on(f, t.rate70 + (good ? 0 : 8), 10)} />
        </g>)}
        <g opacity={on(f, t.people70 - 4, 10)}>
          <Person f={f} who="investorF" beats={[[0, 'idle', 'neutral'], [t.rate70, 'thumbsUp', 'smiling']]} x={250} y={1050} s={0.72} />
          <Person f={f} who="buyer" beats={[[0, 'idle', 'neutral'], [t.rate70 + 8, 'thumbsUp', 'smiling']]} x={1680} y={1050} s={0.72} />
        </g>
        <Arrow x1={760} y1={620} x2={900} y2={700} p={pull} color={R.teal} w={14} />
        <Tag x={960} y={250} text="PEOPLE RATE THE ANSWERS" size={40} bg={R.ink} o={on(f, t.rate70 - 2, 8) * (1 - on(f, t.reinforcement71 - 6, 8))} />
      </g>}
      <Headline f={f} lines={[[t.model67, 'ONLY GUESSING ISN’T HELPFUL', R.ink, 96], [t.second69, 'STAGE TWO', R.ink, 100], [t.reinforcement71, 'LEARNING FROM HUMAN FEEDBACK', R.tomato, 96]]} />
      <Mark f={f} at={(EXTRA['rk-feedback'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_FEEDBACK = makePiece('rk-feedback', 'Stage two: you ask the base-model radio a question (what should I cook tonight?) and it just carries on with more questions in its own bubbles (what should I eat? what should I buy?) while you scratch your head; then the machine offers answer A and answer B, two people rate them with a green thumbs-up stamp on A and a red thumbs-down on B, a teal arrow pulls its knobs toward A: learning from human feedback', {
  mood: 'light', Component: Feedback, beats: [...Object.values(K), ...(EXTRA['rk-feedback'] ?? [])],
  sfx: [['s70:rate', 'pop', 0.07], ['s71:feedback', 'chime', 0.06]] })
