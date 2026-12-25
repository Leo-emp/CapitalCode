// ---------------------------------------------------------------- s35–s38: the government loan and the Fremont plant
// A) s35–s36  a columned government building; a giant $465 MILLION cheque slides out of its door to the Tesla sign;
//             it splits along two pencil arrows into a family car drawing (MODEL S) and a factory drawing.
// B) s37–s38  a big dark car plant in Fremont with TOYOTA + GM on its sign; on "buy" a SOLD board drops in front:
//             $42 MILLION, the sign turns to TESLA and the skylights light up.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { EXTRA } from './extra'
import { Arrow, Car, Cheque, Drafting, Factory, Mark, Road, Tag, TDefs, TGrain, T, cues, fadeIn, scene, FLOOR } from './kit'

const K = {
  january35: 's35:january', department35: 's35:department', energy35: 's35:energy', lend35: 's35:lend', sixtyfive35: 's35:sixtyfive', million35: 's35:million',
  mainly36: 's36:mainly', step36: 's36:step', family36: 's36:family', model36: 's36:model', factory36: 's36:factory',
  found37: 's37:found', factory37: 's37:factory', cheap37: 's37:cheap', fremont37: 's37:fremont', plant37: 's37:plant', toyota37: 's37:toyota', general37: 's37:general', together37: 's37:together',
  agreed38: 's38:agreed', buy38: 's38:buy', land38: 's38:land', buildings38: 's38:buildings', fortytwo38: 's38:fortytwo', million38: 's38:million',
}
const Gov: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={6} rx={360} ry={20} fill="#000" opacity={0.14} />
    <rect x={-330} y={-40} width={660} height={40} fill={T.paperDD} /><rect x={-300} y={-360} width={600} height={320} fill="#F3EEE4" />
    {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-270 + k * 104} y={-340} width={44} height={300} fill="#E3DBCB" />)}
    <path d="M-340 -360 L0 -470 L340 -360 Z" fill="#E3DBCB" /><rect x={-340} y={-372} width={680} height={20} fill={T.paperDD} />
    <rect x={-60} y={-180} width={120} height={140} fill="#5A473E" />
    <rect x={-250} y={-330} width={500} height={60} rx={8} fill={T.ink} /><text x={0} y={-286} textAnchor="middle" fill="#fff" style={{ font: '400 44px "Bebas Neue"', letterSpacing: 3 }}>U.S. DEPT. OF ENERGY</text></g>
)

const Loan: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s37') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const slide = easeInOut(span(f, t.lend35 - 4, t.sixtyfive35 + 8))
  const split = on(f, t.mainly36, 12)
  const sold = on(f, t.buy38 - 2, 10)
  return (
    <g>
      <TDefs />
      {A > 0 && <g opacity={A}>
        <Road f={f} />
        <Gov x={480} y={880} s={0.95} />
        <g transform="translate(1560 880)"><rect x={-200} y={-300} width={400} height={300} fill="#F2D9D2" /><path d="M-230 -300 L0 -400 L230 -300 Z" fill={T.ink} opacity={0.85} /><Tag x={0} y={-220} text="TESLA" size={52} bg={T.red} /><rect x={-70} y={-150} width={140} height={150} fill="#5A473E" /></g>
        <Cheque x={lerp(560, 1100, slide)} y={lerp(700, 560, slide)} s={lerp(0.4, 0.95, slide)} r={lerp(0, -4, slide)} from="U.S. DEPT. OF ENERGY" to="TESLA" amount="$465 MILLION" o={on(f, t.lend35 - 4, 8) * (1 - split)} />
        <CalPageMini x={480} y={300} o={on(f, t.january35 - 2, 8) * (1 - on(f, t.lend35, 8))} />
        <g opacity={split}>
          <Arrow x1={1000} y1={560} x2={760} y2={430} p={on(f, t.family36 - 4, 10)} color={T.blue} w={10} dash />
          <Arrow x1={1180} y1={560} x2={1400} y2={430} p={on(f, t.factory36 - 4, 10)} color={T.blue} w={10} dash />
          <g opacity={on(f, t.family36 - 2, 8)}><Car kind="sedan" x={660} y={420} s={0.75} ghost={1 - on(f, t.model36, 14)} /><Tag x={660} y={470} text="MODEL S" size={40} bg={T.blue} /></g>
          <g opacity={on(f, t.factory36 - 2, 8)}><Factory x={1500} y={420} s={0.3} /><Tag x={1500} y={470} text="A FACTORY" size={40} bg={T.ink} /></g>
          <Tag x={1090} y={640} text="$465 MILLION LOAN" size={50} bg={T.green} />
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Road f={f} />
        <Factory x={1000} y={830} s={1.1} lit={on(f, t.buildings38, 16)} />
        <g opacity={on(f, t.plant37 - 2, 8)}><rect x={710} y={524} width={580} height={70} rx={12} fill={sold > 0.5 ? T.red : T.ink} /><text x={1000} y={576} textAnchor="middle" fill="#fff" style={{ font: '400 52px "Bebas Neue"', letterSpacing: 4 }}>{sold > 0.5 ? 'TESLA FACTORY' : f >= t.toyota37 ? (f >= t.general37 ? 'TOYOTA + GM' : 'TOYOTA') : 'CAR PLANT'}</text></g>
        <Tag x={1000} y={330} text="FREMONT, CALIFORNIA" size={46} bg={T.blue} o={on(f, t.fremont37 - 2, 8)} />
        <g opacity={sold} transform={`translate(380 ${lerp(600, 880, sold)})`}><rect x={-12} y={-20} width={24} height={200} fill={T.woodD} /><rect x={-200} y={-200} width={400} height={190} rx={14} fill={T.paperL} stroke={T.red} strokeWidth={8} />
          <text x={0} y={-130} textAnchor="middle" fill={T.red} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 4 }}>SOLD</text>
          <text x={0} y={-50} textAnchor="middle" fill={T.ink} opacity={on(f, t.fortytwo38, 8)} style={{ font: '400 64px "Bebas Neue"' }}>$42 MILLION</text></g>
        <Person f={f} who="investor" beats={[[0, 'idle', 'neutral'], [t.cheap37, 'point', 'smiling'], [t.buy38, 'handshake', 'smiling'], [t.million38, 'thumbsUp', 'smiling']]} x={1680} y={1060} s={0.66} />
        <Tag x={1680} y={1000} text="GOING CHEAP" size={38} bg={T.green} o={on(f, t.cheap37, 8) * (1 - on(f, t.buy38, 8))} />
      </g>}
      <Headline f={f} lines={[[t.january35, 'JANUARY 2010', T.ink, 100], [t.found37, 'A FACTORY, GOING CHEAP', T.ink, 96]]} />
      <Mark f={f} at={(EXTRA['tz-loan'] ?? []).map(c)} />
      <TGrain />
    </g>
  )
}
const CalPageMini: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => o <= 0.01 ? null : (
  <g opacity={o}><rect x={x - 130} y={y - 50} width={260} height={100} rx={16} fill={T.red} /><text x={x} y={y + 18} textAnchor="middle" fill="#fff" style={{ font: '400 54px "Bebas Neue"', letterSpacing: 3 }}>JAN 2010</text></g>
)

export const TZ_LOAN = makePiece('tz-loan', 'The government loan: a columned U.S. Dept. of Energy building slides a giant $465 MILLION cheque over to the Tesla shed, which splits along two pencil arrows into a MODEL S drawing and a factory drawing; then a big car plant in Fremont, California with a TOYOTA + GM sign; a SOLD $42 MILLION board drops in, the sign turns to TESLA FACTORY and the skylights light up', {
  mood: 'light', Component: Loan, beats: [...Object.values(K), ...(EXTRA['tz-loan'] ?? [])],
  sfx: [['s35:sixtyfive', 'cash', 0.1], ['s36:mainly', 'swish', 0.08], ['s38:buy', 'thump', 0.1], ['s38:fortytwo', 'ding', 0.08]] })
