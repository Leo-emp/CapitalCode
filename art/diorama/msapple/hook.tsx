// ---------------------------------------------------------------- s1–s4: the hook — a rival's $150 million cheque.
// A) the candy 90s world: a rival in a blue MICROSOFT tag strides in and hands a giant $150,000,000 cheque to a worried
//    APPLE figure whose coin jar is running dry. B) the 1997 keynote stage: AUGUST 1997 on the giant screen; a figure tagged
//    BILL GATES appears on the screen, and BOO bubbles rise from the audience rows. C) you, thinking (rescue an enemy?), as
//    the MICROSOFT and APPLE tags glare at each other. D) the cheque flips: NOT THE MONEY? — three floppy disks numbered.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Person, type Beat } from '../aimoney/common'
import { Candy, Stage, Crowd, Vig, Headline, Chip, Cheque, Coin, Glint, win, CX, FLOOR, WHITE, BONDI, BONDI2, TANG, GRAPE, INK, INK2, RED, MSBLUE, SCREEN, GOLD, TXT } from './kit'

const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const imagine = c('s1:imagine'), rival = c('s1:rival'), hands = c('s1:hands'), n150 = c('s1:150'), running = c('s1:running'), money = c('s1:money')
  const august = c('s2:august'), microsoft = c('s2:microsoft'), apple = c('s2:apple')
  const bill = c('s2b:bill'), appeared = c('s2b:appeared'), giant = c('s2b:giant'), screen = c('s2b:screen'), announce = c('s2b:announce'), fans = c('s2b:fans'), crowd = c('s2b:crowd'), booed = c('s2b:booed')
  const thinking = c('s3:thinking'), why = c('s3:why'), rescue = c('s3:rescue'), enemy = c('s3:enemy')
  const twist = c('s4:twist'), money4 = c('s4:money'), important = c('s4:important'), part = c('s4:part'), three = c('s4:three'), steps = c('s4:steps')

  const A = win(f, 0, c('s2') - 4), B = win(f, c('s2') - 4, c('s3') - 4), Cc = win(f, c('s3') - 4, c('s4') - 2), D = on(f, c('s4') - 2, 8)
  const rx = lerp(1180, 740, on(f, rival - 4, 24))
  const giver: Beat[] = [[0, 'walkA', 'smug', 'walkB', 10], [hands - 2, 'offer', 'smiling']]
  const taker: Beat[] = [[0, 'nervous', 'worried'], [n150 + 6, 'receive', 'shocked'], [money, 'relief', 'smiling']]
  const jar = 1 - on(f, running, 20)
  const me: Beat[] = [[c('s3') - 4, 'think', 'thinking'], [rescue, 'shrug', 'thinking'], [enemy, 'scratchHead', 'thinking']]
  return (
    <g>
      {(B > 0.001 || D > 0.001) ? <Stage f={f} id="ms-hook" screen={1} /> : <Candy f={f} id="ms-hook2" />}
      {/* # A) a rival hands you $150M */}
      {A > 0.001 && <g opacity={A}>
        <Person f={f} who="investor" beats={giver} x={rx} y={FLOOR} s={0.78} />
        <g opacity={on(f, rival, 6)}><Chip x={rx} y={760} t="MICROSOFT" col={MSBLUE} size={42} /></g>
        <Person f={f} who="hero" beats={taker} x={220} y={FLOOR} s={0.78} o={on(f, imagine - 2, 6)} />
        <g opacity={on(f, imagine, 6)}><Chip x={220} y={760} t="APPLE" col={INK} size={42} /></g>
        {/* # a coin jar running dry */}
        <g transform={`translate(400 ${FLOOR})`} opacity={on(f, imagine, 6)}>
          <path d="M-60 0 L-70 -160 L70 -160 L60 0 Z" fill={WHITE} opacity={0.6} stroke={BONDI2} strokeWidth={5} />
          {Array.from({ length: Math.round(6 * jar) }, (_, k) => <ellipse key={k} cx={0} cy={-14 - k * 22} rx={44} ry={12} fill={GOLD} />)}
        </g>
        <Cheque x={lerp(rx - 100, 430, on(f, n150 - 4, 16))} y={lerp(820, 560, on(f, n150 - 4, 16))} s={0.8 * pop(f, hands - 4)} o={on(f, hands - 4, 6)} r={lerp(8, -4, on(f, n150, 16))} />
        <Glint f={f} at={money} x={400} y={FLOOR - 180} col={GOLD} />
        <Glint f={f} at={c('s1:just')} x={560} y={480} col={WHITE} />
        <g opacity={on(f, c('s1:just'), 6)}><Chip x={400} y={980} t="RUNNING DRY" col={RED} size={36} s={pop(f, c('s1:just'))} /></g>
      </g>}
      {/* # B) August 1997 — Gates on the giant screen, some fans boo */}
      {B > 0.001 && <g opacity={B}>
        <g transform={`translate(${CX} 640) scale(${pop(f, c('s2') - 4)})`}>
          <rect x={-380} y={-230} width={760} height={460} rx={10} fill="#0A1230" stroke={SCREEN} strokeWidth={6} />
          <rect x={-380} y={-230} width={760} height={460} rx={10} fill={SCREEN} opacity={0.15 + 0.05 * Math.sin(f / 5)} />
          <text y={-150} textAnchor="middle" fill={SCREEN} style={TXT(60, 6)} opacity={on(f, august, 6)}>AUGUST 1997</text>
          <g opacity={on(f, microsoft, 6) * (1 - on(f, appeared - 4, 6))}><text y={40} textAnchor="middle" fill={WHITE} style={TXT(72, 4)}>MICROSOFT + APPLE</text></g>
          <g opacity={on(f, appeared - 4, 8)}>
            <Person f={f} who="investor" beats={[[appeared - 4, 'talk', 'smiling'], [booed, 'oops', 'worried']]} x={0} y={210} s={0.6} />
            <Chip x={0} y={-60} t="BILL GATES · ON SCREEN" col={MSBLUE} size={36} />
          </g>
        </g>
        <Crowd f={f} o={on(f, fans - 6, 8)} bob={on(f, booed - 6, 6)} />
        {f >= booed - 8 && [0, 1, 2, 3, 4].map((k) => { const t = ((f - booed + 8 + k * 9) % 45) / 45
          return <g key={k} transform={`translate(${140 + k * 180} ${lerp(FLOOR - 120, 900, t)})`} opacity={1 - t}><text textAnchor="middle" fill={RED} style={TXT(64)}>BOO</text></g> })}
        <Glint f={f} at={apple} x={CX + 300} y={460} col={SCREEN} />
        <Glint f={f} at={giant} x={CX - 320} y={440} col={WHITE} />
        <Glint f={f} at={screen} x={CX + 320} y={840} col={SCREEN} />
        <Glint f={f} at={announce} x={CX} y={460} col={WHITE} />
        <Glint f={f} at={crowd} x={500} y={FLOOR - 80} col={SCREEN} />
        <Glint f={f} at={bill} x={CX - 150} y={560} col={WHITE} />
      </g>}
      {/* # C) why rescue an enemy? */}
      {Cc > 0.001 && <g opacity={Cc}>
        <Person f={f} who="investorF" beats={me} x={CX} y={FLOOR} s={0.8} />
        <Chip x={220} y={620} t="MICROSOFT" col={MSBLUE} size={52} s={pop(f, why)} o={on(f, why, 6)} />
        <Chip x={780} y={620} t="APPLE" col={INK} size={52} s={pop(f, why + 4)} o={on(f, why + 4, 6)} />
        <g opacity={on(f, enemy, 6)}><text x={CX} y={640} textAnchor="middle" fill={RED} style={TXT(90)}>VS</text></g>
        <g opacity={on(f, rescue, 6)}><Chip x={CX} y={760} t="A RESCUE?" col={RED} size={52} s={pop(f, rescue)} /></g>
      </g>}
      {/* # D) the money wasn't the main part — three steps */}
      {D > 0.001 && <g opacity={D}>
        <g opacity={1 - on(f, three - 4, 8)}>
          <Cheque x={CX} y={700} s={0.9} r={-4} />
          <g opacity={on(f, money4, 6)}><Chip x={CX} y={920} t="NOT THE MAIN PART?" col={TANG} size={52} s={pop(f, important)} /></g>
        </g>
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, three + k * 4, 6)} transform={`translate(${200 + k * 300} 780) rotate(${-8 + k * 8}) scale(${pop(f, three + k * 4)})`}>
          <rect x={-110} y={-110} width={220} height={220} rx={12} fill={[BONDI, TANG, GRAPE][k]} />
          <rect x={-60} y={-110} width={120} height={80} fill="#D7DCE6" /><rect x={10} y={-100} width={30} height={60} fill={INK2} />
          <rect x={-80} y={10} width={160} height={90} rx={6} fill={WHITE} />
          <text y={92} textAnchor="middle" fill={INK} style={TXT(90)}>{k + 1}</text>
          <Glint f={f} at={steps + k * 3} x={80} y={-100} />
        </g>)}
        <Glint f={f} at={twist} x={CX + 260} y={560} col={GOLD} />
        <Glint f={f} at={part} x={CX - 260} y={820} col={WHITE} />
      </g>}
      <Vig id="ms-hook" k={0.25} />
      <Headline f={f} ink={B > 0.5 || D > 0.5 ? WHITE : INK} lines={[[hands, 'YOUR RIVAL PAYS YOU?', INK, 100], [c('s2'), 'MICROSOFT → APPLE', WHITE, 104], [booed, 'BOOED!', RED, 130], [c('s3'), 'WHY HELP AN ENEMY?', INK, 104], [twist, 'THE TWIST', GOLD, 120], [three, '3 STEPS', WHITE, 120]]} />
    </g>
  )
}

export const MS_HOOK = makePiece('ms-hook', 'Hook: in a pale-aqua candy 90s world a rival in a blue MICROSOFT tag strides in and hands a giant $150,000,000 cheque to a worried APPLE figure beside a coin jar running dry; then a dark violet 1997 keynote stage with a giant glowing screen (AUGUST 1997, MICROSOFT + APPLE) where a figure tagged BILL GATES · ON SCREEN appears and red BOO bubbles rise from rows of audience heads; you think between glaring MICROSOFT and APPLE tags (VS, A RESCUE?); the cheque returns (NOT THE MAIN PART?) and three candy-coloured floppy disks pop in numbered 1, 2, 3.', {
  canvas: 'tall', mood: 'light', Component: Hook,
  beats: ["s1:imagine", "s1:rival", "s1:hands", "s1:150", "s1:running", "s1:money", "s2:august", "s2:microsoft", "s2:apple", "s2b:bill", "s2b:appeared", "s2b:giant", "s2b:screen", "s2b:announce", "s2b:fans", "s2b:crowd", "s2b:booed", "s3:thinking", "s3:why", "s3:rescue", "s3:enemy", "s4:twist", "s4:money", "s4:important", "s4:part", "s4:three", "s4:steps", "s2", "s3", "s4", "s1:just"],
  sfx: [['s1:150', 'cash', 0.25], ['s2:august', 'whoosh', 0.2], ['s2b:booed', 'thud', 0.2], ['s4:three', 'pop', 0.25]] })
