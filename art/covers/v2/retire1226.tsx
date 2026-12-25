// ============================================================
// COVER: "How Much Money Do You Actually Need to Retire?" ink Short (2026-12-26, cc MIX cover, all words at the top)
// MIX: golden honey farm. MIDDLE you, relaxed in the red hammock under a "$ ? ? ?" price tag; LEFT a worried man in a suit on a pile
// of cash; RIGHT big honey jars and a hive, bees carrying coins. "DO YOU REALLY / NEED $1 MILLION?" — asks, never shows the answer
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3 } from './shorts1117'
import { Part } from '../cast'
import { InkDefs } from '../../ink/kit'
import { POSES } from '../../ink/you'
import { Actor } from '../../ink/cast'
import { Lazy } from '../../ink/honey/a'
import { Farm, TreeH, Jar, Hive, Bees, Tag, Stack, Bill, Blooms, Beam, many } from '../../ink/honey/sets'
const F = 47
const RET = pair3('How Much Money Do You Actually Need to Retire?', 'ret1', 'Golden honey farm: you relaxed in a red hammock under a "$ ? ? ?" price tag, a worried man on a pile of cash on the left, big honey jars and a hive on the right. "DO YOU REALLY NEED $1 MILLION?"', () => (
  <g>
    <InkDefs />
    <Part name="farm" kind="scenery" x={0} y={0} w={1080} h={1920}><g transform="translate(0 -130)"><Farm f={F} mood="gold" hives={0} barn={false} fence={false} path={false} near={false} /></g></Part>
    <Beam x={540} y={1050} f={F} o={0.26} col="#FFF6CF" />
    <TreeH x={95} y={1470} s={1.75} f={F} fruit /><TreeH x={985} y={1470} s={1.75} f={F} fruit />
    <Lazy x={590} y={1290} f={F} />
    <path d="M560 700 V800" stroke="#1D1B18" strokeWidth={8} /><Tag x={550} y={850} k={1} t="$ ? ? ?" size={118} col="#C2332B" r={-3} />
    {many(2).map((r) => many(3 - r).map((c) => <Stack key={`${r}${c}`} x={95 + c * 178 + r * 89} y={1690 - r * 108} n={3} s={0.9} />))}
    <Actor look="buyer" pose={POSES.shock} face="worried" x={184} y={1500} s={0.62} f={F} seed={5} lookDir={1} />
    <Hive x={920} y={1690} s={0.86} f={F} boxes={[{ col: '#FFF6DF' }, { col: '#9AD0C2' }]} /><Jar x={655} y={1700} s={1.35} f={F} /><Jar x={560} y={1715} s={0.95} f={F} />
    <Bees x={560} y={705} f={F} n={5} rx={440} ry={30} s={0.72} coin />
    {many(4).map((i) => <Bill key={i} x={[70, 1010, 420, 470][i]} y={[1240, 1010, 1560, 1700][i]} r={i * 37 - 40} s={0.55} />)}
    <Blooms y={1840} f={F} n={22} s={1.15} seed={3} />
    <Head p="white-lilac" lines={[{ t: 'DO YOU REALLY', size: 158 }, { t: 'NEED $1 MILLION?', size: 150 }]} x={550} y={330} />
  </g>
))
export const RETIRE1226COVER: V2[] = [...RET]
