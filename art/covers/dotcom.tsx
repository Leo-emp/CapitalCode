// ============================================================
// COVERS — "How Bubbles Actually Work: The Dot-Com Crash and the AI Test"
// Drawn with this video's own art (art/diorama/dotcom/kit.tsx, "THE 1999 DESKTOP"): the iridescent soap bubble,
// the Cisco network box, the $208-per-$1 gold column, the bakery in a bubble. Light tints new to recent covers
// (r92: soft rose, pale aqua, light butter). Words = one full, true sentence (r96: $208 per $1 = 555.4B / 2.668B, FY2000).
// ============================================================
import React from 'react'
import { CoverCanvas, Burst } from './kit'
import { Hero, Part } from './cast'
import { Words } from './words'
import { makeCover } from './registry'
import { Bakery, Coins, D, DDefs, PriceTag, Router, SoapBubble } from '../diorama/dotcom/kit'

const JOB = '20261113-2145_how-bubbles-actually-work-the-dot-com-crash-and-the-ai-test'
const INK = '#2A2438'

// # 1 — Cisco 2000: a $1 coin beside a towering $208 gold column, the network box on top; hero shocked
export const DC_C1 = makeCover({
  id: 'dc-1', job: JOB, canvas: 'wide',
  concept: 'The 2000 price: a single $1 profit coin beside a towering gold $208 column, the Cisco network box on top; the hero shocked on a soft-rose background.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <DDefs /><rect width={1920} height={1080} fill="#FBE3EA" />
      <Burst canvas="wide" cx={1180} cy={760} color="#FFFFFF" opacity={0.55} rays={18} />
      <Part name="coin" kind="object" x={760} y={890} w={180} h={110}><Coins x={850} y={980} n={1} rx={80} /></Part>
      <Part name="column" kind="object" x={1000} y={520} w={260} h={500}><rect x={1000} y={520} width={260} height={500} rx={16} fill="url(#dc-gold)" stroke={D.goldD} strokeWidth={5} /><text x={1130} y={640} textAnchor="middle" fill={INK} style={{ font: '400 110px "Bebas Neue"' }}>$208</text></Part>
      <Hero who="hero" pose="shock" expression="shocked" x={380} y={1330} scale={1.85} />
      <Words lines={[{ t: 'IN 2000, CISCO COST', size: 110 }, { t: '$208 FOR EVERY', size: 120, color: D.red }, { t: '$1 IT EARNED', size: 120 }]} x={1380} y={56} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})

// # 2 — is AI a bubble: the AI soap bubble floating over a savings jar; hero thinking
export const DC_C2 = makeCover({
  id: 'dc-2', job: JOB, canvas: 'wide',
  concept: 'The worry: a big iridescent soap bubble with AI inside floats over a glass savings jar of coins; the hero thinking on a pale-aqua background.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <DDefs /><rect width={1920} height={1080} fill="#DDF3F1" />
      <Burst canvas="wide" cx={1180} cy={720} color="#FFFFFF" opacity={0.55} rays={18} />
      <Part name="bubble" kind="object" x={900} y={480} w={420} h={420}><SoapBubble x={1110} y={690} r={200}><text x={1110} y={735} textAnchor="middle" fill={INK} style={{ font: '400 140px "Bebas Neue"', letterSpacing: 6 }}>AI</text></SoapBubble></Part>
      <Part name="jar" kind="object" x={1400} y={760} w={300} h={280}><Coins x={1550} y={1010} n={5} rx={110} /></Part>
      <Hero who="hero" pose="think" expression="thinking" x={380} y={1330} scale={1.85} />
      <Words lines={[{ t: "HERE'S HOW TO", size: 120 }, { t: 'TELL IF AI', size: 130 }, { t: 'IS A BUBBLE', size: 150, color: D.pinkD }]} x={1380} y={56} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})

// # 3 — how a bubble works: the bakery with its price tag swelling inside a soap bubble; hero pointing
export const DC_C3 = makeCover({
  id: 'dc-3', job: JOB, canvas: 'wide',
  concept: 'The mechanism: a little bakery whose $10 million price tag floats inside a swelling soap bubble; the hero points at it on a light-butter background.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <DDefs /><rect width={1920} height={1080} fill="#FBF3D2" />
      <Burst canvas="wide" cx={1180} cy={760} color="#FFFFFF" opacity={0.55} rays={18} />
      <Part name="bakery" kind="object" x={820} y={780} w={460} h={260}><Bakery x={1050} y={1040} s={0.75} /></Part>
      <Part name="bubble" kind="object" x={880} y={420} w={340} h={340}><SoapBubble x={1050} y={590} r={165}><PriceTag x={1050} y={590} text="$10M" s={0.8} /></SoapBubble></Part>
      <Hero who="hero" pose="point" expression="smiling" x={340} y={1330} scale={1.75} />
      <Words lines={[{ t: 'THIS IS HOW', size: 124 }, { t: 'A BUBBLE', size: 150, color: D.pinkD }, { t: 'ACTUALLY WORKS', size: 112 }]} x={1380} y={56} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})
