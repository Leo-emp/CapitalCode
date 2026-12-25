// ---------------------------------------------------------------- s105–s111: buying where people gather
// One desk-town street that fills place by place, each on its year and price:
//   2014 a block-cube world (MINECRAFT) $2.5B · 2016 a tower of job-profile cards (LINKEDIN) $26.2B ·
//   2018 a code library with stacked code pages (GITHUB) $7.5B · 2023 a big arcade (ACTIVISION BLIZZARD) $68.7B,
//   the biggest; on "people" crowds of little figures stream into the four places; on "biggest bet" a lab-shaped
//   shadow with a question mark slides in at the end of the street.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Cubes, Pad } from './hook'
import { BB, Block, Cal, Defs, Desk, Doc, G, Grain, K, Mark, Shade, Tag, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, span, clamp01 } from './kit'

const M = {
  bought105: 's105:bought', places105: 's105:places', people105: 's105:people', time105: 's105:time',
  fourteen106: 's106:fourteen', mojang106: 's106:mojang', minecraft106: 's106:minecraft', five106: 's106:five', billion106: 's106:billion',
  sixteen107: 's107:sixteen', two107: 's107:two', billion107: 's107:billion', linkedin107: 's107:linkedin', working107: 's107:working',
  eighteen108: 's108:eighteen', github108: 's108:github', programmers108: 's108:programmers', code108: 's108:code', five108: 's108:five', billion108: 's108:billion',
  twentythree109: 's109:twentythree', biggest109: 's109:biggest', activision109: 's109:activision', blizzard109: 's109:blizzard', seven109: 's109:seven', billion109: 's109:billion',
  people110: 's110:people', services110: 's110:services', day110: 's110:day',
  biggest111: 's111:biggest', bet111: 's111:bet', come111: 's111:come',
}
const EXTRA: string[] = ["s109:buying","s110:brought"]

const Buys: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const X = [300, 740, 1180, 1620]
  const appear = [t.mojang106, t.sixteen107 + 6, t.github108, t.activision109]
  const nameAt = [t.minecraft106, t.linkedin107, t.github108, t.activision109]
  const price: [number, string, string][] = [[t.five106, '$2.5B', '2014'], [t.billion107, '$26.2B', '2016'], [t.five108, '$7.5B', '2018'], [t.seven109, '$68.7B', '2023']]
  const names = ['MINECRAFT', 'LINKEDIN', 'GITHUB', 'ACTIVISION BLIZZARD']
  const stream = easeInOut(span(f, t.people110 - 4, t.day110 + 20))
  const shadow = easeOut(span(f, t.biggest111 - 4, t.bet111 + 12))
  const away = on(f, t.biggest111 - 6, 10)
  return (
    <g>
      <Defs />
      <Desk f={f} window={false} />
      <rect x={0} y={G - 14} width={1920} height={14} fill={K.oakD} opacity={0.35} />
      <g opacity={1 - away * 0.75}>
        {/* 1) block-cube world */}
        <g opacity={on(f, appear[0] - 4, 8)}><Cubes x={X[0]} y={G} s={1.05} p={easeOut(span(f, appear[0] - 4, appear[0] + 14))} /></g>
        {/* 2) a tower of job-profile cards */}
        <g opacity={on(f, appear[1] - 4, 8)}><Block x={X[1]} y={G} w={300} h={440} color={K.cobaltL} roof={K.cobaltD} lit={0.3} />{[0, 1].map((k) => <Doc key={k} x={X[1] + (k ? 60 : -60)} y={G - 220 - k * 60} s={0.5} kind="profile" r={k ? 6 : -6} o={on(f, appear[1] + 4 + k * 4, 8)} />)}</g>
        {/* 3) a code library */}
        <g opacity={on(f, appear[2] - 4, 8)}><Block x={X[2]} y={G} w={300} h={360} color="#3B3F55" roof={K.ink} lit={0.1} />{[0, 1, 2].map((k) => <Doc key={k} x={X[2] - 70 + k * 70} y={G - 170} s={0.42} kind="code" r={(k - 1) * 5} o={on(f, t.code108 - 4 + k * 3, 8)} />)}</g>
        {/* 4) the arcade, biggest */}
        <g opacity={on(f, appear[3] - 4, 8)} transform={`translate(${X[3]} ${G}) scale(${lerp(0.7, 1, on(f, t.biggest109 - 4, 14))})`}><Shade x={0} y={0} w={380} />
          <rect x={-170} y={-520} width={340} height={520} rx={14} fill={K.tomato} /><path d="M-190 -520 L0 -620 L190 -520 Z" fill={K.tomatoD} />
          <rect x={-130} y={-440} width={260} height={180} rx={12} fill="#20283D" />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={-110 + k * 46} y={-400 + 20 * Math.sin(f / 6 + k)} width={30} height={30} rx={6} fill={[K.mustard, K.sage, K.cobaltL, K.tomatoL, '#fff'][k]} />)}
          <Pad x={0} y={-150} s={0.8} /><rect x={-50} y={-90} width={100} height={90} fill={K.tomatoD} /></g>
        {names.map((n, k) => <Tag key={k} x={X[k]} y={k === 3 ? 230 : 300} text={`${n} · ${price[k][2]}`} size={k === 3 ? 32 : 38} bg={K.ink} o={on(f, nameAt[k] - 2, 8)} />)}
        {price.map(([a, p, y], k) => <g key={k} opacity={on(f, a - 2, 8)} transform={`translate(${X[k]} ${k === 3 ? 320 : 390}) scale(${pop(f, a - 2, 12)})`}><rect x={-100} y={-40} width={200} height={80} rx={40} fill={k === 3 ? K.tomatoD : K.sageD} /><text y={20} textAnchor="middle" fill="#fff" style={BB(56)}>{p}</text></g>)}
        <Tag x={X[3]} y={1010} text="ITS BIGGEST DEAL EVER" size={36} bg={K.tomatoD} o={on(f, t.biggest109 - 2, 8) * (1 - on(f, t.people110 - 4, 8))} />
        {stream > 0 && Array.from({ length: 16 }, (_, k) => { const lane = k % 4, q = clamp01(stream * 1.6 - Math.floor(k / 4) * 0.2); return <Mini key={k} look={['buyer', 'worker', 'investor', 'owner'][k % 4]} x={lerp(X[lane] + (k % 2 ? 260 : -260), X[lane] + (Math.floor(k / 4) - 1.5) * 50, q)} y={G + 100} scale={0.6} frame={f} seed={500 + k} /> })}
        <Tag x={960} y={1052} text="MORE PEOPLE EVERY DAY" size={34} bg={K.ink} o={on(f, t.services110 - 2, 8) * (1 - away)} />
      </g>
      {shadow > 0 && <g transform={`translate(${lerp(2300, 960, shadow)} ${G})`}><path d="M-300 0 L-300 -420 L0 -560 L300 -420 L300 0 Z" fill={K.ink} opacity={0.75} /><text y={-200} textAnchor="middle" fill="#fff" style={BB(220)}>?</text></g>}
      <Headline f={f} lines={[[t.bought105, 'BUYING WHERE PEOPLE GATHER', K.ink, 96], [t.biggest111, 'THE BIGGEST BET', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_BUYS = makePiece('mw-buys', 'Buying where people gather: a desk-town street fills place by place on its year and price — a block-cube world (MINECRAFT, 2014 $2.5B), a tower with job-profile cards (LINKEDIN, 2016 $26.2B), a dark code library with code pages (GITHUB, 2018 $7.5B), a big red arcade with a game screen and pad (ACTIVISION BLIZZARD, 2023 $68.7B, ITS BIGGEST DEAL EVER); crowds of little figures stream into the four places (MORE PEOPLE EVERY DAY); the street dims and a dark lab-shaped shadow with a question mark slides in (THE BIGGEST BET)', {
  mood: 'light', Component: Buys, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s109:seven', 'cash', 0.08], ['s111:bet', 'thud', 0.06]] })
