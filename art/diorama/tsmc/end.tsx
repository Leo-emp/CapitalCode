// ---------------------------------------------------------------- s20–s21: the headlines vs the builder — and the loop.
// A) the clean-room night: a spotlight and a newspaper front page NVIDIA! with camera flashes on the left; on "TSMC builds"
//    the light swings to the white fab on its island, a glowing chip rising out of it; little hands from every side reach
//    for the chip (everyone is fighting over it). B) the loop: you again with the phone, the same question bubble and the
//    mint answer; a glowing line runs down to a chip stamped MADE IN TAIWAN.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { CleanRoom, Vig, Headline, Label, Fab, Island, Chip, Glint, win, CX, FLOOR, WHITE, MINT, VIOLET, GOLD, NV, CORAL, NAVYI, SILVER, TXT } from './kit'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s20 = c('s20'), nv = c('s20:nvidia'), headlines = c('s20:headlines'), but = c('s20:but'), tsmc = c('s20:tsmc'), builds = c('s20:builds'), thing = c('s20:thing'), everyone = c('s20:everyone'), fighting = c('s20:fighting')
  const next = c('s21:next'), type = c('s21:type'), question = c('s21:question'), chatbot = c('s21:chatbot'), remember = c('s21:remember'), answer = c('s21:answer'), chip = c('s21:chip'), almost = c('s21:almost'), made = c('s21:made'), taiwan = c('s21:taiwan')

  const A = win(f, s20 - 2, next - 4), B = on(f, next - 4, 8)
  const swing = on(f, but, 16)
  const you: Beat[] = [[next - 4, 'phone', 'neutral'], [answer, 'phone', 'smiling'], [taiwan, 'point', 'smiling']]
  return (
    <g>
      <CleanRoom f={f} id="ts-end" />
      {A > 0.001 && <g opacity={A}>
        {/* # spotlight that swings from the newspaper to the fab */}
        <path d={`M${lerp(260, 620, swing) - 70} 180 L${lerp(260, 620, swing) + 70} 180 L${lerp(260, 620, swing) + 320} ${FLOOR} L${lerp(260, 620, swing) - 320} ${FLOOR} Z`} fill={GOLD} opacity={0.16} />
        <g opacity={1 - 0.55 * swing} transform={`translate(260 760) rotate(-6) scale(${pop(f, s20 - 2)})`}>
          <rect x={-190} y={-250} width={380} height={500} rx={8} fill="#F4F1EA" />
          <text y={-180} textAnchor="middle" fill={NAVYI} style={TXT(40, 4)}>THE DAILY TECH</text>
          <rect x={-170} y={-160} width={340} height={4} fill={NAVYI} />
          <text y={-60} textAnchor="middle" fill={NAVYI} style={TXT(110)}>{f >= nv ? 'NVIDIA!' : ''}</text>
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-170} y={0 + k * 36} width={k % 2 ? 260 : 340} height={14} rx={7} fill="#9AA3B8" />)}
        </g>
        {f >= headlines && f < but + 10 && [0, 1, 2].map((k) => ((Math.floor(f / 5) + k) % 3 === 0) && <circle key={k} cx={120 + k * 140} cy={1080} r={40} fill={WHITE} opacity={0.8} />)}
        <g opacity={on(f, tsmc - 4, 8)}>
          <Island x={680} y={FLOOR - 40} s={0.75} f={f} />
          <Fab x={680} y={FLOOR - 90} s={0.62} f={f} lit={on(f, builds, 20)} />
          <Chip x={680} y={lerp(FLOOR - 300, 640, on(f, builds, 20))} s={0.6 * pop(f, builds)} o={on(f, builds, 6)} glow={1} f={f} />
          {[0, 1, 2, 3].map((k) => { const ang = [-150, -30, 200, -10][k], r = lerp(340, 170, on(f, everyone + k * 3, 14)) * (1 + 0.05 * Math.sin(f / 4 + k))
            const hx = 680 + Math.cos((ang * Math.PI) / 180) * r, hy = 640 + Math.sin((ang * Math.PI) / 180) * r * 0.8
            return <g key={k} opacity={on(f, everyone + k * 3, 6)} transform={`translate(${hx} ${hy}) rotate(${ang + 90})`}><path d="M-16 60 L-16 -10 Q-16 -30 0 -30 Q16 -30 16 -10 L16 60 Z" fill={['#E8B98F', '#C99067', '#F2CBA4', '#8D5B3A'][k]} stroke="#6E4A2E" strokeWidth={3} /></g> })}
        </g>
        <g opacity={on(f, fighting, 6)}><Label x={680} y={460} t="EVERYONE WANTS IT" col={CORAL} size={48} s={pop(f, fighting)} /></g>
        <Glint f={f} at={thing} x={680} y={640} col={MINT} />
      </g>}
      {/* # B) the loop */}
      {B > 0.001 && <g opacity={B}>
        <Person f={f} who="investorF" beats={you} x={220} y={FLOOR} s={0.78} />
        <g opacity={on(f, question - 4, 6)} transform={`translate(560 ${lerp(760, 560, on(f, question - 4, 14))}) scale(${pop(f, question - 4)})`}>
          <rect x={-250} y={-70} width={500} height={140} rx={40} fill={WHITE} /><path d="M-200 60 L-240 110 L-150 66 Z" fill={WHITE} />
          <text y={18} textAnchor="middle" fill={NAVYI} style={{ font: '600 40px Inter' }}>How do planes fly?</text>
        </g>
        <g opacity={on(f, answer, 6)} transform={`translate(640 760) scale(${pop(f, answer)})`}>
          <rect x={-260} y={-80} width={520} height={160} rx={40} fill={MINT} />
          {[0, 1, 2].map((k) => <rect key={k} x={-210} y={-44 + k * 36} width={k === 2 ? 240 : 420} height={16} rx={8} fill={NAVYI} opacity={0.6} />)}
        </g>
        <path d={`M640 850 L640 ${lerp(850, 960, on(f, chip - 4, 10))}`} stroke={MINT} strokeWidth={6} strokeDasharray="10 10" opacity={on(f, chip - 4, 6)} />
        <Chip x={640} y={1090} s={0.62 * pop(f, chip - 4)} o={on(f, chip - 4, 6)} glow={on(f, made, 8)} f={f} />
        <g opacity={on(f, made - 2, 6)} transform={`translate(640 1090) rotate(-8) scale(${pop(f, made - 2)})`}>
          <rect x={-190} y={-44} width={380} height={88} rx={10} fill={NAVYI} stroke={CORAL} strokeWidth={6} />
          <text y={22} textAnchor="middle" fill={WHITE} style={TXT(56, 3)}>{f >= taiwan ? 'MADE IN TAIWAN' : 'MADE IN…'}</text>
        </g>
        <Glint f={f} at={type} x={300} y={600} col={MINT} />
        <Glint f={f} at={chatbot} x={780} y={480} col={VIOLET} />
        <Glint f={f} at={almost} x={840} y={1000} col={GOLD} />
      </g>}
      <Vig id="ts-end" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s20, 'NVIDIA GETS THE HEADLINES', WHITE, 88], [but, 'TSMC BUILDS IT', CORAL, 112], [remember, 'REMEMBER…', WHITE, 120], [made, 'MADE IN TAIWAN', MINT, 116]]} />
    </g>
  )
}

export const TS_END = makePiece('ts-end', 'The ending in the clean-room night: a gold spotlight on a newspaper front page NVIDIA! with camera flashes, then the light swings to the white TSMC fab on its green TAIWAN island as a glowing chip rises out of it and four hands reach for it from every side (EVERYONE WANTS IT); then the loop: you with your phone, the same How do planes fly? bubble and the mint answer, a dashed mint line down to a glowing chip stamped MADE IN TAIWAN.', {
  canvas: 'tall', mood: 'dark', Component: End,
  beats: ["s20", "s20:nvidia", "s20:headlines", "s20:but", "s20:tsmc", "s20:builds", "s20:thing", "s20:everyone", "s20:fighting", "s21:next", "s21:type", "s21:question", "s21:chatbot", "s21:remember", "s21:answer", "s21:chip", "s21:almost", "s21:made", "s21:taiwan"],
  sfx: [['s20:headlines', 'click', 0.2], ['s20:builds', 'riser', 0.15], ['s21:answer', 'pop', 0.2], ['s21:taiwan', 'thud', 0.25]] })
