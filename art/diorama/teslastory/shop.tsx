// ---------------------------------------------------------------- s102–s110: a made-up shop explains the price
// A) s102–s105 a small corner shop with a $1,000 A YEAR coin above its door (made-up). Buyer 1 pays $26,000: a counter
//              of years ticks to 26 YEARS TO EARN IT BACK. Buyer 2 pays $490,000: the counter races to 490 YEARS, the
//              hero's jaw drops; then the shop grows into a big store with a climbing arrow: ONLY IF PROFIT GROWS A LOT.
// B) s106–s108 a balance: on the left pan today's car business (a red car); the price tag on the right is far heavier;
//              blue-pencil drawings (robotaxi, robot, batteries) float in to stand behind the price: NOT EARNED YET.
// C) s109–s110 a gold coin flips: A BET. Then two outcomes side by side: the gold tower on solid ground with a green
//              tick (THE PLANS WORK) and the same tower on thin stilts over a tiny profit block (THEY STALL).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, BigBattery, Car, Coin, Drafting, Mark, Odometer, PriceTag, Robot, Scale, Shop as ShopFront, Tag, TDefs, TGrain, T, Tick, cues, fadeIn, scene } from './kit'

const K = {
  shop102: 's102:shop', madeup102: 's102:madeup', thousand102: 's102:thousand', profit102: 's102:profit',
  pay103: 's103:pay', twentysix103: 's103:twentysix', years103: 's103:years', back103: 's103:back', changes103: 's103:changes',
  pay104: 's104:pay', four104: 's104:four', ninety104: 's104:ninety', same104: 's104:same', years104: 's104:years',
  nobody105: 's105:nobody', stays105: 's105:stays', believe105: 's105:believe', grow105: 's105:grow', lot105: 's105:lot',
  priced106: 's106:priced', nineteen106: 's106:nineteen', average106: 's106:average',
  today107: "s107:today's", car107: 's107:car', gap107: 's107:gap', hard107: 's107:hard',
  profits108: 's108:profits', exist108: 's108:exist', robotaxis108: 's108:robotaxis', robots108: 's108:robots', batteries108: 's108:batteries',
  verdict109: 's109:verdict', bet109: 's109:bet', either109: 's109:either',
  plans110: 's110:plans', work110: 's110:work', small110: 's110:small', stall110: 's110:stall', little110: 's110:little', underneath110: 's110:underneath',
}

const Shop: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s106') - 4, BC = c('s109') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const yrs = f < t.pay104 ? Math.round(lerp(0, 26, easeInOut(span(f, t.twentysix103, t.years103 + 6)))) : Math.round(lerp(26, 490, easeInOut(span(f, t.ninety104 - 6, t.years104 + 4))))
  const big = on(f, t.grow105 - 4, 18)
  const tilt = lerp(0, 10, on(f, t.priced106, 16))
  const ghosts = [t.robotaxis108, t.robots108, t.batteries108].map((a) => on(f, a - 2, 10))
  const flip = span(f, t.bet109 - 6, t.bet109 + 18)
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <rect width={1920} height={1080} fill="url(#tz-day)" /><rect y={900} width={1920} height={180} fill="#C9B79A" />
        <g transform={`translate(560 900) scale(${lerp(1, 1.35, big)}) translate(-560 -900)`}><ShopFront x={560} y={900} s={1.1} sign={big > 0.5 ? 'BIG STORE' : 'THE SHOP'} o={on(f, t.shop102 - 4, 8)} /></g>
        <Coin x={560} y={380} r={64} o={on(f, t.thousand102 - 2, 8) * (1 - big)} />
        <Tag x={560} y={300} text="$1,000 PROFIT A YEAR" size={44} bg={T.green} o={on(f, t.profit102 - 2, 8) * (1 - big)} />
        <Tag x={560} y={1010} text="MADE-UP EXAMPLE" size={36} bg={T.inkSoft} o={on(f, t.madeup102, 8)} />
        <PriceTag x={1080} y={330} text={f < t.pay104 ? 'PAY $26,000' : 'PAY $490,000'} s={0.9} o={on(f, t.pay103, 8) * (1 - big)} color={f < t.pay104 ? T.sun : T.redL} />
        <Odometer x={1440} y={560} value={String(yrs)} s={1.2} label="YEARS TO EARN IT BACK" o={on(f, t.twentysix103 - 2, 8) * (1 - big)} />
        <Person f={f} who="hero" beats={[[0, 'idle', 'neutral'], [t.pay103, 'think', 'thinking'], [t.ninety104, 'shock', 'shocked'], [t.nobody105, 'crossNoA', 'smug', 'crossNoB', 12], [t.believe105, 'point', 'smiling']]} x={1500} y={1060} s={0.62} />
        <g opacity={big}><Arrow x1={900} y1={820} x2={1100} y2={420} p={on(f, t.grow105, 14)} color={T.green} w={20} /><Tag x={1000} y={330} text="ONLY IF PROFIT GROWS A LOT" size={48} bg={T.green} /></g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Drafting />
        <Scale x={960} y={960} s={1.05} tilt={-tilt}
          left={<g><Car kind="small" x={0} y={0} s={0.55} color="url(#tz-red)" /></g>}
          right={<PriceTag x={-110} y={-70} text="PRICE" s={0.9} r={0} color={T.sun} />} />
        <Tag x={1350} y={300} text="NEARLY 19× THE AVERAGE" size={50} bg={T.red} o={on(f, t.nineteen106 - 2, 8) * (1 - on(f, t.profits108 - 6, 8))} />
        <Tag x={540} y={300} text="TODAY'S CAR BUSINESS" size={44} bg={T.ink} o={on(f, t.car107 - 2, 8)} />
        <g>
          <Car kind="cab" x={1160} y={335} s={0.5} ghost={1} o={ghosts[0]} /><g opacity={ghosts[1]}><Robot x={1400} y={335} s={0.2} f={f} /></g><BigBattery x={1640} y={335} s={0.26} charge={0} o={ghosts[2]} />
          <Tag x={1400} y={392} text="PROFITS NOT EARNED YET" size={40} bg={T.blue} o={on(f, t.exist108, 8)} />
        </g>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Drafting />
        {f < t.plans110 - 4 ? <g>
          <g transform={`translate(960 560) scale(${Math.cos(flip * Math.PI * 6)} 1)`}><Coin x={0} y={0} r={160} label={Math.cos(flip * Math.PI * 6) > 0 ? '?' : '$'} /></g>
          <Tag x={960} y={820} text="NOT A VERDICT. A BET." size={56} bg={T.ink} o={on(f, t.bet109 - 2, 8)} />
        </g> : <g opacity={on(f, t.plans110 - 4, 8)}>
          <g><rect x={440} y={360} width={200} height={460} rx={14} fill="url(#tz-gold)" /><rect x={340} y={820} width={400} height={80} rx={10} fill={T.green} /><text x={540} y={876} textAnchor="middle" fill="#fff" style={{ font: '400 46px "Bebas Neue"' }}>BIG PROFITS</text>
            <Tick x={720} y={360} r={50} p={span(f, t.work110, t.work110 + 14)} /><Tag x={540} y={980} text="IF THE PLANS WORK" size={44} bg={T.green} /></g>
          <g opacity={on(f, t.stall110 - 4, 8)}><rect x={1280} y={360} width={200} height={300} rx={14} fill="url(#tz-gold)" />
            {[1300, 1360, 1420, 1460].map((x) => <rect key={x} x={x} y={660} width={8} height={170} fill={T.woodD} />)}
            <rect x={1330} y={830} width={100} height={70} rx={8} fill={T.green} opacity={on(f, t.little110 - 2, 8)} />
            <Tag x={1380} y={980} text="IF THEY STALL" size={44} bg={T.red} /><Tag x={1380} y={300} text="LITTLE PROFIT UNDERNEATH" size={40} bg={T.red} o={on(f, t.underneath110 - 4, 8)} /></g>
        </g>}
      </g>}
      <Headline f={f} lines={[[t.shop102, 'A MADE-UP SHOP', T.ink, 100], [t.priced106, 'PAYING FOR THE FUTURE', T.ink, 100], [t.verdict109, 'IT CAN GO EITHER WAY', T.ink, 100]]} />
      <Mark f={f} at={(EXTRA['tz-shop'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}

export const TZ_SHOP = makePiece('tz-shop', "A made-up shop explains the price: a corner shop making $1,000 profit a year; pay $26,000 and a year counter ticks to 26 years to earn it back, pay $490,000 and it races to 490 years as the hero's jaw drops and shakes his head; the shop grows into a big store with a climbing arrow, only if profit grows a lot; a balance where today's car business is outweighed by the PRICE tag (nearly 19x the average) while blue-pencil drawings of a robotaxi, a robot and a battery float behind it, profits not earned yet; a coin flips, not a verdict, a bet; two outcomes: the gold tower on solid green profits with a tick, and the tower on thin stilts over a tiny profit block", {
  mood: 'light', Component: Shop, beats: [...Object.values(K), ...(EXTRA['tz-shop'] ?? [])],
  sfx: [['s102:thousand', 'coin', 0.08], ['s103:twentysix', 'tick', 0.08], ['s104:ninety', 'thud', 0.1], ['s105:grow', 'riser', 0.06], ['s106:nineteen', 'thump', 0.1], ['s109:bet', 'flutter', 0.08], ['s110:work', 'chime', 0.08], ['s110:stall', 'crack', 0.08]] })
