// ============================================================
// COVERS — the 2026-12-06 60–90 s story Shorts (owner length test). One cover per video, MIX style.
// Each cover answers its own title's main question at a glance and uses that video's own props.
// All key art inside y 240–1680 (TikTok / IG crop); pair3 renders -yt / -fb / -tt logo spots.
// ============================================================
import React from 'react'
import { type V2 } from './kit'
import { Head } from './headline'
import { pair3, Person } from './shorts1117'
import { AirportCurb, Taxi, TipScreen, Glow } from '../../diorama/storytip/props'

// ------------------------------------------------------------ 1) "Why the Tip Screen Starts at 20%" (tp1)
// Main idea: the first button isn't the normal tip, it's a number someone else (the screen company) picked.
// Picture: the sunny airport taxi rank; a giant tip screen with 20% / 25% / 30% (the high screen from the video);
// our hero next to it, scratching his head; his yellow taxi behind. Headline adds the question the video answers:
// "WHO PICKED THESE BUTTONS?" Palette: palcheck "#FFC21E" → white-cyan (88, not RECENT). Bright, warm, non-navy.
const TIP = pair3('Why the Tip Screen Starts at 20%', 'tp1', 'Airport taxi rank: giant tip screen showing 20% / 25% / 30%, our hero beside it scratching his head, yellow taxi behind. "WHO PICKED THESE BUTTONS?"', () => (
  <g>
    <AirportCurb id="tp1-c" />
    {/* # a soft cloud hides the far plane so it does not poke out of the headline */}
    <rect x={470} y={252} width={330} height={56} rx={28} fill="#F9BFA6" />
    <Taxi x={760} y={1560} s={0.95} id="tp1-tx" />
    <Glow id="tp1-g" x={600} y={1000} r={520} c="#5EF0C4" o={0.3} />
    <TipScreen x={600} y={1010} s={1.05} labels={['20%', '25%', '30%']} hi={[0]} id="tp1-s" />
    <Person pose="scratchHead" face="thinking" x={200} y={1660} head={140} />
    <Head p="white-cyan" lines={[{ t: 'WHO PICKED', size: 170 }, { t: 'THESE BUTTONS?', size: 140 }]} x={540} y={300} />
  </g>
))

export const STORY1206: V2[] = [...TIP]
