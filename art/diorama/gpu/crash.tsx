// ---------------------------------------------------------------- s39–s44: the wild ride — your jar on the price line
// A) s39–s42  a night chart wall: the price line draws from 1999 up to the October 2007 high; your jar rides its tip and
//             fills (≈ $40,000); the line plunges to November 2008 and the jar drains to ≈ $6,000; a red −85% bracket.
// B) s43      you, holding the nearly empty jar in the dark, nervous; a "?" proof sign stays blank.
// C) s44      dawn: the wall warms up, the line turns lime and starts climbing; a chip glows at the horizon — 2012.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Chip, Floor, Jar, Line, Mark, Tag, X, XDefs, XGrain, BB, G, cues, fadeIn, scene } from './kit'

const K = {
  share39: 's39:share', ride39: 's39:ride',
  high40: 's40:high', october40: 's40:october', thousand40: 's40:thousand', forty40: 's40:forty',
  crisis41: 's41:crisis', november41: 's41:november', down41: 's41:down', six41: 's41:six',
  fall42: 's42:fall', eightyfive42: 's42:eightyfive', percent42: 's42:percent',
  own43: 's43:own', watch43: 's43:watch', disappear43: 's43:disappear', proof43: 's43:proof', pay43: 's43:pay',
  twelve44: 's44:twelve', paid44: 's44:paid', planned44: 's44:planned',
}
// # chart frame: x from 1999 (x=260) to 2009 (x=1660); value axis: $1k → y 820, $40k → y 340
const PTS: [number, number][] = [[260, 830], [520, 790], [700, 740], [900, 670], [1100, 590], [1300, 450], [1420, 700], [1500, 820]]

const Crash: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s43') - 4, BC = c('s44') - 4
  const A = scene(f, -20, AB), B = scene(f, AB, BC), C = fadeIn(f, BC)
  const up = span(f, t.ride39 - 6, t.forty40 + 4), down = span(f, t.crisis41 - 2, t.six41 + 4)
  const p = (up * 5 + down * 2) / 7
  const n = (PTS.length - 1) * p, i = Math.min(PTS.length - 2, Math.floor(n)), u = n - i
  const tip: [number, number] = [lerp(PTS[i][0], PTS[i + 1][0], u), lerp(PTS[i][1], PTS[i + 1][1], u)]
  const val = down > 0 ? lerp(39540, 5900, easeInOut(down)) : lerp(1000, 39540, easeInOut(up))
  const label = f >= t.six41 - 2 ? '≈ $6,000' : f >= t.forty40 - 2 ? '≈ $40,000' : '$1,000'
  const dawn = on(f, t.twelve44 - 4, 20)
  return (
    <g>
      <XDefs bg={X.char} />
      {/* ---------------- A) up and down ---------------- */}
      {A > 0 && <g opacity={A}>
        <Floor />
        {[['1999', 260], ['2007', 1300], ['2008', 1500]].map(([y, x], k) => <text key={k} x={x as number} y={950} textAnchor="middle" fill="#8E96A6" style={BB(40)} opacity={k === 0 ? 1 : on(f, k === 1 ? t.october40 : t.november41, 8)}>{y}</text>)}
        <Line pts={PTS.slice(0, 6)} p={up} color={X.lime} w={10} />
        {down > 0 && <Line pts={PTS.slice(5)} p={down} color={X.coral} w={10} />}
        {label && <Jar x={tip[0]} y={tip[1] - 26} s={0.5} fill={val / 39540} label={label} />}
        <g opacity={on(f, t.fall42 - 2, 8)}>
          <path d="M1600 450 L1640 450 L1640 820 L1600 820" stroke={X.coral} strokeWidth={8} fill="none" />
          <text x={1680} y={670} fill={X.coral} style={BB(110)}>−85%</text>
        </g>
        <Tag x={760} y={1030} text="SHARE PRICE (YOUR $1,000)" size={36} bg={X.charL} o={on(f, t.share39, 8)} />
      </g>}

      {/* ---------------- B) holding on in the dark ---------------- */}
      {B > 0 && <g opacity={B}>
        <Floor />
        <Person f={f} who="investor" beats={[[0, 'hold', 'worried'], [t.disappear43, 'nervous', 'worried'], [t.proof43, 'despair', 'worried']]} x={720} y={1060} s={0.9} />
        <Jar x={980} y={G} s={0.75} fill={0.15} label="≈ $6,000" crack={on(f, t.disappear43, 10)} />
        <g transform="translate(1600 420)" opacity={on(f, t.proof43 - 4, 8)}>
          <rect x={-170} y={-120} width={340} height={240} rx={16} fill={X.charL} stroke="#58616F" strokeWidth={6} />
          <text y={50} textAnchor="middle" fill="#8E96A6" style={BB(150)}>?</text>
          <Tag x={0} y={190} text="NO PROOF IT WILL PAY" size={34} bg={X.coralD} />
        </g>
      </g>}

      {/* ---------------- C) 2012: dawn ---------------- */}
      {C > 0 && <g opacity={C}>
        <rect width={1920} height={1080} fill="url(#gx-night)" />
        <rect width={1920} height={1080} fill="url(#gx-dusk)" opacity={dawn} />
        <circle cx={1420} cy={G} r={lerp(60, 200, dawn)} fill={X.butter} opacity={0.85 * dawn} />
        <rect y={G} width={1920} height={180} fill="#3A3226" opacity={0.85} />
        <Line pts={[[200, 780], [500, 800], [800, 760], [1100, 700], [1400, 560]]} p={span(f, t.paid44 - 4, t.planned44 + 10)} color={X.limeD} w={12} />
        <Chip x={1420} y={460} s={0.55} lit={on(f, t.paid44, 12)} o={on(f, t.paid44 - 4, 8)} />
        <Tag x={1420} y={260} text="2012" size={70} bg={X.ink} o={on(f, t.twelve44, 8)} />
        <Tag x={700} y={360} text="NOBODY PLANNED THIS" size={44} bg={X.coralD} o={on(f, t.planned44, 8)} />
      </g>}

      <Headline f={f} lines={[[c('s39'), 'A WILD RIDE', X.white, 120], [t.crisis41, 'THE FINANCIAL CRISIS', X.white, 110], [c('s43'), 'WOULD YOU HOLD ON?', X.white, 110], [t.twelve44, 'THEN THE BET PAID OFF', X.ink, 104]]} />
      <Mark f={f} at={(EXTRA['gx-crash'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const GX_CRASH = makePiece('gx-crash', 'The wild ride: on a night chart wall the share-price line draws from 1999 up to the October 2007 high with your jar riding its tip and filling to ≈ $40,000, then plunges red to November 2008 as the jar drains to ≈ $6,000, a red −85% bracket; you hold the nearly empty cracked jar in the dark, nervous, beside a blank ? sign, no proof it will pay; dawn breaks, the line turns lime and climbs, a chip glows at the horizon — 2012, nobody planned this', {
  mood: 'dark', Component: Crash, beats: [...Object.values(K), ...(EXTRA['gx-crash'] ?? [])],
  sfx: [['s41:crisis', 'impact', 0.08], ['s44:paid', 'riser', 0.06]] })
