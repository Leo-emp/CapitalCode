// art/s3d/jobs/incomes3/index.tsx
// -----------------------------------------------------------------------------
// "One Job, Three Paychecks" — 3D Shorts studio proof video (ref7 look, ref8 lighting).
// Shots on the voice clock; each set is its own file in this folder.
// 2D layer: karaoke captions (spoken white, key words yellow). World tags live in the sets.
// -----------------------------------------------------------------------------
import React from 'react'
import { S3DFilm, type Shot } from '../../film'
import { buildLines, Karaoke, type DataWord } from '../../ui'
import data from './data.json'
import { FRAMES, S, W, END } from './kit'
import { Bedroom, BEDROOM_JAR } from './bedroom'
import { Cafe, CAFE_JAR } from './cafe'
import { Driveway, PORCH_JAR } from './driveway'
import { Fund, DOME, FUND_JAR } from './fund'
import { Machine, BIG_JAR } from './machine'
import { Hud } from './hud'

const POST = { bloom: 0.12, bloomThreshold: 1.15, bloomRadius: 18, vignette: 0.1, grain: 0.004, warmth: 0, contrast: 1.1, lift: 0, sat: 1.12 }
const J = BEDROOM_JAR
const K = CAFE_JAR
const P = PORCH_JAR
const D = DOME
const Q = FUND_JAR
const B = BIG_JAR

const HOOK_SHIFT = S('s19') + 0.6 // # machine state at the very end: all three taps pouring

export const SHOTS: Shot[] = [
  {
    // # s1 HOOK = the payoff: the finished three-tap machine pouring (time-shifted to its end state), slow push-in
    id: 'hook', from: 0, to: S('s1b') - 0.2,
    cam: [
      { u: 0, pos: [0.2, 2.6, 5.6], look: [0.0, 1.7, -1.0], fov: 52 },
      { u: 1, pos: [0.0, 2.2, 4.2], look: [0.0, 1.65, -1.0], fov: 50 },
    ],
    exposure: 0.66, shake: 0.5, post: POST,
    scene: ({ t, f }) => <Machine t={t + HOOK_SHIFT} f={f} hook />,
  },
  {
    // # s1b–s2: wide over the bed → glide right → push in on the jar for "Here's how it works"
    id: 'bedroom', from: S('s1b') - 0.2, to: S('s3') - 0.25,
    cam: [
      { u: 0, pos: [-0.9, 2.5, 4.6], look: [-0.15, 1.0, -0.6], fov: 52 },
      { u: 0.66, pos: [0.15, 2.3, 4.1], look: [0.2, 0.95, -0.7], fov: 52 },
      { u: 1, pos: [J[0] - 0.3, J[1] + 0.55, J[2] + 1.65], look: [J[0] - 0.14, J[1] + 0.32, J[2]], fov: 46 },
    ],
    exposure: 0.66, shake: 0.6, post: POST,
    postAt: (u) => ({ focus: 1.2, range: 0.3, maxBlur: 7 * Math.max(0, (u - 0.75) / 0.25) }),
    scene: ({ t, f }) => <Bedroom t={t} f={f} />,
  },
  {
    // # s3–s4b: wide café → drift in toward the counter, clock + calendar in frame
    id: 'cafe-a', from: S('s3') - 0.25, to: S('s5') - 0.3,
    cam: [
      { u: 0, pos: [-1.0, 2.0, 4.8], look: [0.05, 1.3, -0.6], fov: 50 },
      { u: 0.5, pos: [-0.4, 1.95, 4.2], look: [0.0, 1.4, -0.8], fov: 48 },
      { u: 1, pos: [0.4, 1.85, 3.5], look: [0.2, 1.4, -0.5], fov: 48 },
    ],
    exposure: 0.66, shake: 0.6, post: POST,
    scene: ({ t, f }) => <Cafe t={t} f={f} />,
  },
  {
    // # s5–s6: close on tap 1 + jar (ACTIVE) → pull back and right as the hero walks out → settle on the shut tap
    id: 'cafe-b', from: S('s5') - 0.3, to: S('s7') - 0.2,
    cam: [
      { u: 0, pos: [K[0] - 0.9, 1.75, K[2] + 1.9], look: [K[0] - 0.2, 1.4, K[2] - 0.2], fov: 46 },
      { u: 0.45, pos: [-0.2, 2.1, 3.6], look: [0.4, 1.35, -0.6], fov: 50 },
      { u: 0.8, pos: [0.6, 2.0, 3.5], look: [1.0, 1.3, -0.8], fov: 50 },
      { u: 1, pos: [K[0] + 0.1, 1.75, K[2] + 1.7], look: [K[0], 1.5, K[2] - 0.1], fov: 44 },
    ],
    exposure: 0.66, shake: 0.6, post: POST,
    scene: ({ t, f }) => <Cafe t={t} f={f} />,
  },
  {
    // # s7–s9: low on the street → crane up as the lamps come on → wide as the car turns in and parks
    id: 'drive-a', from: S('s7') - 0.2, to: S('s9b') - 0.15,
    cam: [
      { u: 0, pos: [-1.5, 1.2, 11.5], look: [0.0, 2.4, -1.0], fov: 42 },
      { u: 0.25, pos: [-2.6, 5.4, 14.0], look: [0.2, 1.6, -0.6], fov: 42 },
      { u: 0.7, pos: [-1.2, 5.0, 13.0], look: [0.6, 1.3, 0.2], fov: 42 },
      { u: 1, pos: [-2.2, 3.4, 9.5], look: [-0.3, 1.4, -0.3], fov: 42 },
    ],
    exposure: 0.62, shake: 0.6, post: POST,
    scene: ({ t, f }) => <Driveway t={t} f={f} />,
  },
  {
    // # s9b–s10: slow orbit at the porch through rain → snow; ends on tap 2 + PASSIVE INCOME
    id: 'drive-b', from: S('s9b') - 0.15, to: S('s11') - 0.3,
    cam: [
      { u: 0, pos: [P[0] - 3.6, 3.4, 8.8], look: [P[0] - 0.2, 1.5, -0.3], fov: 44 },
      { u: 0.55, pos: [P[0] - 2.8, 3.0, 7.6], look: [P[0] - 0.3, 1.45, -0.4], fov: 44 },
      { u: 1, pos: [P[0] - 1.9, 2.6, 6.2], look: [P[0] - 0.3, 1.5, -0.4], fov: 44 },
    ],
    exposure: 0.62, shake: 0.5, post: POST,
    scene: ({ t, f }) => <Driveway t={t} f={f} />,
  },
  {
    // # s11–s12: table + hero wide → dolly in on the dome as the 500 towers pop up → low orbit while they grow
    id: 'fund-a', from: S('s11') - 0.3, to: S('s13') - 0.3,
    cam: [
      { u: 0, pos: [-0.2, 2.3, 4.5], look: [0.2, 1.05, -0.2], fov: 50 },
      { u: 0.45, pos: [-0.35, 1.7, 2.2], look: [D[0], D[1] + 0.25, D[2]], fov: 46 },
      { u: 1, pos: [D[0] + 0.9, 1.45, D[2] + 1.5], look: [D[0], D[1] + 0.25, D[2]], fov: 44 },
    ],
    exposure: 0.66, shake: 0.5, post: POST,
    postAt: (u) => ({ focus: 1.6, range: 0.5, maxBlur: 5 * Math.max(0, (u - 0.5) / 0.5) }),
    scene: ({ t, f }) => <Fund t={t} f={f} />,
  },
  {
    // # s13–s14: over the rooftops as profits pop → follow the coins down tap 3 into the jar → pull back wide
    id: 'fund-b', from: S('s13') - 0.3, to: S('s15') - 0.25,
    cam: [
      { u: 0, pos: [D[0] - 0.4, 1.75, D[2] + 1.3], look: [D[0], D[1] + 0.3, D[2]], fov: 44 },
      { u: 0.3, pos: [Q[0] - 0.3, 1.55, Q[2] + 1.5], look: [Q[0] - 0.1, Q[1] + 0.3, Q[2]], fov: 44 },
      { u: 0.7, pos: [0.0, 1.9, 2.8], look: [0.15, 1.0, -0.3], fov: 46 },
      { u: 1, pos: [-0.3, 2.1, 3.6], look: [0.2, 1.05, -0.3], fov: 48 },
    ],
    exposure: 0.66, shake: 0.5, post: POST,
    scene: ({ t, f }) => <Fund t={t} f={f} />,
  },
  {
    // # s15–s16: wide kitchen as the taps pop on → push in on the three taps + trough → drift right with the time-lapse
    id: 'machine-a', from: S('s15') - 0.25, to: S('s17') - 0.2,
    cam: [
      { u: 0, pos: [0.6, 2.4, 5.2], look: [0.0, 1.7, -1.0], fov: 52 },
      { u: 0.3, pos: [0.1, 2.2, 3.9], look: [-0.1, 1.75, -1.1], fov: 50 },
      { u: 0.75, pos: [-0.6, 2.2, 3.7], look: [-0.5, 1.85, -1.1], fov: 50 },
      { u: 1, pos: [0.4, 2.25, 3.6], look: [0.3, 1.9, -1.1], fov: 50 },
    ],
    exposure: 0.66, shake: 0.5, post: POST,
    scene: ({ t, f }) => <Machine t={t} f={f} />,
  },
  {
    // # s17: close on tap 3 + gauge as the bad year hits
    id: 'machine-b', from: S('s17') - 0.2, to: S('s18') - 0.2,
    cam: [
      { u: 0, pos: [0.9, 2.2, 1.2], look: [0.62, 2.2, -1.1], fov: 44 },
      { u: 1, pos: [0.4, 2.05, 1.0], look: [0.55, 2.1, -1.1], fov: 42 },
    ],
    exposure: 0.66, shake: 0.6, post: POST,
    scene: ({ t, f }) => <Machine t={t} f={f} />,
  },
  {
    // # s18–s19: follow the hero hauling the 1ST coin → pull back wide on the whole machine pouring
    id: 'machine-c', from: S('s18') - 0.2, to: END + 1.2,
    cam: [
      { u: 0, pos: [2.2, 1.9, 3.9], look: [0.9, 1.25, -0.4], fov: 48 },
      { u: 0.5, pos: [1.3, 2.0, 3.7], look: [0.4, 1.4, -0.6], fov: 48 },
      { u: 1, pos: [0.3, 2.5, 5.2], look: [0.1, 1.6, -0.9], fov: 52 },
    ],
    exposure: 0.66, shake: 0.4, post: POST,
    scene: ({ t, f }) => <Machine t={t} f={f} />,
  },
]

const KEYS = new Set(['three', 'one', 'pays', 'first', 'paid', 'slept', 'holiday', 'quit', 'coffee', 'active', 'stops', 'trick', 'driveway', 'sleep', 'passive', 'payday', 'fund', 'grow', 'grows', 'profits', 'portfolio', 'three', 'paychecks', 'slow', 'drop', 'hardest'])
const LINES = buildLines(data.words as DataWord[], KEYS)

export const Incomes3: React.FC = () => <S3DFilm shots={SHOTS} overlay={<><Hud /><Karaoke lines={LINES} top={1480} /></>} />
export const INCOMES3_FRAMES = FRAMES
void W
