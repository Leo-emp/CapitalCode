// ============================================================
// COVER: "How Bitcoin Went From Almost Worthless to a Global Asset" ink Short (2026-12-26, cc MIX cover, all words at the top)
// MIX: dusk shopping street. MIDDLE a giant glowing bitcoin rising like a moon over the shops; LEFT the street seller with the
// JUNK BOX where the same coin lies tiny; RIGHT you, shocked, looking up. "ALMOST NOBODY / WANTED THIS COIN" — asks what happened
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3 } from './shorts1117'
import { Part } from '../cast'
import { InkDefs } from '../../ink/kit'
import { POSES } from '../../ink/you'
import { Actor } from '../../ink/cast'
import { City, Btc, Beam, TableB, Bill, T, many, CREAM, TEAL, PLUM } from '../../ink/btc/sets'
import { INK, RED, ink } from '../../ink/kit'
const F = 40
const COVER = pair3('How Bitcoin Went From Almost Worthless to a Global Asset', 'btcg1', 'Dusk shopping street: a giant glowing bitcoin rises like a moon over the shops, the seller shrugs behind a junk box with the same coin tiny in it, you look up shocked. "ALMOST NOBODY WANTED THIS COIN"', () => (
  <g>
    <InkDefs />
    <Part name="street" kind="scenery" x={0} y={0} w={1080} h={1920}><City f={F} mood="dusk" seed={0} lamps={false} /></Part>
    <Beam x={540} y={1080} f={F} o={0.36} col="#FFE3A6" />
    <Btc x={540} y={1075} s={3.3} glow={0.9} r={-6} />
    {many(7).map((i) => <Bill key={i} x={[70, 1010, 150, 950, 40, 1040, 215][i]} y={[830, 800, 1010, 1010, 1190, 1210, 760][i]} r={i * 41 - 60} s={0.62} />)}
    <Actor look="guest" pose={POSES.shrug} face="neutral" x={215} y={1700} s={1.0} f={F} seed={4} lookDir={1} />
    <Actor look="hero" pose={POSES.shock} face="shock" x={880} y={1725} s={1.12} f={F} seed={1} lookDir={-1} />
    <TableB x={330} y={1650} w={600} h={230} cloth={TEAL} />
    <g transform="translate(330 1628) scale(1.25)"><path d="M-110 -100 l16 -46 h44 l12 46 M44 -100 q6 -56 44 -50 q34 8 22 50" fill="#8FA6B8" {...ink(5)} /><Btc x={4} y={-126} s={0.36} /><path d="M-120 0 L-138 -104 H138 L120 0Z" fill="#D8A66C" {...ink(7)} /><rect x={-104} y={-84} width={208} height={66} rx={6} fill={CREAM} {...ink(5)} />{T(0, -32, 'JUNK BOX', 50, RED)}</g>
    <g transform="translate(560 1628)"><rect x={-26} y={-92} width={52} height={92} rx={8} fill={PLUM} {...ink(5)} /></g>
    <Head p="white-lime" lines={[{ t: 'ALMOST NOBODY', size: 158 }, { t: 'WANTED THIS COIN', size: 150 }]} x={550} y={330} />
  </g>
))
export const BTC1226COVER: V2[] = [...COVER]
