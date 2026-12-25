// ---------------------------------------------------------------- s148–s154: the full picture (pays off the hook)
// One paper road across the frame; each line lights one stop and the picture for that stop grows big in the middle
// (one idea at a time), then shrinks back onto the road as the next line starts:
//   s149 seven little people leave the AI lab for a new office under a SAFETY AT THE CENTER shield
//   s150 the lantern with its rulebook, a big customer office behind it
//   s151 the $41M sliver tower grows into the $81B pace dial
//   s152 two bars: $1,440 out shrinks to $104 out (for every $100 in)
//   s153 the two limit cards with the gavel still swinging
//   s154 the ANT board lights; a crowd gathers; a price tag WORTH ? on "worth"
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Board, Book, Building, Cut, Day, Defs, G, Gavel, Grain, K, Lantern, Mark, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  together148: 's148:together',
  six149: 's149:six', group149: 's149:group', left149: 's149:left', openai149: 's149:openai', build149: 's149:build', safety149: 's149:safety', center149: 's149:center',
  built150: 's150:built', claude150: 's150:claude', rulebook150: 's150:rulebook', sold150: 's150:sold', businesses150: 's150:businesses',
  sales151: 's151:sales', fortyone151: 's151:fortyone', pace151: 's151:pace', eightyone151: 's151:eightyone',
  every152: 's152:every', spends152: 's152:spends', four152: 's152:four', down152: 's152:down', forty152: 's152:forty',
  fighting153: 's153:fighting', limits153: 's153:limits', own153: 's153:own',
  next154: 's154:next', public154: 's154:public', decide154: 's154:decide', worth154: 's154:worth',
}
const EXTRA: string[] = ["s154:time"]

const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const starts = [c('s149'), c('s150'), c('s151'), c('s152'), c('s153'), c('s154')]
  const sc = (k: number) => scene(f, starts[k] - 4, k < 5 ? starts[k + 1] - 4 : 9e9)
  const lit = (k: number) => on(f, starts[k] - 4, 10)
  const road = easeInOut(span(f, t.together148 - 4, t.worth154))
  const shrink = easeInOut(span(f, t.spends152, t.forty152 + 10))
  return (
    <g>
      <Defs />
      <Day f={f} />
      {/* # the road with six stops */}
      <rect x={140} y={G + 40} width={1640} height={26} rx={13} fill={K.paper3} />
      <rect x={140} y={G + 40} width={1640 * road} height={26} rx={13} fill={K.terraL} />
      {['THE START', 'CLAUDE', 'SALES', 'SPENDING', 'LIMITS', 'NEXT WEEK'].map((n, k) => <g key={k} opacity={0.4 + 0.6 * lit(k)}><circle cx={240 + k * 290} cy={G + 53} r={24} fill={lit(k) > 0.5 ? K.terra : K.paper3} /><text x={240 + k * 290} y={G + 125} textAnchor="middle" fill={K.ink} style={BB(36, 2)}>{n}</text></g>)}

      {sc(0) > 0 && <g opacity={sc(0)}>
        <Building x={460} y={G} w={360} h={340} sign="AI LAB" roof={K.navyL} color="#E3DCCF" />
        <Building x={1380} y={G} w={420} h={400} sign="ANTHROPIC" roof={K.terra} o={on(f, t.build149 - 4, 8)} />
        {Array.from({ length: 7 }, (_, k) => <Mini key={k} look={['investor', 'investorF', 'zoe', 'max', 'worker', 'owner', 'buyer'][k]} x={lerp(560 + k * 40, 1000 + k * 70, easeInOut(span(f, t.left149 - 4, t.build149 + 10)))} y={G + 20} scale={0.85} frame={f} seed={k + 400} mood="happy" />)}
        <g transform={`translate(1060 360) scale(${pop(f, t.safety149 - 2, 12)})`} opacity={on(f, t.safety149 - 2, 8)}><Cut d={6}><path d="M0 -100 L90 -66 Q90 46 0 100 Q-90 46 -90 -66 Z" fill={K.sageD} /></Cut><text y={16} textAnchor="middle" fill="#fff" style={BB(46)}>SAFETY</text></g>
      </g>}
      {sc(1) > 0 && <g opacity={sc(1)}>
        <Building x={1440} y={G} w={420} h={420} sign="BUSINESSES" roof={K.navyL} color="#DDE5E8" o={on(f, t.businesses150 - 4, 8)} />
        <Lantern x={760} y={560} s={0.8} f={f} o={on(f, t.claude150 - 4, 8)} />
        <g transform="translate(1080 700)" opacity={on(f, t.rulebook150 - 4, 8)}><Cut d={5}><path d="M-120 -80 Q-60 -94 0 -80 Q60 -94 120 -80 L120 80 Q60 66 0 80 Q-60 66 -120 80 Z" fill={K.paperL} /></Cut><rect x={-3} y={-80} width={6} height={160} fill={K.paper3} />{[0, 1, 2].map((k) => <rect key={k} x={20} y={-40 + k * 30} width={80} height={10} rx={5} fill={K.terra} />)}</g>
      </g>}
      {sc(2) > 0 && <g opacity={sc(2)}>
        <g transform="translate(560 0)" opacity={on(f, t.fortyone151 - 4, 8)}><rect x={-100} y={G - 3} width={200} height={3} fill={K.goldD} /><Tag x={0} y={G - 70} text="$41M A YEAR" size={50} bg={K.ink} /></g>
        <g transform="translate(1300 760)" opacity={on(f, t.pace151 - 4, 8)}>
          <path d="M-300 0 A300 300 0 0 1 300 0" stroke={K.paper3} strokeWidth={60} fill="none" /><path d={`M-300 0 A300 300 0 0 1 ${Math.cos(Math.PI * (1 - 0.9 * on(f, t.eightyone151 - 4, 20))) * 300} ${-Math.sin(Math.PI * 0.9 * on(f, t.eightyone151 - 4, 20)) * 300}`} stroke={K.terra} strokeWidth={60} fill="none" />
          <Tag x={0} y={-60} text="$81B PACE" size={60} bg={K.terra} o={on(f, t.eightyone151 - 2, 8)} />
        </g>
      </g>}
      {sc(3) > 0 && <g opacity={sc(3)}>
        <g transform="translate(260 380)"><Cut d={5}><rect x={0} y={0} width={100} height={90} rx={12} fill={K.sage} /></Cut><text x={130} y={64} fill={K.ink} style={BB(54)}>$100 IN</text></g>
        <g transform="translate(260 540)"><Cut d={5}><rect x={0} y={0} width={lerp(1440, 104, shrink)} height={110} rx={12} fill={lerp(0, 1, shrink) > 0.5 ? K.terra : K.red} /></Cut><text x={lerp(1440, 104, shrink) + 30} y={76} fill={K.ink} style={BB(60)} opacity={shrink > 0.95 ? 1 : 0}>$104 OUT</text>{shrink < 0.3 && <text x={60} y={76} fill="#fff" style={BB(60)}>ABOUT $1,440 OUT</text>}</g>
        <Tag x={960} y={800} text="DOWN FROM $1,440" size={50} bg={K.ink} o={on(f, t.down152 - 2, 8)} />
      </g>}
      {sc(4) > 0 && <g opacity={sc(4)}>
        {[0, 1].map((k) => <g key={k} transform={`translate(${[620, 1300][k]} 560)`}><Cut d={8}><rect x={-220} y={-200} width={440} height={400} rx={26} fill={K.paperL} /></Cut><text y={-120} textAnchor="middle" fill={K.ink} style={BB(46)}>{k ? 'NO AUTONOMOUS' : 'NO MASS'}</text><text y={-70} textAnchor="middle" fill={K.ink} style={BB(46)}>{k ? 'WEAPONS' : 'SURVEILLANCE'}</text><Tag x={0} y={80} text="LIMIT" size={60} bg={K.red} /></g>)}
        <Gavel x={960} y={360} s={0.6} r={-30 + 30 * Math.sin(f / 5)} o={on(f, t.fighting153 - 2, 8)} />
      </g>}
      {sc(5) > 0 && <g opacity={sc(5)}>
        <Board x={960} y={420} w={760} h={300} o={1}><text x={0} y={60} textAnchor="middle" fill={on(f, t.public154 - 2, 6) > 0.5 ? K.gold : '#3A4A6A'} style={BB(200, 26)}>ANT</text></Board>
        {Array.from({ length: 10 }, (_, k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k % 6]} x={330 + k * 140} y={G + 20} scale={0.85} frame={f} seed={k + 420} mood="happy" />).filter((_, k) => f >= t.public154 - 8 + k * 2)}
        <g transform={`translate(1500 690) rotate(${-10 + 6 * Math.sin(f / 10)}) scale(${pop(f, t.worth154 - 6, 14)})`} opacity={on(f, t.worth154 - 6, 8)}><Cut d={5}><path d="M-160 -70 L130 -70 L190 0 L130 70 L-160 70 Z" fill={K.gold} /></Cut><circle cx={140} r={14} fill={K.paperL} /><text x={-10} y={26} textAnchor="middle" fill={K.ink} style={BB(76)}>WORTH ?</text></g>
      </g>}

      <Headline f={f} lines={[[t.together148, 'THE WHOLE STORY', K.ink, 110], [starts[5], 'YOU DECIDE NEXT WEEK', K.ink, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_END = makePiece('an-end', 'The full picture: a paper road with six stops (THE START, CLAUDE, SALES, SPENDING, LIMITS, NEXT WEEK) lights up one by one while each stop is drawn big: seven people walk from the AI LAB to the ANTHROPIC office under a SAFETY shield; the lantern with its rulebook before a BUSINESSES office; a $41M A YEAR sliver and a pace arc swinging to $81B PACE; a $100 IN block and an OUT bar shrinking from ABOUT $1,440 to $104 (DOWN FROM $1,440); two LIMIT cards with a swinging gavel; the ANT board lights, a crowd gathers and a gold tag WORTH ?', {
  mood: 'light', Component: End, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s154:worth', 'chime', 0.08]] })
