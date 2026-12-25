// ---------------------------------------------------------------- s111–s116: back to the four lines
// A) s111–s113 the 2006 notepad again; its lines light up one by one as they are recapped (sports car, family car,
//              cheaper one, clean energy); then a small snowy DEC 24 card with 3 DAYS slides in beside line 1.
// B) s114      the odometer from the opening rolls to 10,000,000.
// C) s115      a balance: on the left pan MONEY TODAY — a white Model 3 and a red Model Y (step three); on the right pan
//              THE PRICE — blue-pencil robotaxi and robot (the next steps, not paid off yet).
// D) s116      the opening road again: a red Tesla drives past you, a STEP THREE tag rides on it, and a blue-pencil
//              robotaxi follows it off-screen: WHAT COMES NEXT.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { CalPage, Car, Drafting, Mark, Notepad, Odometer, Road, Robot, Scale, Tag, TDefs, TGrain, T, cues, fadeIn, scene } from './kit'

const K = {
  back111: 's111:back', plan111: 's111:plan',
  sports112: 's112:sports', family112: 's112:family', cheaper112: 's112:cheaper', clean112: 's112:clean', energy112: 's112:energy',
  nearly113: 's113:nearly', ended113: 's113:ended', christmas113: 's113:christmas', three113: 's113:three', bankruptcy113: 's113:bankruptcy',
  instead114: 's114:instead', reached114: 's114:reached', ten114: 's114:ten', million114: 's114:million', cars114: 's114:cars',
  money115: 's115:money', three115: 's115:three', model115: 's115:model', price115: 's115:price', next115: 's115:next', paid115: 's115:paid',
  next116: 's116:next', tesla116: 's116:tesla', drives116: 's116:drives', looking116: 's116:looking', three116: 's116:three', price116: 's116:price', comes116: 's116:comes',
}

const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s114') - 4, BC = c('s115') - 4, CD = c('s116') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const lit = [t.sports112, t.family112, t.cheaper112, t.clean112].map((a) => on(f, a - 2, 10))
  const odo = Math.round(lerp(0, 10000000, easeInOut(span(f, t.reached114 - 4, t.cars114 + 6))))
  const pass = easeInOut(span(f, t.drives116 - 10, t.three116 + 30))
  const follow = easeInOut(span(f, t.price116 - 10, t.comes116 + 30))
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <Drafting />
        <Notepad x={820} y={600} s={1.1} lines={[['1. Build sports car', 1], ['2. Use that money to build...', 1], ['3. ...an even cheaper car', 1], ['4. Clean electric power', 1]]} foot={["Don't tell anyone.", 1]} lit={lit} o={on(f, t.back111 - 4, 8)} />
        <Tag x={1520} y={300} text="2006" size={52} bg={T.blueD} o={on(f, t.plan111 - 2, 8)} />
        <g opacity={on(f, t.christmas113 - 4, 8)}><CalPage x={1560} y={560} top="DEC 24, 2008" big="3" s={0.8} color={T.red} /><Tag x={1560} y={760} text="DAYS FROM BANKRUPT" size={36} bg={T.red} o={on(f, t.bankruptcy113 - 4, 8)} /></g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Road f={f} />
        <Odometer x={960} y={560} value={odo.toLocaleString('en-US')} s={1.3} label="TESLAS BUILT" />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Drafting />
        <Scale x={960} y={980} s={1.0} tilt={lerp(0, 12, on(f, t.price115, 16))}
          left={<g opacity={on(f, t.model115 - 4, 8)}><Car kind="small" x={-55} y={0} s={0.34} color="url(#tz-white)" /><Car kind="suv" x={65} y={0} s={0.32} /></g>}
          right={<g opacity={on(f, t.price115 - 2, 8)}><Car kind="cab" x={-40} y={0} s={0.55} ghost={1} /><g transform="translate(95 0)"><Robot x={0} y={0} s={0.38} f={f} /></g></g>} />
        <Tag x={560} y={300} text="MONEY TODAY: STEP THREE" size={44} bg={T.red} o={on(f, t.money115 - 2, 8)} />
        <Tag x={1360} y={300} text="THE PRICE: THE NEXT STEPS" size={44} bg={T.blue} o={on(f, t.next115 - 2, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Road f={f} />
        <Person f={f} who="hero" beats={[[0, 'idle', 'smiling'], [t.tesla116, 'lookFar', 'smiling'], [t.looking116, 'point', 'smiling'], [t.comes116, 'thumbsUp', 'smiling']]} x={250} y={1060} s={0.8} />
        <g transform={`translate(${lerp(-400, 2400, pass)} 0)`}><Car kind="small" x={0} y={930} s={1.05} spin={f / 12} color="url(#tz-red)" o={on(f, t.drives116 - 10, 6)} />
          <Tag x={0} y={720} text="STEP THREE" size={44} bg={T.red} o={on(f, t.three116 - 4, 8)} /></g>
        <g transform={`translate(${lerp(-500, 2300, follow)} 0)`}><Car kind="cab" x={0} y={930} s={1.0} ghost={1} o={on(f, t.price116 - 10, 6)} /></g>
        <Tag x={1100} y={470} text="WHAT COMES NEXT" size={60} bg={T.blue} o={on(f, t.comes116 - 2, 10)} />
      </g>}
      <Headline f={f} lines={[[t.back111, 'BACK TO THE PLAN', T.ink, 100], [t.instead114, 'INSTEAD...', T.ink, 100], [t.money115, 'MONEY vs PRICE', T.ink, 100]]} until={CD} />
      <Mark f={f} at={(EXTRA['tz-end'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_END = makePiece('tz-end', "Back to the four lines: the 2006 notepad lights up line by line as it is recapped, with a small DEC 24, 2008 card, 3 days from bankrupt; the opening odometer rolls to 10,000,000 Teslas built; a balance with today's money (a white Model 3 and a red Model Y, step three) against the price (blue-pencil robotaxi and robot, the next steps); the opening road again: a red Tesla tagged STEP THREE drives past you and a blue-pencil robotaxi follows it off-screen: what comes next", {
  mood: 'light', Component: End, beats: [...Object.values(K), ...(EXTRA['tz-end'] ?? [])],
  sfx: [['s112:clean', 'chime', 0.08], ['s114:cars', 'ding', 0.08], ['s115:price', 'thump', 0.08], ['s116:drives', 'whoosh', 0.1]] })
