// ============================================================
// COVERS: the two 2026-12-22 Shorts (owner 2026-12-24: "package them with full details dense rich polished cover with
// mix cc style. the text just like those topics").
// MIX style: the richest real scene from each video, drawn fresh at one frame (no captions), extra props layered on
// so the cover reads in one glance, plus the topic itself as the headline.
//  · nine: dusk office tower, giant clock swept from nine to five, raincloud over it; you look up worried on the
//          street, salary envelope in hand while RENT / CAR / CARD bills grab at it.
//          "IS THE 9-TO-5 / KEEPING YOU / POOR?"  (palette white-lime on dusk purple)
//  · poor: ink street market: FOOD / PHONES / POWER stalls, your price tags jump to red $$$ while the saver's stay $;
//          you in shock. "WHY BEING POOR / IS EXPENSIVE"  (palette white-mint on pale sky)
// All key art inside y 240–1680; pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3 } from './shorts1117'
import { Part } from '../cast'
import { getPiece } from '../../diorama/registry'
import '../../diorama/pieces'
import { CUES_NINE } from './cues1222'
import { Bill, Pay, Coin } from '../../diorama/nine1222/kit'
import { InkDefs } from '../../ink/kit'
import { S5 } from '../../ink/poorx/a'
import { at } from '../../ink/poorx/cue'

// # draw one diorama piece exactly as the video shows it at global frame f (cues from the job's own voice timing)
const Frame: React.FC<{ piece: string; f: number; cues: Record<string, number> }> = ({ piece, f, cues }) => {
  const P = getPiece(piece)
  const c = (k: string) => { const v = cues[k]; if (v === undefined) throw new Error(`cover ${piece}: no cue ${k}`); return v }
  return <P.Component f={f} c={c} from={0} to={99999} />
}

// # a soft dark band behind the headline so it reads over a busy scene
const Band: React.FC<{ id: string; y: number; h: number; o?: number }> = ({ id, y, h, o = 0.45 }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="0.25" stopColor="#000" stopOpacity={o} /><stop offset="0.75" stopColor="#000" stopOpacity={o} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
    <rect x={0} y={y} width={1080} height={h} fill={`url(#${id})`} />
  </g>
)

// # 9-to-5: the clock tower shot just after "poor" (clock on five, raincloud in, you worried)
const NINE_F = CUES_NINE['s20:poor'] + 20
const NINE = pair3('Is the 9-to-5 Keeping You Poor', 'nine1', 'Dusk office tower from the video: giant clock swept nine to five, raincloud gathering, tiny workers in every window; you on the street hold your SALARY while RENT, CAR and CARD bills grab at it. "IS THE 9-TO-5 KEEPING YOU POOR?"', () => (
  <g>
    <Part name="clock-tower" kind="scenery" x={0} y={0} w={1080} h={1920}><Frame piece="nine-end" f={NINE_F} cues={CUES_NINE} /></Part>
    {/* # rain falling from the cloud over the tower */}
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${330 + i * 30} ${300 + (i % 3) * 30} l-10 34`} stroke="#9FB4D8" strokeWidth={5} strokeLinecap="round" opacity={0.8} />)}
    {/* # the salary barely in hand, bills already grabbing it */}
    <Pay x={470} y={1470} s={0.8} rot={-8} />
    <Bill x={640} y={1600} s={0.85} rot={-6} word="RENT" grab={1} />
    <Bill x={790} y={1650} s={0.8} rot={4} word="CAR" grab={0.8} />
    <Bill x={930} y={1600} s={0.75} rot={8} word="CARD" grab={0.6} />
    {[[560, 1380, 0.7], [610, 1330, 0.6], [520, 1320, 0.55]].map(([x, y, s], k) => <Coin key={k} x={x} y={y} s={s} />)}
    <Band id="nineband" y={560} h={600} o={0.45} />
    <Head p="white-lime" lines={[{ t: 'IS THE 9-TO-5', size: 132 }, { t: 'KEEPING YOU', size: 120 }, { t: 'POOR?', size: 190 }]} x={560} y={640} />
  </g>
))

// # poor: the market shot just after "everything" (all three of your tags jumped to red $$$, you in shock)
const POOR_F = at('s5', 'everything') + 16
const POOR = pair3('Why Being Poor Is Expensive', 'poor1', 'Ink street market from the video: FOOD, PHONES and POWER stalls; the saver pays $ while your tags jump to red $$$ and you stand in shock. "WHY BEING POOR IS EXPENSIVE"', () => (
  <g>
    <Part name="ink-market" kind="scenery" x={0} y={0} w={1080} h={1920}><InkDefs /><S5 f={POOR_F} /></Part>
    <Head p="white-mint" lines={[{ t: 'WHY BEING POOR', size: 130 }, { t: 'IS EXPENSIVE', size: 150 }]} x={540} y={250} />
  </g>
))

export const TWO1222COVER: V2[] = [...NINE, ...POOR]
