// ============================================================
// COVER — "Why Is Bitcoin Crashing Right Now?" (2026-12-07), Hero Explains Short. SCENE style (shock number), one cover.
// Main idea: Bitcoin just lost almost half its value, and the cover teases WHY (the video's three reasons).
// Picture: the video's own night trading room; a big screen with the red crash line and the two real prices
// ($87,000 in October -> $48,000 today, facts f_oct / f_now); a big cracked Bitcoin coin; our hero full-body, shocked.
// Headline "-45% / BUT WHY?" adds to the title (the drop size + the curiosity gap). Palette: palcheck "#1E2440" -> red-yellow (88).
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { Part } from '../cast'
import { TradingRoom } from '../../diorama/btc1207/btc'
import { BtcCoin, ChartScreen, PriceTag, crashAt } from '../../diorama/btc1207/props'
import { Glow } from '../../diorama/heropay/props'

const BTCC = pair3('Why Is Bitcoin Crashing Right Now?', 'btc7', 'Night trading room: a big screen with the red crash line, OCTOBER $87,000 at the peak and TODAY $48,000 at the bottom, a cracked Bitcoin coin, our hero shocked. "-45% BUT WHY?"', () => {
  const pk = crashAt(0.28), lo = crashAt(1)
  return <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#1E2440" />
    {/* # the room sits 200 px lower so the bottom third is full and the headline has the top */}
    <g transform="translate(0 260)"><TradingRoom id="btc7-r" t={0} /></g>
    <rect x={0} y={0} width={1080} height={260} fill="#1E2440" />
    <Glow id="btc7-g" x={700} y={1180} r={520} c="#FF5A4A" o={0.22} />
    <Part name="screen" kind="object" x={360} y={900} w={700} h={560}>
      <ChartScreen x={710} y={1160} w={560} h={420} p={1} s={1.12} />
      <PriceTag x={710 + pk.x * 1.12} y={1160 + pk.y * 1.12 - 120} top="OCTOBER" big="$87,000" k={1} />
      <PriceTag x={710 + lo.x * 1.12 - 90} y={1160 + lo.y * 1.12 + 150} top="TODAY" big="$48,000" k={1} col="#FF3B30" />
    </Part>
    <Part name="coin" kind="object" x={780} y={600} w={260} h={260}><BtcCoin x={910} y={730} s={1.5} crack={1} /></Part>
    <Person pose="shock" face="shocked" x={230} y={1700} head={190} />
    <Head p="red-yellow" lines={[{ t: '-45%', size: 260 }, { t: 'BUT WHY?', size: 150 }]} x={430} y={300} />
  </g>
})

export const BTC1207COVER: V2[] = [...BTCC]
