// ============================================================
// COVERS — "AI: What It Is, How It Works and Where It's Heading"
// Drawn with this video's own art (art/diorama/radioshop/kit.tsx, "THE RADIO WORKSHOP"): the walnut radio-machine
// covered in brass knobs, the wooden NEXT WORD? block, the tomato photo + dial meter, gold coin stacks.
// Light backgrounds, a different tint per cover (r92: lavender, blush peach, cream). Words = one full, true sentence
// (owner rule 2026-11-10) matching the script (r96): "a very good guesser", the knob loop, $1.5 billion a day (3 companies, 2026 plans).
// ============================================================
import React from 'react'
import { CoverCanvas, Burst } from './kit'
import { Hero, Part } from './cast'
import { Words } from './words'
import { makeCover } from './registry'
import { Block, Cabinet, Coins, Photo, R, RDefs, Tomato } from '../diorama/radioshop/kit'

const JOB = '20261113-1949_ai-what-it-is-how-it-works-and-where-it-s-heading'
const INK = '#2B2420'

// # 1 — AI is a very good guesser: the radio-machine with a NEXT WORD? block on top; hero thinking
export const RK_C1 = makeCover({
  id: 'rk-1', job: JOB, canvas: 'wide',
  concept: 'The big reveal: the walnut AI radio-machine with brass knobs and its dial needle high, a wooden NEXT WORD? block lifting out of it; the hero thinking on a light-lavender background.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <RDefs /><rect width={1920} height={1080} fill="#ECE6F6" />
      <Burst canvas="wide" cx={1260} cy={760} color="#FFFFFF" opacity={0.55} rays={18} />
      <Part name="machine" kind="object" x={940} y={560} w={660} h={480}><Cabinet x={1270} y={1040} s={1.05} knobs={[20, -40, 60, 0, -70, 30, 45, -20]} meter={0.9} /></Part>
      <Part name="block" kind="object" x={1580} y={600} w={300} h={130}><Block x={1730} y={660} text="NEXT WORD?" size={56} color={R.brassL} /></Part>
      <Hero who="hero" pose="think" expression="thinking" x={420} y={1330} scale={1.85} />
      <Words lines={[{ t: 'AI IS JUST', size: 120 }, { t: 'A VERY GOOD', size: 120 }, { t: 'GUESSER', size: 170, color: R.tomato }]} x={1380} y={56} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})

// # 2 — how AI learns: a tomato photo, the knobs and the meter at 30 → nudge; hero pointing
export const RK_C2 = makeCover({
  id: 'rk-2', job: JOB, canvas: 'wide',
  concept: 'How it learns: a tomato photo slides into the knob machine whose needle swings; the hero points at it on a blush-peach background.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <RDefs /><rect width={1920} height={1080} fill="#FBE5DA" />
      <Burst canvas="wide" cx={1260} cy={760} color="#FFFFFF" opacity={0.55} rays={18} />
      <Part name="machine" kind="object" x={900} y={560} w={660} h={480}><Cabinet x={1230} y={1040} s={1.05} knobs={[60, -40, 20, 0, -30, 70, 45, -60]} meter={0.3} /></Part>
      <Part name="photo" kind="object" x={600} y={620} w={270} h={270}><Photo x={735} y={750} s={0.95} r={-6}><Tomato x={0} y={-6} r={64} /></Photo></Part>
      <Hero who="hero" pose="point" expression="smiling" x={300} y={1330} scale={1.75} />
      <Words lines={[{ t: 'THIS IS HOW', size: 124 }, { t: 'AI ACTUALLY', size: 124 }, { t: 'LEARNS', size: 170, color: R.tealD }]} x={1380} y={56} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})

// # 3 — the money: a tall gold coin stack beside a data-center, $1.5 billion a day; hero shocked
export const RK_C3 = makeCover({
  id: 'rk-3', job: JOB, canvas: 'wide',
  concept: 'The bet: a towering gold coin stack beside the knob machine (3 companies plan to spend about $1.5 billion a day, 2026 forecasts); the hero shocked on a warm cream background.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <RDefs /><rect width={1920} height={1080} fill="#F6EEDC" />
      <Burst canvas="wide" cx={1260} cy={760} color="#FFFFFF" opacity={0.55} rays={18} />
      <Part name="coins" kind="object" x={760} y={600} w={300} h={430}><Coins x={910} y={1020} n={16} rx={130} /></Part>
      <Part name="machine" kind="object" x={1140} y={700} w={420} h={340}><Cabinet x={1350} y={1040} s={0.75} knobs={[20, -40, 60, 0, -70, 30, 45, -20]} meter={0.8} /></Part>
      <Hero who="hero" pose="shock" expression="shocked" x={400} y={1330} scale={1.85} />
      <Words lines={[{ t: '3 COMPANIES PLAN', size: 110 }, { t: 'TO SPEND', size: 110 }, { t: '$1.5 BILLION A DAY', size: 124, color: R.tomato }]} x={1380} y={56} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})
