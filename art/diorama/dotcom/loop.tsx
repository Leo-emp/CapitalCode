// ---------------------------------------------------------------- s39–s49: the loop that inflates a bubble
// A) s39–s43 a three-part wheel turns on the street: STEP 1 a rising price arrow, STEP 2 a newspaper INTERNET STOCKS SOAR
//            pulling a little crowd in, STEP 3 a row of shop fronts with FOR SALE: SHARES signs; a soap bubble grows in the
//            middle of the wheel each lap; then a young company's money jar shows almost nothing inside: TINY PROFITS.
// B) s44–s47 a shop sign SHOP is repainted SHOP.COM; beside it a bar for its shares jumps up: +74% IN ABOUT 10 DAYS
//            (average, 1998–99 study); then the sign of a company that had little to do with the internet gets the same.
// C) s48–s49 a 1996 page and a microphone on a podium with a quote card "IRRATIONAL EXUBERANCE?" (FED CHAIR, DEC 1996);
//            then the wheel again, still spinning, its bubble bigger: 3+ MORE YEARS.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, CalPage, Coins, D, DDefs, DGrain, Dot, Mark, Paper, SoapBubble, Street, Tag, cues, fadeIn, scene } from './kit'

const K = {
  steps39: 's39:steps', bakery39: 's39:bakery',
  one40: 's40:one', prices40: 's40:prices', went40: 's40:went',
  two41: 's41:two', headlines41: 's41:headlines', pulled41: 's41:pulled', buyers41: 's41:buyers', miss41: 's41:miss',
  three42: 's42:three', pushed42: 's42:pushed', companies42: 's42:companies', rushed42: 's42:rushed', public42: 's42:public',
  dreams43: 's43:dreams', small43: 's43:small', profits43: 's43:profits', all43: 's43:all',
  idea44: 's44:idea', name44: 's44:name',
  researchers45: 's45:researchers', names45: 's45:names', dot45: 's45:dot', ninetyeight45: 's45:ninetyeight',
  ten46: 's46:ten', days46: 's46:days', beat46: 's46:beat', seventyfour46: 's46:seventyfour', average46: 's46:average',
  even47: 's47:even', little47: 's47:little', internet47: 's47:internet',
  december48: 's48:december', ninetysix48: 's48:ninetysix', bank48: 's48:bank', greenspan48: 's48:greenspan', irrational48: 's48:irrational', exuberance48: 's48:exuberance', high48: 's48:high',
  loop49: 's49:loop', spinning49: 's49:spinning', three49: 's49:three', years49: 's49:years',
}
const Wheel: React.FC<{ f: number; spin: number; lit: number[]; r?: number; bub: number }> = ({ f, spin, lit, bub }) => (
  <g>
    <circle cx={960} cy={620} r={280} fill="none" stroke={D.creamDD} strokeWidth={14} strokeDasharray="30 20" transform={`rotate(${spin} 960 620)`} />
    {[0, 1, 2].map((k) => { const a = -Math.PI / 2 + k * (2 * Math.PI / 3) + 0.0, x = 960 + Math.cos(a) * 280, y = 620 + Math.sin(a) * 280, o = lit[k]
      return <g key={k} opacity={0.3 + 0.7 * o} transform={`translate(${x} ${y})`}>
        <circle r={100} fill={D.paper} stroke={o > 0.5 ? D.butterD : D.creamDD} strokeWidth={8} />
        {k === 0 && <path d="M-60 40 L-10 -10 L20 10 L60 -50 M60 -50 h-34 M60 -50 v34" stroke={D.green} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        {k === 1 && <g><rect x={-70} y={-50} width={140} height={100} fill="#FAF7EE" stroke="#D9D2C2" strokeWidth={3} /><rect x={-56} y={-38} width={112} height={18} fill={D.ink} /><rect x={-56} y={-8} width={80} height={8} fill="#D6D0C2" /><rect x={-56} y={8} width={100} height={8} fill="#D6D0C2" /></g>}
        {k === 2 && <g><rect x={-60} y={-40} width={120} height={90} fill={D.pinkL} /><rect x={-70} y={-56} width={140} height={22} fill={D.pinkD} /><rect x={-40} y={-10} width={80} height={36} rx={4} fill={D.butter} /><text x={0} y={16} textAnchor="middle" fill={D.ink} style={{ font: '400 24px "Bebas Neue"' }}>FOR SALE</text></g>}
        <Tag x={0} y={140} text={`STEP ${k + 1}`} size={40} bg={o > 0.5 ? D.ink : D.inkL} />
      </g> })}
    <SoapBubble x={960} y={620} r={bub} f={f} />
  </g>
)
const Loop: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s44') - 4, BC = c('s48') - 4, CD = c('s49') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const lit = [on(f, t.one40 - 4, 8), on(f, t.two41 - 4, 8), on(f, t.three42 - 4, 8)]
  const bubA = lerp(50, 130, span(f, t.one40, t.public42 + 20))
  const jar = on(f, t.dreams43 - 4, 10)
  const renamed = f >= t.name44 - 2
  const bar = easeInOut(span(f, t.beat46 - 4, t.seventyfour46 + 10))
  return (
    <g>
      <DDefs />
      <Street f={f} />
      {A > 0 && <g opacity={A}>
        <g opacity={1 - jar}>
          <Wheel f={f} spin={f * 0.6} lit={lit} bub={bubA} />
          <g opacity={on(f, t.headlines41 - 2, 8)}><Paper x={1530} y={420} s={0.8} r={5} head="INTERNET STOCKS SOAR" /></g>
          {[0, 1, 2].map((k) => <Dot key={k} x={lerp(1950, 1460 + k * 110, on(f, t.pulled41 + k * 5, 14))} y={1010} s={1.2} color={[D.teal, D.pinkD, D.lilac][k]} mood={1} />)}
        </g>
        {jar > 0 && <g opacity={jar}>
          <SoapBubble x={700} y={520} r={230} f={f}><text x={700} y={560} textAnchor="middle" fill={D.ink} style={{ font: '400 90px "Bebas Neue"', letterSpacing: 3 }}>BIG DREAMS</text></SoapBubble>
          <g transform="translate(1320 900)"><ellipse cx={0} cy={6} rx={150} ry={18} fill="#000" opacity={0.15} /><Coins x={0} y={-10} n={f >= t.all43 - 2 ? 0 : 1} rx={70} />
            <path d="M-130 -280 q-20 0 -20 30 v230 q0 20 20 20 h260 q20 0 20 -20 v-230 q0 -30 -20 -30 Z" fill="#E4F4F6" opacity={0.45} stroke="#A9CED3" strokeWidth={6} /><rect x={-110} y={-310} width={220} height={34} rx={10} fill={D.tealD} /></g>
          <Tag x={1320} y={500} text={f >= t.all43 - 2 ? 'OR NO PROFITS AT ALL' : 'TINY PROFITS'} size={46} bg={D.red} o={on(f, t.small43 - 2, 8)} />
        </g>}
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <g transform="translate(620 900)">
          <ellipse cx={0} cy={6} rx={300} ry={26} fill="#000" opacity={0.15} />
          <rect x={-280} y={-420} width={560} height={420} fill={D.tealLL} /><rect x={-280} y={-420} width={560} height={30} fill={D.teal} />
          <rect x={-200} y={-250} width={240} height={180} rx={8} fill="#FFFFFF" stroke={D.tealD} strokeWidth={6} /><rect x={80} y={-260} width={130} height={260} rx={8} fill={D.teal} />
          <rect x={-230} y={-380} width={460} height={90} rx={12} fill={renamed ? D.butter : D.paper} stroke={D.butterD} strokeWidth={4} />
          <text x={0} y={-316} textAnchor="middle" fill={D.ink} style={{ font: '400 66px "Bebas Neue"', letterSpacing: 4 }}>{renamed ? 'SHOP.COM' : 'SHOP'}</text>
          {renamed && f < t.name44 + 14 && <path d={`M${-230 + 460 * span(f, t.name44 - 2, t.name44 + 12)} -390 v110`} stroke={D.pinkD} strokeWidth={14} strokeLinecap="round" />}
        </g>
        <g opacity={on(f, t.ten46 - 4, 10)}>
          <rect x={1250} y={880} width={180} height={20} fill={D.inkL} />
          <rect x={1260} y={880 - lerp(80, 80 * 1.74, bar)} width={160} height={lerp(80, 80 * 1.74, bar)} rx={10} fill={D.green} />
          <rect x={1500} y={800} width={160} height={80} rx={10} fill={D.inkL} />
          <text x={1340} y={940} textAnchor="middle" fill={D.ink} style={{ font: '400 36px "Bebas Neue"' }}>RENAMED .COM</text><text x={1580} y={940} textAnchor="middle" fill={D.ink} style={{ font: '400 36px "Bebas Neue"' }}>THE MARKET</text>
          <Tag x={1450} y={560} text="+74% IN ABOUT 10 DAYS" size={50} bg={D.green} o={on(f, t.seventyfour46 - 2, 8)} />
          <Tag x={1450} y={460} text="ON AVERAGE · 1998–99 STUDY" size={36} bg={D.inkSoft} o={on(f, t.average46 - 2, 8)} />
        </g>
        <Tag x={620} y={340} text="EVEN WITH LITTLE TO DO WITH THE INTERNET" size={40} bg={D.red} o={on(f, t.little47 - 2, 8)} />
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <CalPage x={420} y={560} top="DEC 1996" big="5" s={1.0} color={D.navyL} o={on(f, t.december48 - 2, 8)} />
        <g transform="translate(980 900)" opacity={on(f, t.bank48 - 4, 10)}><rect x={-160} y={-260} width={320} height={260} rx={10} fill={D.woodD} /><rect x={-180} y={-280} width={360} height={30} rx={8} fill={D.wood} /><circle cx={0} cy={-170} r={50} fill={D.gold} /><text x={0} y={-150} textAnchor="middle" fill={D.ink} style={{ font: '400 50px "Bebas Neue"' }}>FED</text>
          <path d="M60 -280 l40 -120" stroke="#333" strokeWidth={8} /><ellipse cx={104} cy={-410} rx={22} ry={30} fill="#333" /></g>
        <Tag x={980} y={540} text="FED CHAIR, DEC 1996" size={40} bg={D.inkSoft} o={on(f, t.greenspan48 - 2, 8)} />
        <g opacity={on(f, t.irrational48 - 2, 8)} transform="translate(1480 420)"><rect x={-260} y={-90} width={520} height={180} rx={24} fill={D.paper} stroke={D.navyL} strokeWidth={6} /><path d="M-120 86 l-30 50 l70 -50 Z" fill={D.paper} />
          <text x={0} y={-12} textAnchor="middle" fill={D.navy} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 2 }}>"IRRATIONAL</text><text x={0} y={52} textAnchor="middle" fill={D.navy} style={{ font: '400 56px "Bebas Neue"', letterSpacing: 2 }}>EXUBERANCE"?</text></g>
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <Wheel f={f} spin={f * 1.2} lit={[1, 1, 1]} bub={lerp(120, 170, span(f, t.loop49, t.years49 + 20))} />
        <Tag x={1560} y={300} text="3+ MORE YEARS" size={54} bg={D.red} o={on(f, t.three49 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.steps39, 'THE LOOP BEGINS', D.ink, 110], [t.dreams43, 'BIG DREAMS, SMALL PROFITS', D.ink, 100], [t.idea44, 'JUST ADD .COM', D.ink, 110], [t.december48, 'A WARNING', D.ink, 110], [t.loop49, 'THE LOOP KEPT SPINNING', D.ink, 100]]} />
      <Mark f={f} at={(EXTRA['dc-loop'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_LOOP = makePiece('dc-loop', 'The loop: a three-part wheel turns on the street, each step lighting as said (a rising price arrow; a newspaper INTERNET STOCKS SOAR that pulls a little crowd in; a shop front with a FOR SALE share sign) while a soap bubble grows in the middle; then a big BIG DREAMS bubble beside an almost empty money jar (tiny profits, or none at all); a shop sign SHOP is repainted SHOP.COM and a green bar for its shares jumps +74% in about 10 days versus the market (average, 1998–99 study), even with little to do with the internet; a DEC 1996 page, a Fed podium with a microphone and a quote card "irrational exuberance"? (Fed chair); then the wheel spinning faster, its bubble bigger: 3+ more years', {
  mood: 'light', Component: Loop, beats: [...Object.values(K), ...(EXTRA['dc-loop'] ?? [])],
  sfx: [['s44:name', 'swish', 0.06], ['s46:seventyfour', 'ding', 0.06]] })
