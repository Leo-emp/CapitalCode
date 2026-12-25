// ---------------------------------------------------------------- s27–s35: the big number is mostly history
// A) s27–s30 a vintage 1949 desk in sepia light: a calendar page APRIL 1949, a brass plaque "$1 = ¥360" bolted
//            to the wall with a chain and padlock; on 1971 the chain snaps; on 1973 the plaque lifts off on a
//            red balloon — the price floats.
// B) s31–s34 two towers of yen coins side by side: 1949 = 360 (tall), TODAY = 158 (shorter); then a single yen
//            coin grows to more than twice its size: one yen now buys 2.28× as many dollars.
// C) s35     the small unit: a tiny yen coin sits on a doorstep that was never reset (a "RESET" button greyed).
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { Coin, FLOOR, MapWall, Tag, Tick, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  answer27: 's27:answer', choice27: 's27:choice', ago27: 's27:ago',
  war28: 's28:war', april28: 's28:april', fixed28: 's28:fixed', sixty28: 's28:sixty', dollar28: 's28:dollar',
  stayed29: 's29:stayed', twenty29: 's29:twenty', broke29: 's29:broke', seventyone29: 's29:seventyone',
  seventythree30: 's30:seventythree', floated30: 's30:floated', demand30: 's30:demand',
  number31: 's31:number',
  fortynine32: 's32:fortynine', sixty32: 's32:sixty', today32: 's32:today', fiftyeight32: 's32:fiftyeight',
  weaker33: 's33:weaker', stronger33: 's33:stronger',
  twice34: 's34:twice', dollars34: 's34:dollars',
  small35: 's35:small', unit35: 's35:unit', reset35: 's35:reset',
}
// # a sepia office wall with a window
const Office: React.FC = () => (
  <g>
    <rect width={1920} height={FLOOR} fill="#EAD9B8" />
    {Array.from({ length: 24 }, (_, k) => <rect key={k} x={k * 80} y={0} width={2} height={FLOOR} fill="#D6C29C" />)}
    <g transform="translate(1380 200)"><rect x={-14} y={-14} width={388} height={328} rx={8} fill="#B79A6C" /><rect width={360} height={300} fill="#F3E2C0" /><rect x={175} width={10} height={300} fill="#B79A6C" /><rect y={145} width={360} height={10} fill="#B79A6C" /></g>
    <rect y={FLOOR - 26} width={1920} height={26} fill="#B79A6C" /><rect y={FLOOR} width={1920} height={180} fill="#8F7148" />
  </g>
)
const Cal: React.FC<{ x: number; y: number; top: string; big: string; o?: number; s?: number }> = ({ x, y, top, big, o = 1, s = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-170} width={300} height={340} rx={16} fill="#000" opacity={0.12} transform="translate(8 10)" />
    <rect x={-150} y={-170} width={300} height={340} rx={16} fill={X.paperL} />
    <rect x={-150} y={-170} width={300} height={90} rx={16} fill={X.red} /><rect x={-150} y={-100} width={300} height={20} fill={X.red} />
    <text y={-108} textAnchor="middle" fill="#fff" style={{ font: `400 52px ${FONT.big}`, letterSpacing: 4 }}>{top}</text>
    <text y={90} textAnchor="middle" fill={X.ink} style={{ font: `400 130px ${FONT.big}` }}>{big}</text>
  </g>
)

const History: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.number31 - 4, BC = t.small35 - 6
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const snap = on(f, t.broke29, 8)
  const lift = easeInOut(span(f, t.floated30 - 4, t.demand30 + 10))
  const h360 = lerp(0, 1, easeInOut(span(f, t.fortynine32, t.sixty32 + 6))), h158 = lerp(0, 1, easeInOut(span(f, t.today32, t.fiftyeight32 + 6)))
  const grow = easeInOut(span(f, t.twice34 - 4, t.twice34 + 14))
  const yearTop = f < t.april28 - 2 ? 'LONG AGO' : f < t.seventyone29 - 2 ? 'APRIL' : f < t.seventythree30 - 2 ? 'AUGUST' : 'FEBRUARY'
  const yearBig = f < t.april28 - 2 ? '?' : f < t.seventyone29 - 2 ? '1949' : f < t.seventythree30 - 2 ? '1971' : '1973'
  return (
    <g>
      <XDefs />
      {/* ---------------- A) fixed at 360 in 1949, floating from 1973 ---------------- */}
      {A > 0 && <g opacity={A}>
        <Office />
        <Cal x={400} y={560} top={yearTop} big={yearBig} o={on(f, t.choice27 - 4, 8)} />
        {/* the plaque on a chain, then on a balloon */}
        <g transform={`translate(1000 ${lerp(560, 470, lift)})`} opacity={on(f, t.fixed28 - 4, 8)}>
          {lift > 0.01 && <g opacity={lift}><line x1={0} y1={-110} x2={0} y2={-150} stroke={X.ink} strokeWidth={4} /><ellipse cx={-230} cy={-170} rx={56} ry={66} fill={X.red} /><line x1={-230} y1={-104} x2={-230} y2={-110} stroke={X.ink} strokeWidth={4} /><ellipse cx={230} cy={-170} rx={56} ry={66} fill={X.red} /><ellipse cx={-248} cy={-192} rx={12} ry={18} fill="#fff" opacity={0.4} /><ellipse cx={212} cy={-192} rx={12} ry={18} fill="#fff" opacity={0.4} /></g>}
          <rect x={-260} y={-110} width={520} height={220} rx={20} fill="url(#fx-gold)" stroke={X.mustardD} strokeWidth={8} />
          {[-230, 230].map((d) => <circle key={d} cx={d} cy={-80} r={10} fill={X.mustardD} />)}
          <text y={40} textAnchor="middle" fill={X.ink} style={{ font: `400 120px ${FONT.big}`, letterSpacing: 4 }}>{on(f, t.sixty28 - 2, 6) > 0.5 ? '$1 = ¥360' : 'FIXED'}</text>
        </g>
        {/* chain + padlock to the floor; snaps in 1971 */}
        <g opacity={on(f, t.stayed29 - 4, 8) * (1 - lift)}>
          {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={1000 + (snap ? (k < 3 ? -k * 8 : k * 14) : 0)} cy={690 + k * 34 + snap * k * 6} rx={14} ry={20} fill="none" stroke={X.inkSoft} strokeWidth={8} transform={snap && k === 3 ? `rotate(40 1000 ${690 + k * 34})` : undefined} />)}
          <g transform={`translate(1000 ${FLOOR - 50})`}><rect x={-40} y={-30} width={80} height={60} rx={10} fill={X.mustardD} /><path d="M-24 -30 Q-24 -70 0 -70 Q24 -70 24 -30" fill="none" stroke={X.inkSoft} strokeWidth={10} /></g>
        </g>
        <Tag x={1000} y={830} text="FLOATS WITH SUPPLY & DEMAND" size={44} bg={X.jadeD} o={on(f, t.floated30 + 4, 8)} />
        <Person f={f} who="worker" beats={[[0, 'idle', 'neutral'], [t.fixed28, 'point', 'neutral'], [t.broke29, 'shock', 'shocked'], [t.floated30, 'lookFar', 'smiling']]} x={1560} y={1060} s={0.76} />
      </g>}

      {/* ---------------- B) 360 then, 158 now: the yen got stronger ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall />
        {[[560, 360, h360, '1949', X.inkSoft], [1000, 158, h158, 'TODAY', X.red]].map(([x, n, h, lab, col], k) => { const rows = Math.round(((n as number) / 360) * 14 * (h as number))
          return <g key={k} opacity={on(f, k ? t.today32 - 4 : t.fortynine32 - 4, 8)}>
            {Array.from({ length: rows }, (_, j) => <g key={j}><ellipse cx={x as number} cy={FLOOR - 20 - j * 34} rx={90} ry={22} fill={X.mustardD} /><ellipse cx={x as number} cy={FLOOR - 28 - j * 34} rx={90} ry={22} fill={X.mustard} /></g>)}
            <Tag x={x as number} y={FLOOR - 70 - rows * 34} text={`¥${n} = $1`} size={52} bg={col as string} o={h as number} />
            <Tag x={x as number} y={FLOOR + 70} text={lab as string} size={46} bg={X.ink} />
          </g> })}
        <g opacity={on(f, t.weaker33 - 4, 8)}>
          <Coin x={1520} y={600} r={lerp(70, 160, grow)} label="¥1" />
          <Tag x={1520} y={860} text={grow > 0.5 ? '2.28× MORE DOLLARS' : 'STRONGER'} size={46} bg={X.jadeD} o={on(f, t.stronger33, 8)} />
        </g>
      </g>}

      {/* ---------------- C) a small unit, never reset ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <MapWall />
        <Coin x={760} y={700} r={80} label="¥1" />
        <Tag x={760} y={830} text="SMALL UNIT" size={46} bg={X.red} o={on(f, t.unit35 - 2, 8)} />
        <g opacity={on(f, t.reset35 - 6, 8)}>
          <rect x={1080} y={560} width={360} height={200} rx={30} fill={X.paperD} stroke={X.paperDD} strokeWidth={6} />
          <circle cx={1260} cy={660} r={70} fill={X.inkL} /><text x={1260} y={680} textAnchor="middle" fill="#fff" style={{ font: `400 50px ${FONT.big}`, letterSpacing: 3 }}>RESET</text>
          <Tag x={1260} y={830} text="NEVER PRESSED" size={42} bg={X.inkSoft} />
        </g>
      </g>}

      <Headline f={f} lines={[[t.answer27, 'A CHOICE FROM 1949', X.ink, 108], [t.number31, 'THE YEN GOT STRONGER', X.ink, 104], [t.small35, 'JUST A SMALL UNIT', X.ink, 108]]} />
      <Mark f={f} at={(EXTRA['fx-history'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_HISTORY = makePiece('fx-history', "The big number is history: a sepia 1949 office with an APRIL 1949 calendar and a brass plaque $1 = ¥360 chained and padlocked to the floor; the calendar turns to 1971 and the chain snaps; in 1973 the plaque floats up on a red balloon (floats with supply and demand); two towers of yen coins, 1949 = 360 and today = 158; a yen coin grows to more than twice its size (2.28× more dollars); a tiny yen coin beside a grey RESET button that was never pressed", {
  mood: 'light', Component: History, beats: [...Object.values(K), ...(EXTRA['fx-history'] ?? [])],
  sfx: [['s28:sixty', 'thud', 0.1], ['s29:broke', 'crack', 0.1], ['s30:floated', 'swish', 0.08], ['s34:twice', 'riser', 0.08]] })
