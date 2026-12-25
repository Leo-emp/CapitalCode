// ---------------------------------------------------------------- s135–s148: the fights and the safety question
// A) s135–s139 critics' speech bubbles around the new tower; one founder (Musk) steps forward; a LAWSUIT paper flies on "sued"
//            (BROKE ITS PROMISE TO STAY A CHARITY?); February 2025: a $97.4B offer card slides in and gets turned down (a cross).
// B) s140–s143 May 2026: a courthouse; a jury box of nine; a big clock / calendar 3-YEAR LIMIT; TOO LATE stamp on "too long";
//            a NOT DECIDED: WHO WAS RIGHT card; an APPEAL arrow.
// C) s144–s148 a scale balancing two races: a rocket BIGGER AI vs a shield KEEP IT SAFE; September 2026: GPT-6 ASTRA chat box
//            glows; a CRITICAL · CYBER RISK warning light on "critical".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Cal, ChatBox, Court, Cross, Day, Defs, G, Grain, Mark, Night, O, Shade, Tag, Tower, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  course135: 's135:course', change135: 's135:change', critics135: 's135:critics',
  loudest136: 's136:loudest', founders136: 's136:founders', musk136: 's136:musk',
  twentyfour137: 's137:twentyfour', sued137: 's137:sued', broken137: 's137:broken', promise137: 's137:promise', charity137: 's137:charity',
  february138: 's138:february', group138: 's138:group', offered138: 's138:offered', ninetyseven138: 's138:ninetyseven', control138: 's138:control',
  board139: 's139:board', turned139: 's139:turned', down139: 's139:down',
  may140: 's140:may', jury140: 's140:jury', ruled140: 's140:ruled', against140: 's140:against',
  decide141: 's141:decide', right141: 's141:right',
  found142: 's142:found', waited142: 's142:waited', long142: 's142:long', sue142: 's142:sue', threeyear142: 's142:threeyear', limit142: 's142:limit',
  appeal143: 's143:appeal', decision143: 's143:decision',
  trial144: 's144:trial', pressure144: 's144:pressure',
  model145: 's145:model', question145: 's145:question', safe145: 's145:safe',
  september146: 's146:september', released146: 's146:released', gpt6146: 's146:gpt6', astra146: 's146:astra', capable146: 's146:capable',
  first147: 's147:first', rated147: 's147:rated', critical147: 's147:critical', cyber147: 's147:cyber', rules147: 's147:rules',
  race148: 's148:race', bigger148: 's148:bigger', pulling148: 's148:pulling', safe148: 's148:safe',
}
const EXTRA: string[] = ["s139:openai's","s145:openai","s146:yet"]

const Fights: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s140') - 4, BC = c('s144') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const suit = easeInOut(span(f, t.sued137 - 4, t.sued137 + 14))
  const offer = easeInOut(span(f, t.offered138 - 4, t.ninetyseven138 + 10))
  const tilt = 8 * Math.sin(f / 18) * on(f, t.pulling148 - 4, 10)
  return (
    <g>
      <Defs night />
      {/* ---------------- A) critics, Musk's lawsuit, the $97.4B offer ---------------- */}
      {A > 0 && <g opacity={A}>
        <Night f={f} />
        <Tower x={1500} y={G} w={340} h={620} name="OPENAI" color={O.coral} lit={0.8} />
        {[0, 1, 2].map((k) => <g key={k} opacity={on(f, t.critics135 - 2 + k * 3, 6) * (1 - on(f, t.loudest136 - 2, 8))}><rect x={1100 + k * 230} y={180 + (k % 2) * 60} width={200} height={84} rx={40} fill="#fff" /><text x={1200 + k * 230} y={236 + (k % 2) * 60} textAnchor="middle" fill={O.ink} style={BB(40)}>{['?', '?!', '?'][k]}</text></g>)}
        <Mini look="buyer" x={560} y={G + 120} scale={1.25} frame={f} seed={950} mood={f > t.sued137 ? 'sad' : 'neutral'} />
        <Tag x={560} y={G - 140} text="ELON MUSK · CO-FOUNDER" size={38} bg={O.ink2} o={on(f, t.musk136 - 2, 8)} />
        <g transform={`translate(${lerp(600, 1060, suit)} ${lerp(600, 420, suit)}) rotate(${lerp(-20, 5, suit)})`} opacity={on(f, t.sued137 - 4, 6) * (1 - on(f, t.february138 - 6, 8))}><rect x={-200} y={-110} width={400} height={220} rx={10} fill="#fff" /><text y={-40} textAnchor="middle" fill={O.red} style={BB(60)}>LAWSUIT · 2024</text>
          <text y={20} textAnchor="middle" fill={O.ink} style={BB(32)} opacity={on(f, t.promise137 - 2, 8)}>"BROKE ITS PROMISE</text><text y={60} textAnchor="middle" fill={O.ink} style={BB(32)} opacity={on(f, t.charity137 - 2, 8)}>TO STAY A CHARITY"</text></g>
        <g transform={`translate(${lerp(-300, 1000, offer)} 420)`} opacity={on(f, t.offered138 - 4, 6)}><rect x={-230} y={-90} width={460} height={180} rx={20} fill={O.sunL} stroke={O.sunD} strokeWidth={6} /><text y={-20} textAnchor="middle" fill={O.ink} style={BB(44)}>OFFER TO BUY CONTROL</text><text y={50} textAnchor="middle" fill={O.sunD} style={BB(76)}>$97.4B</text><Cross x={0} y={0} s={0.9} p={on(f, t.turned139 - 2, 12)} /></g>
        <Cal x={250} y={300} s={0.65} top="FEB" big="2025" color={O.tealL} o={on(f, t.february138 - 4, 8)} />
        <Tag x={1000} y={600} text="TURNED DOWN" size={46} bg={O.red} o={on(f, t.down139 - 2, 8)} />
      </g>}

      {/* ---------------- B) the jury: too late ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} />
        <Cal x={250} y={300} s={0.65} top="MAY" big="2026" o={on(f, t.may140 - 4, 8)} />
        <Court x={760} y={G} s={0.9} sign="FEDERAL COURT" />
        <g opacity={on(f, t.jury140 - 4, 8)}><rect x={1180} y={G - 260} width={600} height={260} rx={20} fill={O.stoneD} />{Array.from({ length: 9 }, (_, k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF', 'investor', 'zoe', 'max'][k]} x={1240 + (k % 5) * 120 + (k > 4 ? 60 : 0)} y={G - 120 + (k > 4 ? 110 : 0)} scale={0.6} frame={f} seed={k + 960} />)}<Tag x={1480} y={G + 80} text="A JURY OF NINE" size={40} bg={O.ink} /></g>
        <g transform="translate(1480 380)" opacity={on(f, t.threeyear142 - 4, 8)}><rect x={-240} y={-100} width={480} height={200} rx={24} fill="#fff" /><text y={-20} textAnchor="middle" fill={O.ink} style={BB(60)}>3-YEAR TIME LIMIT</text>
          <rect x={-200} y={30} width={400} height={30} rx={15} fill={O.mintL} /><rect x={-200} y={30} width={400 * lerp(0.4, 1.15, on(f, t.waited142 - 2, 20)) > 400 ? 400 : 400 * lerp(0.4, 1.15, on(f, t.waited142 - 2, 20))} height={30} rx={15} fill={O.coral} /></g>
        <g transform={`translate(760 360) rotate(-10) scale(${lerp(1.5, 1, pop(f, t.long142 - 4, 12))})`} opacity={on(f, t.long142 - 4, 6)}><rect x={-200} y={-60} width={400} height={120} rx={14} fill="none" stroke={O.red} strokeWidth={12} /><text y={26} textAnchor="middle" fill={O.red} style={BB(80)}>TOO LATE</text></g>
        <Tag x={760} y={560} text="NOT DECIDED: WHO WAS RIGHT" size={40} bg={O.ink2} o={on(f, t.decide141 - 2, 8) * (1 - on(f, t.found142 - 4, 8))} />
        <g opacity={on(f, t.appeal143 - 4, 8)}><path d={`M1180 300 Q1400 ${200} 1620 260`} stroke={O.sunD} strokeWidth={12} fill="none" /><path d="M1600 240 L1630 262 L1596 280 Z" fill={O.sunD} /><Tag x={1400} y={200} text="MUSK: WILL APPEAL" size={40} bg={O.sunD} /></g>
      </g>}

      {/* ---------------- C) two races: bigger vs safe; GPT-6 Astra, rated critical ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Night f={f} />
        <g opacity={1 - on(f, t.september146 - 6, 8)}>
          <g transform={`translate(960 640) rotate(${tilt})`}><rect x={-560} y={-14} width={1120} height={28} rx={14} fill={O.mint} />
            <g transform="translate(-440 -120)"><path d="M0 -110 Q50 -60 42 50 L-42 50 Q-50 -60 0 -110 Z" fill="#fff" /><circle cy={-20} r={20} fill={O.skyD} /><path d="M-42 20 L-80 70 L-42 54 Z M42 20 L80 70 L42 54 Z" fill={O.coral} /></g>
            <g transform="translate(440 -120)"><path d="M0 -100 L80 -70 Q80 30 0 80 Q-80 30 -80 -70 Z" fill={O.mint} /></g></g>
          <path d="M960 654 L900 900 L1020 900 Z" fill={O.tealL} />
          <Tag x={520} y={380} text="BUILD BIGGER AI" size={46} bg={O.coral} o={on(f, t.model145 - 2, 8)} />
          <Tag x={1400} y={380} text="IS IT SAFE?" size={50} bg={O.mintD} o={on(f, t.safe145 - 2, 8)} />
        </g>
        {f >= t.september146 - 8 && <g opacity={on(f, t.september146 - 6, 8) * (1 - on(f, t.race148 - 6, 8))}>
          <Cal x={250} y={300} s={0.65} top="SEPT" big="2026" color={O.tealL} />
          <ChatBox x={900} y={500} s={1.1} f={f} dark lines={['GPT-6 ASTRA', 'Most capable yet']} typed={on(f, t.gpt6146 - 2, 12)} />
          <g transform="translate(1520 420)" opacity={on(f, t.critical147 - 4, 8)}><circle r={130} fill={O.red} opacity={0.25 + 0.25 * Math.sin(f / 3)} /><circle r={80} fill={O.red} /><text y={30} textAnchor="middle" fill="#fff" style={BB(90)}>!</text></g>
          <Tag x={1520} y={640} text="RATED CRITICAL · CYBER RISK" size={42} bg={O.red} o={on(f, t.cyber147 - 2, 8)} />
          <Tag x={1520} y={720} text="BY ITS OWN SAFETY RULES" size={36} bg={O.ink2} o={on(f, t.rules147 - 2, 8)} />
        </g>}
        {f >= t.race148 - 8 && <g opacity={on(f, t.race148 - 6, 8)}>
          <path d={`M200 700 Q960 ${300 + 40 * Math.sin(f / 10)} 1720 700`} stroke={O.coral} strokeWidth={14} fill="none" /><path d={`M200 780 Q960 ${860 - 40 * Math.sin(f / 10)} 1720 780`} stroke={O.mint} strokeWidth={14} fill="none" />
          <Tag x={960} y={420} text="BIGGER" size={56} bg={O.coral} /><Tag x={960} y={900} text="SAFER" size={56} bg={O.mintD} o={on(f, t.safe148 - 2, 8)} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.course135, 'THE CRITICS', O.white, 110], [t.may140, 'THE VERDICT', O.ink, 110], [t.trial144, 'THE SAFETY QUESTION', O.white, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const OA_FIGHTS = makePiece('oa-fights', 'The fights: on a blueprint night question-mark bubbles around the coral OPENAI tower; a figure ELON MUSK · CO-FOUNDER; a LAWSUIT · 2024 paper flies ("BROKE ITS PROMISE TO STAY A CHARITY"); February 2025: an OFFER TO BUY CONTROL $97.4B card slides in and is crossed (TURNED DOWN); May 2026: a FEDERAL COURT, A JURY OF NINE, a 3-YEAR TIME LIMIT bar overrun, a TOO LATE stamp, NOT DECIDED: WHO WAS RIGHT, an arrow MUSK: WILL APPEAL; a see-saw with a rocket (BUILD BIGGER AI) and a shield (IS IT SAFE?); September 2026: a dark chat box GPT-6 ASTRA, a pulsing red ! (RATED CRITICAL · CYBER RISK, BY ITS OWN SAFETY RULES); two racing lines BIGGER vs SAFER', {
  mood: 'dark', Component: Fights, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s139:down', 'thud', 0.08], ['s142:long', 'thump', 0.1], ['s147:critical', 'glitch', 0.06]] })
