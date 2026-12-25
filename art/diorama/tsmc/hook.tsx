// ---------------------------------------------------------------- s1–s4: the hook — the chip behind your chatbot answer.
// A) the clean-room night: you hold a phone; a chat bubble with your question floats up, three dots, then the answer
//    bubble pops in. B) a glowing line runs from the phone to a server rack in a data center; a chip slides out of the rack
//    and grows big in the middle; a stamp on it reads MADE BY: ? and a ring narrows on it — ONE COMPANY. C) you scratch your
//    head; the chip's lid reads NVIDIA? — the famous name. D) a pencil draws the chip on a blue plan (NVIDIA DESIGNS); a
//    factory icon beside it gets a cross (IT DOESN'T MAKE THEM); three numbered wafers roll in.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { CleanRoom, Vig, Headline, Label, Chip, Rack, Plan, Cross, Wafer, Glint, win, CX, FLOOR, WHITE, MINT, VIOLET, GOLD, NV, CORAL, NAVYI, SILVER, SILVER2, TXT } from './kit'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const type = c('s1:type'), question = c('s1:question'), chatbot = c('s1:chatbot'), second = c('s1:second'), answer = c('s1:answer'), appears = c('s1:appears')
  const worked = c('s2:worked'), chip = c('s2:chip'), data = c('s2:data'), somewhere = c('s2:somewhere'), chip2 = c('s2:chip#2'), almost = c('s2:almost'), made = c('s2:made'), one = c('s2:one'), company = c('s2:company'), never = c('s2:never'), heard = c('s2:heard')
  const thinking = c('s3:thinking'), nvidia = c('s3:nvidia'), famous = c('s3:famous'), right = c('s3:right')
  const twist = c('s4:twist'), nv4 = c('s4:nvidia'), designs = c('s4:designs'), doesnt = c("s4:doesn't"), make = c('s4:make'), who = c('s4:who'), three = c('s4:three'), steps = c('s4:steps')

  const A = win(f, 0, worked - 2), B = win(f, worked - 2, twist - 2), D = on(f, twist - 2, 8)
  const you: Beat[] = [[0, 'phone', 'neutral'], [appears, 'phone', 'smiling'], [thinking, 'scratchHead', 'thinking'], [famous, 'shrug', 'thinking']]
  const hp = hand(f, you, 220, FLOOR, 0.78)
  const grow = on(f, chip2 - 6, 18)
  const cx = lerp(760, CX + 80, grow), cy = lerp(FLOOR - 330, 700, grow), cs = lerp(0.3, 1.25, grow)
  return (
    <g>
      <CleanRoom f={f} id="ts-hook" />
      {/* # A) the question and the answer */}
      {A > 0.001 && <g opacity={A}>
        <Person f={f} who="investorF" beats={you} x={220} y={FLOOR} s={0.78} />
        <g opacity={on(f, question - 2, 6)} transform={`translate(560 ${lerp(760, 600, on(f, question - 2, 14))}) scale(${pop(f, question - 2)})`}>
          <rect x={-250} y={-70} width={500} height={140} rx={40} fill={WHITE} /><path d="M-200 60 L-240 110 L-150 66 Z" fill={WHITE} />
          <text y={18} textAnchor="middle" fill={NAVYI} style={{ font: '600 40px Inter' }}>How do planes fly?</text>
        </g>
        <g opacity={on(f, second - 4, 6) * (1 - on(f, answer, 4))}>{[0, 1, 2].map((k) => <circle key={k} cx={640 + k * 40} cy={860} r={14} fill={MINT} opacity={0.4 + 0.6 * ((Math.floor(f / 6) + k) % 3 === 0 ? 1 : 0)} />)}</g>
        <g opacity={on(f, answer, 6)} transform={`translate(640 880) scale(${pop(f, answer)})`}>
          <rect x={-260} y={-90} width={520} height={180} rx={40} fill={MINT} /><path d="M200 80 L250 130 L150 86 Z" fill={MINT} />
          {[0, 1, 2].map((k) => <rect key={k} x={-210} y={-50 + k * 40} width={k === 2 ? 240 : 420} height={18} rx={9} fill={NAVYI} opacity={0.6 * on(f, appears + k * 4, 6)} />)}
        </g>
        <Glint f={f} at={type} x={hp.x} y={hp.y - 60} col={MINT} />
        <Glint f={f} at={chatbot} x={780} y={540} col={VIOLET} />
      </g>}
      {/* # B) the chip in the data center — made by one company */}
      {B > 0.001 && <g opacity={B}>
        <Rack x={760} y={FLOOR} s={0.85 * pop(f, data - 6)} o={on(f, data - 6, 6) * (1 - grow * 0.7)} f={f} />
        <path d={`M300 ${FLOOR - 420} Q520 ${FLOOR - 700} 700 ${FLOOR - 520}`} fill="none" stroke={MINT} strokeWidth={6} strokeDasharray="10 14" strokeDashoffset={-f * 3} opacity={on(f, worked, 8) * (1 - grow)} />
        <Person f={f} who="investorF" beats={you} x={220} y={FLOOR} s={0.78} o={1 - grow} />
        <g opacity={on(f, chip - 4, 6)}><Chip x={cx} y={cy} s={cs * pop(f, chip - 4)} glow={on(f, chip2, 10)} f={f} label={f >= nvidia ? 'NVIDIA?' : undefined} /></g>
        <g opacity={on(f, made, 6) * (1 - on(f, nvidia, 6))} transform={`translate(${CX + 80} ${990}) rotate(-6) scale(${pop(f, made)})`}>
          <rect x={-200} y={-50} width={400} height={100} rx={12} fill="none" stroke={CORAL} strokeWidth={8} /><text y={22} textAnchor="middle" fill={CORAL} style={TXT(64, 3)}>MADE BY: ?</text>
        </g>
        <g opacity={on(f, one, 6) * (1 - on(f, thinking, 6))}><circle cx={CX + 80} cy={700} r={lerp(400, 230, on(f, one, 14))} fill="none" stroke={GOLD} strokeWidth={8} /><Label x={CX + 80} y={1090} t="ONE COMPANY" col={GOLD} tc={NAVYI} size={54} s={pop(f, company)} /></g>
        <g opacity={on(f, never, 6) * (1 - on(f, thinking, 6))}><Label x={CX + 80} y={1180} t="NEVER HEARD OF IT" col={VIOLET} size={40} s={pop(f, heard)} /></g>
        <g opacity={on(f, thinking - 2, 8)}><Person f={f} who="investorF" beats={you} x={200} y={FLOOR} s={0.72} /></g>
        <g opacity={on(f, famous, 6)}><Label x={CX + 80} y={1000} t="THE FAMOUS ONE" col={NV} tc={NAVYI} size={48} s={pop(f, famous)} /></g>
        <Glint f={f} at={somewhere} x={820} y={FLOOR - 600} col={MINT} />
        <Glint f={f} at={almost} x={CX + 200} y={560} col={WHITE} />
        <Glint f={f} at={right} x={CX + 200} y={600} col={NV} />
      </g>}
      {/* # D) designs, doesn't make — three steps */}
      {D > 0.001 && <g opacity={D}>
        <g opacity={1 - on(f, who, 8)}>
          <Plan x={300} y={720} s={1.0 * pop(f, designs - 4)} o={on(f, designs - 4, 6)} title="NVIDIA DESIGNS" draw={span(f, designs, chips(f, c) + 10)} />
          <g opacity={on(f, doesnt - 4, 6)} transform={`translate(740 820) scale(${pop(f, doesnt - 4)})`}>
            <rect x={-150} y={-100} width={300} height={200} rx={10} fill={SILVER} stroke={SILVER2} strokeWidth={5} />
            <rect x={-110} y={-180} width={50} height={90} fill={SILVER2} /><rect x={20} y={-160} width={50} height={70} fill={SILVER2} />
            <text y={30} textAnchor="middle" fill={NAVYI} style={TXT(48, 3)}>FACTORY</text>
            <g opacity={on(f, make, 6)}><Cross x={0} y={0} s={1.1} /></g>
          </g>
        </g>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 4, 6)} transform={`translate(${200 + k * 300} 760)`}>
          <Wafer x={0} y={0} r={110 * pop(f, three + k * 4)} f={f} rot={(f - three) * (1 + k)} />
          <text y={40} textAnchor="middle" fill={NAVYI} style={TXT(130)}>{k + 1}</text>
          <Glint f={f} at={steps + k * 3} x={80} y={-90} />
        </g>)}
        <Glint f={f} at={nv4} x={300} y={560} col={NV} />
      </g>}
      <Vig id="ts-hook" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[appears, 'THE ANSWER APPEARS…', WHITE, 100], [chip, 'ON A CHIP', MINT, 120], [made, 'MADE BY ONE COMPANY', WHITE, 96], [nvidia, 'NVIDIA?', NV, 130], [twist, 'THE TWIST', GOLD, 120], [who, 'WHO MAKES THEM?', WHITE, 104]]} />
    </g>
  )
}
// # the frame of "chips" in s4 (drawing ends there)
const chips = (_f: number, c: (k: string) => number) => c('s4:chips')

export const TS_HOOK = makePiece('ts-hook', 'Hook in a deep indigo clean-room night with mint light strips: you hold your phone, a white chat bubble How do planes fly? floats up, three mint dots, then a mint answer bubble fills with lines; a mint dashed line runs from the phone to a blinking server rack and a glowing chip with gold pins slides out and grows big in the middle, a coral MADE BY: ? stamp and a gold ring narrowing on it (ONE COMPANY, NEVER HEARD OF IT); you scratch your head as the chip lid reads NVIDIA? (THE FAMOUS ONE); a blue NVIDIA DESIGNS plan is drawn line by line beside a silver FACTORY that gets a coral cross; three iridescent spinning wafers numbered 1, 2, 3.', {
  canvas: 'tall', mood: 'dark', Component: Hook,
  beats: ["s1:type", "s1:question", "s1:chatbot", "s1:second", "s1:answer", "s1:appears", "s2:worked", "s2:chip", "s2:data", "s2:somewhere", "s2:chip#2", "s2:almost", "s2:made", "s2:one", "s2:company", "s2:never", "s2:heard", "s3:thinking", "s3:nvidia", "s3:famous", "s3:right", "s4:twist", "s4:nvidia", "s4:designs", "s4:doesn't", "s4:make", "s4:who", "s4:three", "s4:steps", "s4:chips"],
  sfx: [['s1:answer', 'pop', 0.25], ['s2:chip#2', 'whoosh', 0.2], ['s2:made', 'thud', 0.2], ['s4:make', 'thud', 0.2], ['s4:three', 'pop', 0.25]] })
