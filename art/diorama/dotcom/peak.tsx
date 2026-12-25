// ---------------------------------------------------------------- s50–s59: the peak — Pets.com, the Nasdaq record, Cisco's maths
// A) s50–s51 a sock-puppet mascot (a plain grey sock with button eyes) pops out of a PET SUPPLIES box; a TV with a
//            football field: JAN 2000 SUPER BOWL AD; then a share certificate $11 A SHARE.
// B) s52–s53 the LED scoreboard climbs to 5,049 (NASDAQ COMPOSITE, MARCH 10, 2000) with confetti; then the Cisco network
//            box on the NO. 1 podium: $555 BILLION.
// C) s54–s59 the bakery maths on Cisco, one object: a tall gold column $555B over a small coin stack $2.67B PROFIT
//            (YEAR TO JULY 2000); the column splits into 208 thin slices: 208 DOLLARS PER $1; then beside it the bakery
//            at $10 MILLION, 200 YEARS; on "stops showing up" a soap bubble closes around both.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Bakery, Board, Coins, D, DDefs, DGrain, Deed, Mark, Router, SoapBubble, Street, Tag, cues, fadeIn, scene } from './kit'

const K = {
  pets50: 's50:petscom', supplies50: 's50:supplies', mascot50: 's50:mascot',
  advert51: 's51:advert', super51: 's51:super', january51: 's51:january', sold51: 's51:sold', eleven51: 's51:eleven',
  march52: 's52:march', nasdaq52: 's52:nasdaq', record52: 's52:record', fortynine52: 's52:fortynine', points52: 's52:points',
  twentyseventh53: 's53:twentyseventh', cisco53: 's53:cisco', valuable53: 's53:valuable', fiftyfive53: 's53:fiftyfive', billion53: 's53:billion',
  maths54: 's54:maths', cisco54: 's54:cisco',
  july55: 's55:july', two55: 's55:two', seven55: 's55:seven', profit55: 's55:profit',
  divided56: 's56:divided', eight56: 's56:eight',
  paying57: 's57:paying', yearly57: 's57:yearly', growing57: 's57:growing',
  bakery58: 's58:bakery', ten58: 's58:ten', hundred58: 's58:hundred', priced58: 's58:priced',
  happens59: 's59:happens', next59: 's59:next', showing59: 's59:showing',
}
const Peak: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s52') - 4, BC = c('s54') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const nq = Math.round(lerp(3000, 5049, easeInOut(span(f, t.march52, t.fortynine52 + 4))))
  const rise = easeInOut(span(f, t.cisco53 - 6, t.valuable53 + 10))
  const split = easeInOut(span(f, t.divided56 - 4, t.eight56 + 10))
  const bake = on(f, t.bakery58 - 4, 10)
  return (
    <g>
      <DDefs />
      <Street f={f} />
      {A > 0 && <g opacity={A}>
        <g transform="translate(560 900)">
          <ellipse cx={0} cy={6} rx={220} ry={20} fill="#000" opacity={0.15} />
          <rect x={-200} y={-200} width={400} height={200} fill="#C9A06A" stroke={D.woodD} strokeWidth={5} /><rect x={-200} y={-120} width={400} height={30} fill="#E8D1A8" />
          <text x={0} y={-40} textAnchor="middle" fill={D.woodD} style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>PET SUPPLIES</text>
          <g transform={`translate(0 ${lerp(60, 0, on(f, t.pets50 - 4, 14))})`} opacity={on(f, t.pets50 - 4, 8)}>
            <path d="M-70 -200 q0 -220 70 -240 q70 20 70 240 Z" fill="#B9B9C2" stroke="#8E8E98" strokeWidth={5} />
            <circle cx={-24} cy={-360} r={18} fill="#FFFFFF" /><circle cx={24} cy={-360} r={18} fill="#FFFFFF" /><circle cx={-24} cy={-360} r={8} fill={D.ink} /><circle cx={24} cy={-360} r={8} fill={D.ink} />
            <path d="M-30 -310 q30 20 60 0" stroke={D.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        </g>
        <Tag x={560} y={330} text="PETS.COM" size={56} bg={D.pinkD} o={on(f, t.pets50 - 2, 8)} />
        <g opacity={on(f, t.advert51 - 4, 10)} transform="translate(1340 620)"><rect x={-240} y={-190} width={480} height={330} rx={36} fill="url(#dc-beige)" stroke={D.beigeDD} strokeWidth={4} /><rect x={-205} y={-160} width={410} height={260} rx={20} fill="#3E9B5A" />
          {[-150, -75, 0, 75, 150].map((x) => <line key={x} x1={x} y1={-150} x2={x} y2={90} stroke="#FFFFFF" strokeWidth={3} opacity={0.7} />)}<ellipse cx={0} cy={-30} rx={30} ry={18} fill="#8E5A34" />
          <Tag x={0} y={200} text="JAN 2000: SUPER BOWL AD" size={40} bg={D.ink} o={on(f, t.super51 - 2, 8)} /></g>
        <g opacity={on(f, t.eleven51 - 4, 8)}><Deed x={1340} y={420} s={0.9} r={-5} title="PETS.COM SHARE" /><Tag x={1340} y={300} text="$11 A SHARE" size={50} bg={D.red} /></g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <g opacity={1 - on(f, t.cisco53 - 8, 8)}>
          <Board x={960} y={560} w={820} text={nq.toLocaleString('en-US')} label="NASDAQ COMPOSITE · MARCH 10, 2000" o={on(f, t.march52 - 4, 8)} />
          <Tag x={960} y={360} text="RECORD" size={60} bg={D.red} o={on(f, t.record52 - 2, 8)} />
          {f >= t.fortynine52 && Array.from({ length: 30 }, (_, k) => { const q = (f - t.fortynine52) / 60; return <rect key={k} x={500 + ((k * 137) % 920)} y={250 + ((k * 61) % 200) + q * 500} width={14} height={22} fill={[D.pink, D.butter, D.teal, D.lilac][k % 4]} opacity={Math.max(0, 1 - q)} transform={`rotate(${k * 33 + f * 4} ${500 + ((k * 137) % 920)} ${250 + ((k * 61) % 200) + q * 500})`} /> })}
        </g>
        <g opacity={on(f, t.cisco53 - 6, 8)}>
          <rect x={660} y={760} width={600} height={140} rx={8} fill="url(#dc-gold)" /><rect x={640} y={740} width={640} height={30} rx={8} fill={D.goldD} />
          <text x={960} y={860} textAnchor="middle" fill={D.ink} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 4 }}>NO. 1</text>
          <Router x={960} y={lerp(1100, 740, rise)} s={0.95} f={f} />
          <Tag x={960} y={330} text="CISCO: $555 BILLION" size={60} bg={D.ink} o={on(f, t.fiftyfive53 - 2, 8)} />
        </g>
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <SoapBubble x={960} y={600} r={lerp(0, 520, on(f, t.showing59 - 6, 16))} f={f} o={on(f, t.showing59 - 6, 10)} />
        <g transform={`translate(${lerp(0, -380, bake)} 0)`}>
          <rect x={860} y={300} width={200} height={540} rx={14} fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={4} opacity={1 - split * 0.999} />
          {split > 0 && Array.from({ length: 52 }, (_, k) => <rect key={k} x={860 + (k % 4) * 52 + split * (k % 4) * 6} y={300 + Math.floor(k / 4) * 41.5 + split * Math.floor(k / 4) * 3} width={46} height={36} rx={4} fill={D.gold} stroke={D.goldD} strokeWidth={2} opacity={split} />)}
          <Tag x={960} y={250} text="$555 BILLION PRICE" size={44} bg={D.red} o={on(f, t.maths54 - 2, 8)} />
          <Coins x={1260} y={840} n={2} rx={56} o={on(f, t.two55 - 4, 8)} />
          <Tag x={1260} y={720} text="$2.67B PROFIT" size={40} bg={D.green} o={on(f, t.seven55 - 2, 8)} />
          <Tag x={1260} y={640} text="YEAR TO JULY 2000" size={32} bg={D.inkSoft} o={on(f, t.july55 - 2, 8)} />
          <Tag x={960} y={1010} text="≈ $208 PER $1 OF PROFIT" size={48} bg={D.red} o={on(f, t.eight56 - 2, 8)} />
        </g>
        <g opacity={bake}>
          <Bakery x={1420} y={830} s={0.55} f={f} />
          <Tag x={1420} y={300} text="$10 MILLION BAKERY" size={44} bg={D.butterD} />
          <Tag x={1420} y={960} text="200 YEARS" size={48} bg={D.red} o={on(f, t.hundred58 - 2, 8)} />
        </g>
      </g>}
      <Headline f={f} lines={[[t.pets50, 'PETS.COM', D.ink, 110], [t.march52, 'THE TOP', D.ink, 110], [t.maths54, 'THE BAKERY MATHS ON CISCO', D.ink, 96]]} />
      <Mark f={f} at={(EXTRA['dc-peak'] ?? []).map(c)} />
      <DGrain />
    </g>
  )
}

export const DC_PEAK = makePiece('dc-peak', 'The peak: a grey sock-puppet with button eyes pops out of a PET SUPPLIES box (Pets.com), a beige TV shows a football field (Jan 2000: Super Bowl ad), a share certificate $11 a share; an LED scoreboard climbs to 5,049 with confetti (Nasdaq Composite, March 10, 2000, record); the Cisco network box rises onto the gold NO. 1 podium ($555 billion); then one object: a tall gold $555 billion price column beside a small $2.67B profit coin stack (year to July 2000), the column splitting into small slices (≈ $208 per $1 of profit), the $10 million bakery beside it (200 years), and a soap bubble closing around both', {
  mood: 'light', Component: Peak, beats: [...Object.values(K), ...(EXTRA['dc-peak'] ?? [])],
  sfx: [['s52:fortynine', 'pop', 0.07], ['s53:cisco', 'pop', 0.06], ['s56:eight', 'impact', 0.06]] })
