// ---------------------------------------------------------------- s132–s136: force four — trust
// A) s132–s134 a stone bridge over a river, built from bricks labelled STEADY PRICES, PAYS DEBTS, FOLLOWS RULES as
//              they are named; savers walk onto it carrying savings jars; a bridge = a bet the money holds tomorrow;
//              when trust is strong, more people step on and a demand flag rises.
// B) s135–s136 trust breaks: the bricks crack and the bridge sags at night; people rush off it toward a safe island
//              with a big US dollar note; the bolivar boat sinks lower as it is dumped.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { EXTRA } from './extra'
import { Headline, Person } from '../aimoney/common'
import { FLOOR, MapWall, Note, Tag, X, XDefs, XGrain, Mark, cues, fadeIn, scene, FONT } from './kit'

const K = {
  holding132: 's132:holding', bet132: 's132:bet', tomorrow132: 's132:tomorrow',
  savings133: 's133:savings', trust133: 's133:trust', prices133: 's133:prices', debts133: 's133:debts', rules133: 's133:rules',
  strong134: 's134:strong', world134: 's134:world', demand134: 's134:demand', price134: 's134:price',
  breaks135: 's135:breaks', rush135: 's135:rush', safer135: 's135:safer', dollars135: 's135:dollars',
  venezuela136: 's136:venezuela', soared136: 's136:soared', rid136: 's136:rid', further136: 's136:further',
}
// # a jar of savings
const Jar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-40} y={-100} width={80} height={100} rx={18} fill="#E6F2F7" stroke={X.seaD} strokeWidth={4} /><rect x={-36} y={-60} width={72} height={56} rx={12} fill={X.mustard} /><rect x={-44} y={-116} width={88} height={20} rx={6} fill={X.brown} /></g>

const Trust: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.breaks135 - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const bricks: [string, number][] = [['STEADY PRICES', t.prices133], ['PAYS ITS DEBTS', t.debts133], ['FOLLOWS RULES', t.rules133]]
  const walkers = Math.round(lerp(1, 4, easeInOut(span(f, t.strong134, t.demand134 + 6))))
  const flag = easeInOut(span(f, t.demand134 - 2, t.price134 + 10))
  const sag = easeInOut(span(f, t.breaks135, t.rush135 + 8))
  const run = easeInOut(span(f, t.rush135, t.dollars135 + 16))
  const sink = easeInOut(span(f, t.rid136, t.further136 + 14))
  // # the top of the deck at x (the arch is a quadratic from (200,760) through (960,620) to (1720,760))
  const deck = (x: number) => { const u = (x - 200) / 1520; return 760 - 560 * u * (1 - u) - 30 }
  // # the arch of the bridge
  const Bridge: React.FC<{ s: number; dark?: boolean }> = ({ s, dark }) => (
    <g>
      <path d={`M200 ${FLOOR - 140} Q960 ${FLOOR - 420 + s * 220} 1720 ${FLOOR - 140}`} stroke={dark ? '#6B7488' : X.paperDD} strokeWidth={60} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((k) => { const x = 560 + k * 400, u = (x - 200) / 1520, y = 760 - (560 - s * 220) * u * (1 - u) + 100 + s * (220 + k * 30), o = dark ? 1 - s * 0.85 : on(f, bricks[k][1] - 2, 8)
        return o > 0.01 && <g key={k} opacity={o} transform={`translate(${x} ${y}) rotate(${dark ? (k - 1) * 10 * s : 0})`}>
          <rect x={-170} y={-48} width={340} height={96} rx={10} fill={dark ? '#8D97A8' : X.mustardL} stroke={dark ? '#5E687A' : X.mustardD} strokeWidth={5} />
          <text y={14} textAnchor="middle" fill={X.ink} style={{ font: `400 40px ${FONT.big}`, letterSpacing: 2 }}>{bricks[k][0]}</text>
          {dark && <path d="M-40 -48 L-10 -10 L-30 10 L0 48" stroke={X.ink} strokeWidth={5} fill="none" opacity={s} />}
        </g> })}
    </g>
  )
  return (
    <g>
      <XDefs />
      {/* ---------------- A) a bridge of trust ---------------- */}
      {A > 0 && <g opacity={A}>
        <MapWall />
        <rect y={FLOOR - 60} width={1920} height={240} fill={X.seaL} /><rect y={FLOOR - 60} width={1920} height={12} fill={X.sea} />
        <Bridge s={0} />
        {Array.from({ length: walkers }, (_, k) => { const x = 420 + k * 330; return <g key={k} opacity={on(f, t.savings133 - 2 + k * 4, 6)}>
          <Person f={f} who={['investorF', 'worker', 'owner', 'investor'][k]} beats={[[0, 'carry', 'smiling']]} x={x} y={deck(x)} s={0.42} />
          <Jar x={x + 44} y={deck(x) - 150} s={0.55} />
        </g> })}
        <Tag x={960} y={300} text="A BET IT HOLDS ITS VALUE" size={48} bg={X.ink} o={on(f, t.bet132, 8) * (1 - on(f, t.savings133 - 4, 8))} />
        <g opacity={on(f, t.strong134 - 2, 8)}><rect x={1690} y={FLOOR - 560} width={10} height={420} fill={X.inkSoft} /><g transform={`translate(1700 ${FLOOR - 260 - flag * 260})`}><path d="M0 0 L120 0 L100 36 L120 72 L0 72 Z" fill={X.jade} /><text x={56} y={50} textAnchor="middle" fill="#fff" style={{ font: `400 36px ${FONT.big}` }}>DEMAND</text></g></g>
      </g>}

      {/* ---------------- B) trust breaks: a rush to safety ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <MapWall dark />
        <rect y={FLOOR - 60} width={1920} height={240} fill={X.seaD} />
        <Bridge s={sag} dark />
        <g transform="translate(1640 820)"><ellipse rx={260} ry={60} fill="#C9B48C" /><Note x={0} y={-90} s={0.8} color={X.jade} value="US$" sym="$" /><Tag x={0} y={60} text="SOMETHING SAFER" size={36} bg={X.jadeD} o={on(f, t.safer135, 8)} /></g>
        {[0, 1, 2].map((k) => <Person key={k} f={f} who={['investorF', 'worker', 'owner'][k]} beats={[[0, 'runA', 'worried', 'runB', 8]]} x={lerp(560 + k * 230, 1080 + k * 110, run)} y={1060} s={0.5} o={on(f, t.rush135 - 4, 6)} />)}
        <g opacity={on(f, t.venezuela136 - 4, 8)} transform={`translate(420 ${900 + sink * 90})`}>
          <path d="M-160 0 L160 0 L120 60 L-120 60 Z" fill={X.sea} /><text y={44} textAnchor="middle" fill="#fff" style={{ font: `400 44px ${FONT.big}` }}>Bs</text>
          {[0, 1, 2].map((k) => <Note key={k} x={-80 + k * 80} y={-30 - ((f * 3 + k * 40) % 140)} s={0.2} color={X.sea} value="" sym="Bs" o={on(f, t.rid136, 6) * (1 - ((f * 3 + k * 40) % 140) / 140)} />)}
        </g>
        <Tag x={960} y={300} text="EVERYONE SELLS → PRICE FALLS" size={40} bg={X.red} o={on(f, t.further136 - 4, 8)} />
      </g>}

      <Headline f={f} lines={[[t.holding132, 'A BET ON TOMORROW', X.ink, 108], [t.breaks135, 'WHEN TRUST BREAKS', X.white, 108]]} />
      <Mark f={f} at={(EXTRA['fx-trust'] ?? []).map(c)} />
      <XGrain />
    </g>
  )
}

export const FX_TRUST = makePiece('fx-trust', "Force four, trust: a stone bridge over a river whose bricks read STEADY PRICES, PAYS ITS DEBTS and FOLLOWS RULES as named; savers carrying jars walk onto it and a DEMAND flag rises; at night trust breaks — the bricks crack, the bridge sags and people run off toward a sandy island holding a big US dollar note (something safer); a bolivar boat sinks as notes are thrown off it, everyone sells and the price falls", {
  mood: 'light', Component: Trust, beats: [...Object.values(K), ...(EXTRA['fx-trust'] ?? [])],
  sfx: [['s133:rules', 'thud', 0.08], ['s135:breaks', 'crack', 0.1], ['s136:further', 'whoosh', 0.08]] })
