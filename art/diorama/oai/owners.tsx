// ---------------------------------------------------------------- s110–s134: who owns it now
// A) s110–s114 the old capped box is too small (money sacks bump its glass ceiling, "got in the way"); October 2025: the box
//            becomes a tower with share tickets (OPENAI GROUP PBC); a PUBLIC MISSION badge; the greenhouse on top is renamed
//            OPENAI FOUNDATION.
// B) s115–s122 one pizza of 100 slices: FOUNDATION 26 (mint), MICROSOFT 27 (sky), EVERYONE ELSE 47 (coral), each cut on its
//            number; the Foundation picks the board (a rope to board chairs); MICROSOFT · UNTIL 2032 key; the Foundation's slice
//            becomes a ≈$130B stake.
// C) s123–s128 a staircase of value: $157B (Oct 2024) → $300B (Apr 2025) → $500B (Oct 2025) → $852B (Mar 2026, $122B raised).
// D) s129–s134 three big sacks AMAZON, NVIDIA, SOFTBANK (+ MICROSOFT); SOFTBANK $30B; 30 ÷ 852 ≈ 3.5% → 3.5¢ OF EVERY $1;
//            $852B ÷ 900 MILLION USERS ≈ $947 PER WEEKLY USER.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Cal, Coin, Day, Defs, G, Grain, Greenhouse, Mark, O, Sack, Shade, Tag, Ticket, Tower, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'
import { Chair } from './hook'

const M = {
  raise110: 's110:raise', capped110: 's110:capped', way110: 's110:way',
  october111: 's111:october', changed111: 's111:changed', shape111: 's111:shape',
  underneath112: 's112:underneath', normal112: 's112:normal', shares112: 's112:shares', public112: 's112:public', corporation112: 's112:corporation',
  mission113: 's113:mission', profits113: 's113:profits',
  charity114: 's114:charity', renamed114: 's114:renamed', foundation114: 's114:foundation', top114: 's114:top',
  owns115: 's115:owns',
  foundation116: 's116:foundation', twentysix116: 's116:twentysix',
  microsoft117: 's117:microsoft', twentyseven117: 's117:twentyseven',
  employees118: 's118:employees', investors118: 's118:investors', fortyseven118: 's118:fortyseven',
  pizza119: 's119:pizza', hundred119: 's119:hundred', slices119: 's119:slices', everyone119: 's119:everyone',
  chooses120: 's120:chooses', board120: 's120:board',
  keeps121: 's121:keeps', right121: 's121:right', technology121: 's121:technology', thirtytwo121: 's121:thirtytwo',
  charity122: 's122:charity', stake122: 's122:stake', thirty122: 's122:thirty', billion122: 's122:billion',
  poured123: 's123:poured',
  price124: 's124:price', climbed124: 's124:climbed',
  twentyfour125: 's125:twentyfour', fiftyseven125: 's125:fiftyseven',
  april126: 's126:april', three126: 's126:three',
  october127: 's127:october', staff127: 's127:staff', five127: 's127:five',
  march128: 's128:march', raised128: 's128:raised', twentytwo128: 's128:twentytwo', fiftytwo128: 's128:fiftytwo',
  amazon129: 's129:amazon', nvidia129: 's129:nvidia', softbank129: 's129:softbank', microsoft129: 's129:microsoft',
  thirty130: 's130:thirty', softbank130: 's130:softbank',
  divided131: 's131:divided', half131: 's131:half', percent131: 's131:percent',
  cents132: 's132:cents', dollar132: 's132:dollar', worth132: 's132:worth',
  perspective133: 's133:perspective', divide133: 's133:divide', users133: 's133:users',
  fortyseven134: 's134:fortyseven', value134: 's134:value', user134: 's134:user',
}
const EXTRA: string[] = ["s113:must","s119:picture","s119:microsoft","s119:has","s120:foundation","s122:now","s123:new","s126:twentyfive","s127:twentyfive","s128:value","s131:fiftytwo","s132:softbank","s132:billion","s133:fiftytwo"]

// # a pizza with three slice groups; cut = how many groups are cut (0..3); pull spreads them
const Pizza: React.FC<{ x: number; y: number; r: number; cut: number; o?: number }> = ({ x, y, r, cut, o = 1 }) => {
  const parts: [number, number, string][] = [[0, 0.26, O.mintD], [0.26, 0.53, O.skyD], [0.53, 1, O.coral]]
  return <g opacity={o} transform={`translate(${x} ${y})`}><Shade x={0} y={r + 10} w={r * 2.2} />
    {parts.map(([a, b, col], k) => { const p = clamp01(cut - k), mid = (-Math.PI / 2) + Math.PI * 2 * ((a + b) / 2), d = 30 * p
      const pt = (u: number, rr = r) => `${Math.cos(-Math.PI / 2 + Math.PI * 2 * u) * rr} ${Math.sin(-Math.PI / 2 + Math.PI * 2 * u) * rr}`
      return <g key={k} transform={`translate(${Math.cos(mid) * d} ${Math.sin(mid) * d})`}><path d={`M0 0 L${pt(a)} A${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${pt(b)} Z`} fill={p > 0.5 ? col : O.sunL} stroke="#fff" strokeWidth={6} />
        {Array.from({ length: 5 }, (_, j) => { const u = a + (b - a) * (j + 0.5) / 5; return <circle key={j} cx={Math.cos(-Math.PI / 2 + Math.PI * 2 * u) * r * 0.62} cy={Math.sin(-Math.PI / 2 + Math.PI * 2 * u) * r * 0.62} r={r * 0.06} fill="#fff" opacity={0.35} /> })}</g> })}
  </g>
}

const Owners: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s115') - 4, BC = c('s123') - 4, CD = c('s129') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const tower = easeInOut(span(f, t.normal112 - 4, t.shares112 + 10))
  const cut = lerp(0, 1, on(f, t.twentysix116 - 2, 12)) + lerp(0, 1, on(f, t.twentyseven117 - 2, 12)) + lerp(0, 1, on(f, t.fortyseven118 - 2, 12))
  const steps: [string, string, number][] = [['$157B', 'OCT 2024', t.fiftyseven125], ['$300B', 'APR 2025', t.three126], ['$500B', 'OCT 2025', t.five127], ['$852B', 'MAR 2026', t.fiftytwo128]]
  return (
    <g>
      <Defs />
      {/* ---------------- A) October 2025: a normal company with shares ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} />
        <Greenhouse x={620} y={lerp(G - 250, G - 660 * tower + 380 * tower - 250, 0) + lerp(0, -190, tower)} s={0.55} sign={f >= t.renamed114 - 2 ? 'OPENAI FOUNDATION' : 'CHARITY'} glow={on(f, t.top114 - 4, 10) * 0.6} />
        <g opacity={1 - tower}><rect x={440} y={G - 250} width={360} height={250} rx={24} fill={O.coral} /><text x={620} y={G - 110} textAnchor="middle" fill="#fff" style={BB(48)}>CAPPED BOX</text>
          <rect x={430} y={G - 270} width={380} height={12} rx={6} fill={O.ink} />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${520 + k * 100} ${G - 300 - 20 * Math.abs(Math.sin(f / 6 + k))})`} opacity={on(f, t.raise110 - 4 + k * 3, 6)}><Sack x={0} y={0} s={0.3} text="$" /></g>)}
          <Tag x={1300} y={420} text="GOT IN THE WAY" size={46} bg={O.ink} o={on(f, t.way110 - 2, 8)} /></g>
        <g opacity={tower}><Tower x={620} y={G} w={380} h={lerp(250, 440, tower)} color={O.coral} lit={0.9} />
          {[0, 1, 2].map((k) => <Ticket key={k} x={1000 + k * 60} y={500 + k * 40} s={0.6} r={-8 + k * 8} o={on(f, t.shares112 + k * 3, 6)} />)}</g>
        <Cal x={1560} y={300} s={0.7} top="OCTOBER" big="2025" o={on(f, t.october111 - 4, 8)} />
        <Tag x={1250} y={G + 80} text="OPENAI GROUP · PUBLIC BENEFIT CORP" size={40} bg={O.coral} o={on(f, t.public112 - 2, 8)} />
        <g transform="translate(1500 640)" opacity={on(f, t.mission113 - 4, 8)}><circle r={100} fill={O.mintL} stroke={O.mintD} strokeWidth={8} /><text y={-10} textAnchor="middle" fill={O.ink} style={BB(40)}>PUBLIC</text><text y={34} textAnchor="middle" fill={O.ink} style={BB(40)}>MISSION</text></g>
      </g>}

      {/* ---------------- B) who owns what: the pizza ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} arches={false} />
        <g opacity={1 - on(f, t.chooses120 - 6, 8)}>
          <Pizza x={760} y={540} r={300} cut={cut} />
          <Tag x={1480} y={380} text="FOUNDATION ≈26%" size={50} bg={O.mintD} o={on(f, t.twentysix116 - 2, 8)} />
          <Tag x={1480} y={500} text="MICROSOFT ≈27%" size={50} bg={O.skyD} o={on(f, t.twentyseven117 - 2, 8)} />
          <Tag x={1480} y={620} text="EVERYONE ELSE ≈47%" size={50} bg={O.coral} o={on(f, t.fortyseven118 - 2, 8)} />
          <Tag x={1480} y={760} text="100 SLICES: 26 · 27 · 47" size={44} bg={O.ink} o={on(f, t.slices119 - 2, 8)} />
        </g>
        {f >= t.chooses120 - 8 && <g opacity={on(f, t.chooses120 - 6, 8)}>
          <Greenhouse x={480} y={G} s={0.7} sign="FOUNDATION" />
          {[0, 1, 2, 3].map((k) => <Chair key={k} x={1060 + k * 160} y={G} s={0.55} color={on(f, t.board120 + k * 3, 8) > 0.5 ? O.mintD : O.stoneD} />)}
          <path d={`M620 600 Q900 ${400} ${lerp(620, 1300, on(f, t.board120 - 2, 16))} 640`} stroke={O.mintD} strokeWidth={10} fill="none" strokeDasharray="20 12" />
          <Tag x={1300} y={420} text="PICKS THE BOARD" size={44} bg={O.mintD} o={on(f, t.board120, 8) * (1 - on(f, t.keeps121 - 4, 8))} />
          <Tag x={1300} y={420} text="MICROSOFT: TECH ACCESS UNTIL 2032" size={42} bg={O.skyD} o={on(f, t.technology121 - 2, 8) * (1 - on(f, t.stake122 - 4, 8))} />
          <g opacity={on(f, t.stake122 - 4, 8)}><Sack x={1300} y={500} s={0.8} text="≈$130B" color={O.mintD} /><Tag x={1300} y={560} text="THE CHARITY'S STAKE" size={40} bg={O.ink} /></g>
        </g>}
      </g>}

      {/* ---------------- C) the price climbs ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} />
        {steps.map(([v, d, a], k) => { const h = [157, 300, 500, 852][k] * 0.62; return <g key={k} opacity={on(f, a - 4, 8)}>
          <rect x={300 + k * 360} y={G - h * on(f, a - 4, 14)} width={260} height={h * on(f, a - 4, 14)} rx={18} fill={[O.skyD, O.mint, O.mintD, O.coral][k]} />
          <Tag x={430 + k * 360} y={G - h - 60} text={v} size={56} bg={O.ink} o={on(f, a, 8)} />
          <text x={430 + k * 360} y={G + 70} textAnchor="middle" fill={O.ink} style={BB(44, 2)}>{d}</text>
        </g> })}
        <Tag x={1510} y={G + 140} text="$122B RAISED" size={40} bg={O.coral} o={on(f, t.twentytwo128 - 2, 8)} />
        <text x={1210} y={G + 140} textAnchor="middle" fill={O.ink2} style={BB(34, 2)} opacity={on(f, t.staff127 - 2, 8) * (1 - on(f, t.march128 - 2, 8))}>STAFF SHARE SALE</text>
      </g>}

      {/* ---------------- D) who paid in, and what it means per user ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Day f={f} arches={false} />
        <g opacity={1 - on(f, t.divided131 - 6, 8)}>
          {[['AMAZON', t.amazon129, O.sunD], ['NVIDIA', t.nvidia129, O.mintD], ['SOFTBANK', t.softbank129, O.coral], ['MICROSOFT', t.microsoft129, O.skyD]].map(([n, a, col], k) => <g key={k} opacity={on(f, (a as number) - 2, 8)}><Sack x={360 + k * 400} y={G} s={k === 3 ? 0.6 : 0.95} text="" color={col as string} /><Tag x={360 + k * 400} y={G + 80} text={n as string} size={42} bg={O.ink} /></g>)}
          <Tag x={1160} y={500} text="$30B" size={70} bg={O.coral} o={on(f, t.thirty130 - 2, 8)} />
        </g>
        {f >= t.divided131 - 8 && <g opacity={on(f, t.divided131 - 6, 8) * (1 - on(f, t.perspective133 - 6, 8))}>
          <Tag x={960} y={420} text="30 ÷ 852 ≈ 3.5%" size={72} bg={O.ink} />
          <Coin x={960} y={680} r={120} label="$1" /><Tag x={960} y={860} text="SOFTBANK: ≈3.5¢ OF EVERY $1" size={48} bg={O.coral} o={on(f, t.cents132 - 2, 8)} />
        </g>}
        {f >= t.perspective133 - 8 && <g opacity={on(f, t.perspective133 - 6, 8)}>
          <Tower x={480} y={G} w={300} h={560} name="$852B" color={O.mint} lit={0.8} />
          <g opacity={on(f, t.users133 - 4, 8)}>{Array.from({ length: 30 }, (_, k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k % 6]} x={900 + (k % 10) * 90} y={520 + Math.floor(k / 10) * 130} scale={0.55} frame={f} seed={k + 900} />)}</g>
          <Tag x={1300} y={G + 80} text="≈$947 PER WEEKLY USER" size={52} bg={O.coral} o={on(f, t.fortyseven134 - 2, 8)} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.raise110, 'A NEW SHAPE, AGAIN', O.ink, 104], [t.owns115, 'WHO OWNS WHAT', O.ink, 110], [t.price124, 'THE PRICE CLIMBS', O.ink, 110], [t.amazon129, 'WHO PUT IN THE MONEY', O.ink, 104], [t.perspective133, 'PER WEEKLY USER', O.ink, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const OA_OWNERS = makePiece('oa-owners', "Who owns it now: money sacks bump against the glass ceiling of a small coral CAPPED BOX (GOT IN THE WAY); October 2025: the box grows into a coral tower with share tickets (OPENAI GROUP · PUBLIC BENEFIT CORP), a PUBLIC MISSION badge, the greenhouse on top renamed OPENAI FOUNDATION; a pizza of 100 slices cut into FOUNDATION ≈26%, MICROSOFT ≈27%, EVERYONE ELSE ≈47%; a dashed rope from the FOUNDATION greenhouse to four board chairs (PICKS THE BOARD), MICROSOFT: TECH ACCESS UNTIL 2032, a ≈$130B sack THE CHARITY'S STAKE; a four-step value staircase $157B OCT 2024, $300B APR 2025, $500B OCT 2025, $852B MAR 2026 ($122B RAISED); sacks AMAZON, NVIDIA, SOFTBANK, MICROSOFT, $30B; 30 ÷ 852 ≈ 3.5% and a $1 coin (SOFTBANK: ≈3.5¢ OF EVERY $1); a $852B tower beside a crowd (≈$947 PER WEEKLY USER)", {
  mood: 'light', Component: Owners, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s128:fiftytwo', 'ding', 0.08], ['s116:twentysix', 'click', 0.08]] })
