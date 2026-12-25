// ---------------------------------------------------------------- s80–s89: where it's heading, and three risks
// A) s80–s83  a road into a golden horizon: signposts light as named — VERA RUBIN · SHIPPING, 2027, 2028; a truck crate
//             tagged ≈ $108B EXPECTED rolls up; a side road branches off with a gaming PC, a workstation, a car and a
//             robot: ≈ $7B A QUARTER.
// B) s84–s85  risk 1: one of the two giant customer towers grows its own small chip workshop on its roof.
// C) s86      risk 2: a gate on the road to CHINA swings shut; the forecast meter on it reads $0.
// D) s87–s89  risk 3: a price board — $5.15 TRILLION on OCT 29 slides down to ≈ $4.2 TRILLION thirteen days later,
//             a coral chunk "≈ $1 TRILLION GONE" breaks off; your jar on the board wobbles.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Chip, Cross, Floor, Jar, Mark, Road, Tag, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'
import { Signpost } from './hook'

const K = {
  go80: 's80:go', here80: 's80:here',
  vera81: 's81:vera', rubin81: 's81:rubin', shipping81: 's81:shipping', seven81: 's81:twentyseven', eight81: 's81:twentyeight',
  next82: 's82:next', october82: 's82:october', hundred82: 's82:hundred', sales82: 's82:sales',
  gaming83: 's83:gaming', outside83: 's83:outside', sells83: 's83:sells', workstations83: 's83:workstations', cars83: 's83:cars', robots83: 's83:robots', seven83: 's83:seven', quarter83: 's83:quarter',
  customers84: 's84:customers', risk84: 's84:risk',
  report85: 's85:report', build85: 's85:build', own85: 's85:own', replace85: 's85:replace',
  china86: 's86:china', zero86: 's86:zero', there86: 's86:there',
  price87: 's87:price', october87: 's87:october', five87: 's87:five', fifteen87: 's87:trillion', 
  thirteen88: 's88:thirteen', four88: 's88:four', trillion88: 's88:trillion', gone88: 's88:gone', weeks88: 's88:weeks',
  same89: 's89:same', tested89: 's89:tested', owner89: 's89:owner',
}

const Future: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s84') - 4, BC = c('s86') - 4, CD = c('s87') - 4
  const A = scene(f, -20, AB), B = scene(f, AB, BC), C = scene(f, BC, CD), D = fadeIn(f, CD)
  const truck = easeInOut(span(f, t.next82 - 4, t.hundred82 + 6))
  const side = on(f, t.outside83 - 2, 10)
  const roof = easeInOut(span(f, t.build85 - 2, t.replace85 + 6))
  const shut = easeInOut(span(f, t.china86, t.zero86 + 4))
  const drop = easeInOut(span(f, t.thirteen88 - 2, t.trillion88 + 8))
  const signs: [number, number, string, string, number][] = [[560, 0.9, 'VERA RUBIN', 'SHIPPING', t.rubin81], [1160, 0.62, '2027', 'PLANNED', t.seven81], [1460, 0.45, '2028', 'PLANNED', t.eight81]]
  return (
    <g>
      <XDefs />
      {/* ---------------- A) the road ahead ---------------- */}
      {A > 0 && <g opacity={A}>
        <Road />
        {signs.map(([x, s, a, b, at], k) => <g key={k} opacity={on(f, at - 4, 8) * (1 - side)}><Signpost x={x} y={lerp(G + 60, 700, k / 2)} s={s} a={a} b={b} />
          {k === 0 && <circle cx={x + 50} cy={lerp(G + 60, 700, 0) - 300 * s} r={150 * s} fill="url(#gx-halo)" opacity={on(f, t.shipping81, 10)} />}</g>)}
        <g transform={`translate(${lerp(1200, 980, truck)} ${lerp(600, 900, truck)}) scale(${lerp(0.4, 1, truck)})`} opacity={on(f, t.next82 - 4, 8) * (1 - side)}>
          <rect x={-150} y={-160} width={220} height={140} rx={10} fill="#D9B98E" stroke="#A8865A" strokeWidth={5} /><rect x={70} y={-120} width={90} height={100} rx={12} fill={X.coral} />
          <circle cx={-90} cy={-14} r={26} fill={X.char} /><circle cx={110} cy={-14} r={26} fill={X.char} />
          <Tag x={-40} y={-200} text="≈ $108B EXPECTED" size={40} bg={X.limeD} o={on(f, t.hundred82, 8)} />
        </g>
        <Tag x={1500} y={330} text="NEXT 3 MONTHS, TO LATE OCT" size={34} bg={X.ink} o={on(f, t.october82, 8) * (1 - side)} />
        <g opacity={side}>
          <path d="M960 1080 Q1300 860 1920 800 L1920 900 Q1400 940 1180 1080 Z" fill="#8A898C" />
          <Tag x={1100} y={700} text="OUTSIDE DATA CENTERS" size={36} bg={X.ink} o={on(f, t.sells83 - 2, 8)} />
          {[[1300, t.gaming83, 'pc'], [1500, t.workstations83, 'ws'], [1680, t.cars83, 'car'], [1840, t.robots83, 'bot']].map(([x, at, kind], k) => <g key={k} opacity={on(f, (at as number) - 2, 8)} transform={`translate(${x} ${880 - k * 20}) scale(0.8)`}>
            {kind === 'pc' && <g><rect x={-60} y={-160} width={120} height={160} rx={10} fill={X.char} /><circle cx={0} cy={-110} r={30} fill={X.lime} opacity={0.7} /></g>}
            {kind === 'ws' && <g><rect x={-90} y={-170} width={180} height={110} rx={8} fill={X.char} /><rect x={-80} y={-160} width={160} height={90} fill={X.skyL} /><rect x={-10} y={-60} width={20} height={60} fill={X.charL} /></g>}
            {kind === 'car' && <g><path d="M-110 -30 L-80 -90 L60 -90 L110 -30 Z" fill={X.sky} /><rect x={-120} y={-40} width={240} height={40} rx={14} fill={X.skyD} /><circle cx={-70} cy={0} r={22} fill={X.char} /><circle cx={70} cy={0} r={22} fill={X.char} /></g>}
            {kind === 'bot' && <g><rect x={-40} y={-120} width={80} height={90} rx={14} fill="#E9EEF3" stroke={X.inkL} strokeWidth={4} /><rect x={-30} y={-170} width={60} height={44} rx={10} fill="#E9EEF3" stroke={X.inkL} strokeWidth={4} /><circle cx={-12} cy={-148} r={6} fill={X.lime} /><circle cx={12} cy={-148} r={6} fill={X.lime} /><rect x={-34} y={-30} width={20} height={30} fill={X.inkL} /><rect x={14} y={-30} width={20} height={30} fill={X.inkL} /></g>}
          </g>)}
          <Tag x={1560} y={620} text="≈ $7B IN ONE QUARTER" size={40} bg={X.limeD} o={on(f, t.seven83, 8)} />
        </g>
      </g>}

      {/* ---------------- B) risk 1: customers build their own ---------------- */}
      {B > 0 && <g opacity={B}>
        <rect width={1920} height={G} fill="url(#gx-sky)" /><rect y={G} width={1920} height={180} fill="#B9A57E" />
        {[[560, '#8FB3CC', 520], [1360, '#C9B6D9', 480]].map(([x, col, h], k) => <g key={k}>
          <rect x={(x as number) - 160} y={G - (h as number)} width={320} height={h as number} fill={col as string} />
          {Array.from({ length: Math.floor(((h as number) - 60) / 90) * 3 }, (_, j) => <rect key={j} x={(x as number) - 130 + (j % 3) * 95} y={G - (h as number) + 40 + Math.floor(j / 3) * 90} width={70} height={50} rx={4} fill="#fff" opacity={0.5} />)}
          {k === 0 && <g opacity={roof} transform={`translate(${x} ${G - (h as number)})`}><rect x={-110} y={-140 * roof} width={220} height={140 * roof} fill="#8D9AA8" /><path d={`M-110 ${-140 * roof} L-60 ${-200 * roof} L-10 ${-140 * roof} Z`} fill="#6E7B88" />
            <g transform={`translate(60 ${-90 * roof})`}><Chip x={0} y={0} s={0.18} lit={0.8} /></g></g>}
        </g>)}
        <Tag x={1100} y={300} text="RISK 1: CUSTOMERS' OWN CHIPS" size={46} bg={X.coral} o={on(f, t.risk84, 8)} />
        <Tag x={560} y={G + 80} text="BUILDING ITS OWN" size={36} bg={X.ink} o={on(f, t.own85, 8)} />
      </g>}

      {/* ---------------- C) risk 2: China ---------------- */}
      {C > 0 && <g opacity={C}>
        <Road />
        <g transform="translate(960 760)">
          <rect x={-420} y={-300} width={30} height={300} fill={X.char} /><rect x={390} y={-300} width={30} height={300} fill={X.char} />
          <g transform={`rotate(${lerp(-80, 0, shut)} -390 -150)`}><rect x={-390} y={-170} width={780} height={40} rx={10} fill={X.coral} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-370 + k * 96} y={-170} width={40} height={40} fill="#fff" />)}</g>
          <Tag x={0} y={-340} text="TO CHINA" size={46} bg={X.ink} o={on(f, t.china86, 8)} />
          <g opacity={on(f, t.zero86, 8)}><circle cx={0} cy={60} r={90} fill="#fff" stroke={X.coral} strokeWidth={10} /><text y={92} textAnchor="middle" fill={X.coral} style={BB(90)}>$0</text></g>
        </g>
        <Tag x={960} y={300 + 40} text="RISK 2: CHINA" size={46} bg={X.coral} o={on(f, t.china86, 8)} />
      </g>}

      {/* ---------------- D) risk 3: the price ---------------- */}
      {D > 0 && <g opacity={D}>
        <Floor />
        {(() => { const h1 = 515, h2 = 419, base = 860, x1 = 640, x2 = 1260, hh = lerp(h1, h2, drop)
          return <g>
            <rect x={x1 - 130} y={base - h1} width={260} height={h1} rx={12} fill={X.lime} opacity={on(f, t.five87 - 2, 8)} />
            <Tag x={x1} y={base - h1 - 50} text="$5.15 TRILLION" size={44} bg={X.limeD} o={on(f, t.fifteen87, 8)} />
            <text x={x1} y={base + 60} textAnchor="middle" fill="#8E96A6" style={BB(40)} opacity={on(f, t.october87, 8)}>OCT 29</text>
            <g opacity={on(f, t.thirteen88 - 4, 8)}>
              <rect x={x2 - 130} y={base - hh} width={260} height={hh} rx={12} fill={X.coral} />
              <rect x={x2 - 130 + drop * 120} y={base - h1 - drop * 60} width={260} height={h1 - h2} rx={10} fill={X.coralL} opacity={on(f, t.gone88 - 2, 8)} />
              <text x={x2} y={base + 60} textAnchor="middle" fill="#8E96A6" style={BB(40)}>NOV 11</text>
              <Tag x={x2} y={base - hh + 60} text="≈ $4.2T" size={44} bg={X.coralD} o={on(f, t.four88, 8)} />
              <Tag x={x2 + 340} y={base - h1 - 70} text="≈ $1 TRILLION GONE" size={40} bg={X.red} o={on(f, t.gone88, 8)} />
            </g>
          </g> })()}
        <g transform={`rotate(${Math.sin(f / 4) * 6 * on(f, t.tested89, 8)} 1720 900)`}><Jar x={1720} y={G} s={0.5} fill={0.9} /></g>
        <Tag x={960} y={1000} text="RISK 3: THE PRICE" size={44} bg={X.coral} o={on(f, t.price87, 8)} />
      </g>}

      <Headline f={f} lines={[[c('s80'), 'WHERE IT IS HEADING', X.ink, 110], [t.risk84, 'THE RISKS', X.ink, 120], [c('s87'), 'THE PRICE', X.white, 120], [t.thirteen88, 'IN JUST 13 DAYS', X.white, 110]]} />
      <Mark f={f} at={(EXTRA['gx-future'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_FUTURE = makePiece('gx-future', 'Where it is heading: a road into a golden horizon with signposts lighting as named — VERA RUBIN SHIPPING, 2027 PLANNED, 2028 PLANNED; a truck crate tagged ≈ $108B EXPECTED for the next three months rolls up; a side road with a gaming PC, a workstation, a car and a robot: ≈ $7B in one quarter; risk 1: one of the two giant customer towers grows its own little chip workshop on its roof; risk 2: a gate on the road TO CHINA swings shut over a $0 dial; risk 3: a $5.15 TRILLION bar on OCT 29 next to a shorter ≈ $4.2T bar on NOV 11 with a coral chunk ≈ $1 TRILLION GONE breaking off, and your jar wobbling', {
  mood: 'light', Component: Future, beats: [...Object.values(K), ...(EXTRA['gx-future'] ?? [])],
  sfx: [['s86:zero', 'thud', 0.08], ['s88:gone', 'crack', 0.08]] })
