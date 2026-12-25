// ============================================================
// COVERS — "Tesla: The Full Story"
// Drawn with this video's own art (art/diorama/teslastory/kit.tsx, "THE BLUEPRINT"): the 2006 four-line plan,
// the Christmas-Eve near-bankruptcy and the 10,000,000 odometer, the $1-vs-$490 price column. Light backgrounds,
// a different tint per cover (r92). Words = one full, true sentence (owner rule 2026-11-10), matching script facts (r96).
// ============================================================
import React from 'react'
import { CoverCanvas, Burst } from './kit'
import { Hero, Part } from './cast'
import { Words } from './words'
import { makeCover } from './registry'
import { CalPage, Car, Coin, Notepad, Odometer, T, TDefs } from '../diorama/teslastory/kit'

const JOB = '20261113-0409_tesla-the-full-story'
const INK = '#1F2D45'

// # 1 — from 3 days from bankrupt to 10 million cars: a snowy DEC 2008 page "3" beside the 10,000,000 odometer; hero shocked
export const TZ_C1 = makeCover({
  id: 'tz-1', job: JOB, canvas: 'wide',
  concept: 'Nearly dead to giant: a red DEC 2008 calendar page showing 3 (days from bankruptcy) beside a big 10,000,000 odometer above a red Tesla; the hero shocked on a pale-sky background.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <TDefs /><rect width={1920} height={1080} fill="#DCEBF5" />
      <Burst canvas="wide" cx={1250} cy={720} color="#FFFFFF" opacity={0.5} rays={18} />
      <Part name="calendar" kind="object" x={820} y={480} w={300} h={340}><CalPage x={970} y={650} top="DEC 2008" big="3" s={1} /></Part>
      <Part name="odometer" kind="object" x={1180} y={500} w={660} h={180}><Odometer x={1510} y={590} value="10,000,000" s={0.95} /></Part>
      <Part name="car" kind="object" x={1240} y={760} w={520} h={190}><Car kind="small" x={1500} y={950} s={1.15} color="url(#tz-red)" /></Part>
      <Hero who="hero" pose="shock" expression="shocked" x={400} y={1330} scale={1.85} />
      <Words lines={[{ t: 'HOW TESLA WENT FROM', size: 108 }, { t: 'NEARLY BANKRUPT TO', size: 108 }, { t: '10 MILLION CARS', size: 142, color: T.red }]} x={1380} y={56} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})

// # 2 — the four-line plan: the 2006 notepad with a DON'T TELL ANYONE line; hero points at it
export const TZ_C2 = makeCover({
  id: 'tz-2', job: JOB, canvas: 'wide',
  concept: 'The secret plan: the lined 2006 notepad with its four handwritten steps highlighted and the red last line "Don\'t tell anyone"; the hero points at it on a butter-yellow background.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <TDefs /><rect width={1920} height={1080} fill="#FBF0C9" />
      <Burst canvas="wide" cx={1300} cy={700} color="#FFFFFF" opacity={0.5} rays={18} />
      <Part name="notepad" kind="object" x={940} y={500} w={690} h={545}>
        <Notepad x={1285} y={772} s={0.9} lines={[['1. Build sports car', 1], ['2. Use that money to build...', 1], ['3. ...an even cheaper car', 1], ['4. Clean electric power', 1]]} foot={["Don't tell anyone.", 1]} lit={[1, 1, 1, 1]} />
      </Part>
      <Hero who="hero" pose="point" expression="smiling" x={360} y={1330} scale={1.85} />
      <Words lines={[{ t: 'THE 4-LINE PLAN', size: 128 }, { t: 'THAT BUILT', size: 128 }, { t: 'TESLA', size: 160, color: T.red }]} x={1380} y={56} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})

// # 3 — $1 of profit vs a $490 price column (to scale against the $26 average); hero shocked
export const TZ_C3 = makeCover({
  id: 'tz-3', job: JOB, canvas: 'wide',
  concept: 'The price puzzle: a small $1 profit coin beside a towering gold $490 column, and a short blue $26 column for the average big company, to scale; the hero shocked on a soft-mint background.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <TDefs /><rect width={1920} height={1080} fill="#DDF1E4" />
      <Burst canvas="wide" cx={1250} cy={720} color="#FFFFFF" opacity={0.5} rays={18} />
      <Part name="coin" kind="object" x={820} y={850} w={160} h={160}><Coin x={900} y={930} r={78} label="$1" /></Part>
      <Part name="tesla" kind="object" x={1020} y={470} w={220} h={560}>
        <rect x={1020} y={470} width={220} height={560} rx={16} fill="url(#tz-gold)" />
        <text x={1130} y={560} textAnchor="middle" fill={INK} style={{ font: '400 90px "Bebas Neue"' }}>$490</text>
      </Part>
      <Part name="average" kind="object" x={1380} y={940} w={220} h={90}>
        <rect x={1380} y={1000} width={220} height={30} rx={8} fill={T.blue} />
        <text x={1490} y={980} textAnchor="middle" fill={T.blueD} style={{ font: '400 70px "Bebas Neue"' }}>$26</text>
      </Part>
      <Hero who="hero" pose="shock" expression="shocked" x={400} y={1330} scale={1.85} />
      <Words lines={[{ t: 'WHY TESLA COSTS', size: 120 }, { t: 'ABOUT $490 FOR', size: 120 }, { t: 'EVERY $1 IT EARNS', size: 140, color: T.red }]} x={1380} y={56} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})
