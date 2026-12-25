// ---------------------------------------------------------------- s19–s20: the waiting list is part of the product — loop.
// A) the night showroom: a toolbox with a wrench reaching for a WAITING LIST scroll gets a cross (not a problem to fix);
//    then the scroll is tied into a big red bow on top of a gift box with the red car inside (part of what you're buying).
// B) the loop: you walk in with the money bag again, the dealer raises a hand, the hourglass turns — and a gold THE PLAN
//    stamp lands, while BAD SERVICE gets crossed out.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, hand, type Beat } from '../aimoney/common'
import { Showroom, Vig, Headline, Tag, Car, Desk, Hourglass, Cross, Glint, win, CX, FLOOR, WHITE, RED, RED2, YEL, INK, STONE, TERRA2, GREY2, TXT } from './kit'

const End: React.FC<PieceProps> = ({ f, c }) => {
  const s19 = c('s19'), waiting = c('s19:waiting'), list = c('s19:list'), problem = c('s19:problem'), trying = c('s19:trying'), fix = c('s19:fix'), part = c('s19:part'), buying = c('s19:buying')
  const s20 = c('s20'), dealer = c('s20:dealer'), tells = c('s20:tells'), wait = c('s20:wait'), not = c('s20:not'), bad = c('s20:bad'), service = c('s20:service'), plan = c('s20:plan')

  const A = win(f, s19 - 2, s20 - 4), B = on(f, s20 - 4, 8)
  const gift = on(f, part - 4, 14)
  const yx = lerp(-80, 220, on(f, s20 - 4, 26))
  const you: Beat[] = [[s20 - 4, 'walkA', 'smiling', 'walkB', 10], [tells, 'holdUp', 'smiling'], [wait, 'think', 'thinking'], [plan, 'thumbsUp', 'smiling']]
  const hp = hand(f, you, yx, FLOOR, 0.74)
  const dl: Beat[] = [[s20 - 4, 'idle', 'smiling'], [wait, 'stop', 'smiling'], [plan, 'confident', 'smug']]
  return (
    <g>
      <Showroom f={f} id="fe-end" spot={CX} />
      {A > 0.001 && <g opacity={A}>
        {/* # the waiting-list scroll */}
        <g transform={`translate(${lerp(CX, CX, gift)} ${lerp(660, 470, gift)}) scale(${lerp(1, 0.6, gift) * pop(f, waiting - 4)})`} opacity={on(f, waiting - 4, 6)}>
          <rect x={-200} y={-90} width={400} height={180} rx={10} fill={STONE} stroke={TERRA2} strokeWidth={5} />
          <text y={-20} textAnchor="middle" fill={INK} style={TXT(56, 3)}>WAITING LIST</text>
          {[0, 1].map((k) => <rect key={k} x={-150} y={20 + k * 30} width={k ? 200 : 300} height={12} rx={6} fill={INK} opacity={0.3} />)}
        </g>
        {/* # a wrench tries to fix it — crossed */}
        <g opacity={on(f, trying - 4, 6) * (1 - on(f, part - 4, 8))} transform={`translate(${lerp(900, 760, on(f, trying - 4, 14))} 880) rotate(-40)`}>
          <rect x={-18} y={-40} width={36} height={220} rx={10} fill={GREY2} /><path d="M-60 -100 Q-70 -150 -26 -168 L-26 -116 L26 -116 L26 -168 Q70 -150 60 -100 Q44 -50 0 -50 Q-44 -50 -60 -100 Z" fill="#C9CED8" stroke={GREY2} strokeWidth={5} />
        </g>
        <g opacity={on(f, fix, 6) * (1 - on(f, part - 4, 8))}><Cross x={760} y={880} s={1.1} /></g>
        <g opacity={on(f, problem, 6) * (1 - on(f, part - 4, 6))}><Tag x={300} y={900} t="A PROBLEM?" col={RED2} size={52} s={pop(f, problem)} /></g>
        {/* # the gift box: the car + the waiting list as its bow */}
        <g opacity={gift}>
          <Car x={CX} y={FLOOR - 40} s={0.9} />
          <rect x={CX - 330} y={FLOOR - 300} width={660} height={300} rx={14} fill={RED} opacity={0.18} stroke={RED} strokeWidth={6} />
          <rect x={CX - 20} y={FLOOR - 300} width={40} height={300} fill={YEL} opacity={0.8} />
          <path d={`M${CX} ${FLOOR - 300} q-120 -110 -160 -20 q60 30 160 20 q120 -110 160 -20 q-60 30 -160 20 Z`} fill={YEL} stroke="#B98A12" strokeWidth={4} />
        </g>
        <g opacity={on(f, buying, 6)}><Tag x={CX} y={780} t="PART OF WHAT YOU BUY" col={YEL} tc={INK} size={50} s={pop(f, buying)} /></g>
        <Glint f={f} at={list} x={CX + 200} y={600} col={WHITE} />
      </g>}
      {/* # B) the loop: told to wait — that's the plan */}
      {B > 0.001 && <g opacity={B}>
        <Car x={620} y={FLOOR - 10} s={0.9} shine={on(f, plan, 20)} />
        <g><Person f={f} who="owner" beats={dl} x={860} y={FLOOR - 230} s={0.5} /><Desk x={860} y={FLOOR - 200} s={0.55} /></g>
        <Person f={f} who="investorF" beats={you} x={yx} y={FLOOR} s={0.74} />
        <g opacity={on(f, dealer, 6)} transform={`translate(${hp.x} ${hp.y - 40}) scale(0.8)`}>
          <path d="M-60 0 Q-80 -90 -26 -116 L26 -116 Q80 -90 60 0 Z" fill={YEL} stroke="#B98A12" strokeWidth={5} /><text y={-38} textAnchor="middle" fill="#7A5A08" style={TXT(56)}>€</text>
        </g>
        <Hourglass x={860} y={720} s={0.6 * pop(f, wait - 2)} o={on(f, wait - 2, 6)} f={f} t={span(f, wait, plan + 30)} />
        <g opacity={on(f, bad - 2, 6) * (1 - on(f, plan, 6))}><Tag x={CX} y={560} t="BAD SERVICE" col="#3A3A42" size={56} s={pop(f, bad - 2)} /><g opacity={on(f, service, 6)}><Cross x={CX} y={560} s={0.8} /></g></g>
        <g opacity={on(f, plan, 6)} transform={`translate(${CX} 560) rotate(-8) scale(${pop(f, plan)})`}>
          <rect x={-240} y={-64} width={480} height={128} rx={14} fill="none" stroke={YEL} strokeWidth={10} /><text y={32} textAnchor="middle" fill={YEL} style={TXT(96, 6)}>THE PLAN</text>
        </g>
        <Glint f={f} at={not} x={CX + 220} y={480} col={WHITE} />
      </g>}
      <Vig id="fe-end" k={0.3} />
      <Headline f={f} ink={WHITE} lines={[[s19, 'THE WAITING LIST…', WHITE, 110], [part, '…IS THE PRODUCT', YEL, 110], [s20, 'TOLD TO WAIT?', WHITE, 120]]} />
    </g>
  )
}

export const FE_END = makePiece('fe-end', 'The ending in the night showroom: a cream WAITING LIST scroll with a silver wrench reaching for it that gets a red cross (A PROBLEM?), then the scroll shrinks into a yellow bow on a red-outlined gift box holding the red car (PART OF WHAT YOU BUY); then the loop: you walk in again with the € money bag, the dealer behind the DEALER desk raises a hand, the hourglass turns, BAD SERVICE gets a cross and a gold THE PLAN stamp lands.', {
  canvas: 'tall', mood: 'dark', Component: End,
  beats: ["s19", "s19:waiting", "s19:list", "s19:problem", "s19:trying", "s19:fix", "s19:part", "s19:buying", "s20", "s20:dealer", "s20:tells", "s20:wait", "s20:not", "s20:bad", "s20:service", "s20:plan"],
  sfx: [['s19:fix', 'thud', 0.2], ['s19:part', 'chime', 0.2], ['s20:wait', 'tick', 0.2], ['s20:plan', 'thud', 0.3]] })
