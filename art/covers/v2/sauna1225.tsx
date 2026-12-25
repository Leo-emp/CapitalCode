// ============================================================
// COVER: "The Sauna on Wheels Cheat Code" ink Short (owner 2026-12-25: "package it"; cc MIX cover, all words at the top, nothing written low)
// MIX: snowy dusk street with fairy lights. MIDDLE the glowing wooden box on wheels, door open, stove on, happy people inside, steam;
// LEFT a neighbour holding out cash; RIGHT you, grinning, with a fan of cash and stacks in the snow; snowman, pines, falling notes.
// "THEY PAY $600 / A WEEKEND FOR / THIS WOODEN BOX" (white-orange on violet dusk) — says the price, not what the box is
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3 } from './shorts1117'
import { Part } from '../cast'
import { InkDefs, hash } from '../../ink/kit'
import { POSES } from '../../ink/you'
import { Actor } from '../../ink/cast'
import { Street, Sauna, Stack, Bill, Fan, Snowman, Pine, Drift, many } from '../../ink/sauna/sets'

const F = 47
const SAUNA = pair3('The Sauna on Wheels Cheat Code', 'sauna1', 'Snowy dusk street: a glowing wooden sauna on wheels with happy people inside, a neighbour holding out cash on the left, you grinning with a fan of cash on the right. "THEY PAY $600 A WEEKEND FOR THIS WOODEN BOX"', () => (
  <g>
    <InkDefs />
    <defs>
      <radialGradient id="saunaglow" cx="540" cy="1250" r="640" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFD27A" stopOpacity={0.95} /><stop offset="0.5" stopColor="#FFB25A" stopOpacity={0.45} /><stop offset="1" stopColor="#FFB25A" stopOpacity={0} /></radialGradient>
    </defs>
    <Part name="street" kind="scenery" x={0} y={0} w={1080} h={1920}><Street f={F} mood="dusk" lights flakes={40} /></Part>
    {/* # moon, stars and flakes so the top is never empty */}
    <g><circle cx={905} cy={130} r={120} fill="#FFF3C9" opacity={0.18} /><circle cx={905} cy={130} r={66} fill="#FFF3C9" stroke="#1D1B18" strokeWidth={5} /><circle cx={885} cy={115} r={11} fill="#EAD9A0" /><circle cx={925} cy={150} r={8} fill="#EAD9A0" /></g>
    {many(26).map((i) => <circle key={i} cx={20 + hash(i) * 1040} cy={20 + hash(i + 9) * 640} r={3 + hash(i + 5) * 8} fill="#FFFFFF" opacity={0.85} />)}
    <Pine x={40} y={1500} s={1.25} lights={1} f={F} /><Pine x={1050} y={1500} s={1.25} lights={1} f={F} />
    {/* # warm light around the box */}
    <circle cx={540} cy={1250} r={640} fill="url(#saunaglow)" />
    <Sauna x={545} y={1545} s={0.9} f={F} folk={3} open={1} />
    {/* # LEFT: the neighbour who wants it. RIGHT: YOU */}
    <Actor look="saver" pose={POSES.cash} face="grin" x={140} y={1655} s={0.94} f={F} seed={5} lookDir={1} held={(h) => <Fan x={h.r[0] + 8} y={h.r[1] - 10} s={0.72} n={5} r={12} />} />
    <Stack x={730} y={1668} n={4} s={0.72} /><Stack x={600} y={1672} n={2} s={0.72} />
    <Actor look="hero" pose={POSES.cheer} face="grin" x={915} y={1660} s={1.0} f={F} seed={1} lookDir={-1} held={(h) => <g><Fan x={h.l[0]} y={h.l[1] - 8} s={0.7} n={5} r={-10} /></g>} />
    {many(5).map((i) => <Bill key={i} x={[62, 1010, 560, 170, 905][i]} y={[930, 850, 900, 865, 935][i]} r={hash(i) * 90 - 45} s={0.42 + hash(i + 4) * 0.2} />)}
    {/* # snow in front, down to the bottom edge */}
    <Drift y={1745} ph={3} /><Snowman x={385} y={1950} s={0.66} f={F} /><Pine x={1010} y={1880} s={0.42} lights={1} f={F} /><Pine x={70} y={1880} s={0.42} lights={1} f={F} /><Drift y={1860} ph={6} />
    <Head p="white-orange" lines={[{ t: 'THEY PAY $600', size: 172 }, { t: 'A WEEKEND FOR', size: 140 }, { t: 'THIS WOODEN BOX', size: 156 }]} x={550} y={272} />
  </g>
))
export const SAUNA1225COVER: V2[] = [...SAUNA]
