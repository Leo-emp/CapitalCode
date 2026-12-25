// ============================================================
// POST — "Why your Uber doubles when it rains" (spin-off of the story Short
// 20261203-1740_why-your-uber-costs-more-when-it-rains). Owner LIKED this
// carousel on 2026-12-03 ("I like this post you did for uber"): it is the
// minimum bar for every post (docs/posts-reference/uber_*.png).
// Art: that video's own plum-neon rainy-night sets + props (art/diorama/storyuber)
// and the usual cast (hero = "you", ubDriver, ubCoupleA).
// Story: rain → 12 people, 3 drivers → the app raises the price → the twist:
// $31 is a message to drivers at home → takeaway: wait 5 minutes or walk 2 streets.
// Owner fixes kept: rain drawn BEHIND the cast (no splashes on bodies); the umbrella
// is really gripped by the handle, shaft beside her face, canopy over her head.
// ============================================================
import React from 'react'
import { getPose, type Pose } from '../rig/pose'
import { act, Cast, Grade, BigHand, handOf, headTopOf, type At } from '../diorama/story/kit'
import {
  INK, NEON, TEAL, RED, ORANGE, Rain, BusyCorner, QuietStreet, Shelter, Clock, Phone, Asker, RideCar,
  DriverRoom, Sofa, Mug, Keys, Umbrella, Grad, Glow,
} from '../diorama/storyuber/props'
import { makePost } from './registry'

// # a cast position (feet x, y, size)
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
// # every pose is "already happened": f=200 with keys at 0 means the pose is fully settled (a still)
const F = 200
const pose = (p: string, face: string) => act(F, [[0, p, face as never]])

// ------------------------------------------------------------ the umbrella holder
// # custom pose: right forearm bent up, fist at shoulder height (like rubA in the story kit), left arm relaxed
const UMB_AT = P(150, 1350, 0.6)
const UMB_POSE: Pose = { ...getPose('idle'), head: 4, expression: 'worried', r: { sh: 52, el: 88, up: 0.86, fo: 0.72, hand: 'hold' } } as Pose
// # the umbrella's handle goes exactly in that hand; the canopy rim (200 units up the shaft) ends 30 px above her head
const UMB_HAND = handOf(UMB_POSE, UMB_AT), UMB_TOP = headTopOf(UMB_POSE, UMB_AT)
const UMB_S = (UMB_HAND.y - UMB_TOP.y + 30) / 200

// ------------------------------------------------------------ the scenes (1080×1920 story coordinates)
// # 1 · hook: rain just started on the busy corner, you look up shocked; your phone shows tonight's price
const SceneHook: React.FC = () => (
  <g>
    <BusyCorner id="p1" rain={1} />
    <rect width={1080} height={1920} fill="#1E1430" opacity={0.18} />
    {/* # rain first, so the splash rings stay on the ground and never land on anyone's body */}
    <Rain amt={1} ground={1360} seed={3} />
    <Cast who="ubCoupleA" pose={UMB_POSE} at={UMB_AT} f={F} />
    <Umbrella x={UMB_HAND.x} y={UMB_HAND.y} s={UMB_S} r={0} c={NEON.teal} />
    <Cast who="hero" pose={pose('shock', 'shocked')} at={P(360, 1720, 1.05)} f={F} />
    {/* # the phone, big, in the foreground: usual $14 crossed out, tonight $31 */}
    <Glow id="p1-ph" x={800} y={1330} r={380} c={NEON.pink} o={0.35} />
    <Phone x={800} y={1360} s={0.78} r={6} screen="price" price={31} usual={14} />
    <g transform="translate(985 1030)"><path d="M0 -70 L56 0 H22 V70 H-22 V0 H-56 Z" fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
    <Grade id="p1-g" tint="#9A8AFF" tintO={0.06} vig={0.45} />
  </g>
)
// # 2 · the gap: a crowd of people with glowing phones, only three cars nearby
const SceneGap: React.FC = () => (
  <g>
    <BusyCorner id="p2" />
    {Array.from({ length: 12 }, (_, k) => { const row = Math.floor(k / 4), x = 70 + (k % 4) * 110 + row * 30, y = 1500 + row * 170
      return <Asker key={k} x={x} y={y} s={0.75 + row * 0.15} c={['#7A5A9A', '#3A6A8A', '#9A5A4A', '#5A8A5A'][k % 4]} glow={1} /> })}
    {[[800, 1500], [910, 1650], [790, 1790]].map(([x, y], k) => <RideCar key={k} x={x} y={y} s={0.48} c={['#6A5A8A', '#3E7A8A', '#8A5A4A'][k]} roof={TEAL} />)}
    <Rain amt={1} ground={1330} seed={31} />
    <Grade id="p2-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
  </g>
)
// # 3 · the app raises the price: close on your hand + phone, surge arrow, neon bokeh behind
const Bokeh: React.FC<{ id: string }> = ({ id }) => (
  <g><Grad id={id} top="#3A2458" mid="#5A3470" bottom="#2A1E38" />
    {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={(k * 197) % 1080} cy={180 + ((k * 331) % 1500)} r={50 + ((k * 37) % 90)}
      fill={[NEON.pink, NEON.teal, NEON.amber, '#FFFFFF', NEON.lime][k % 5]} opacity={0.16} />)}</g>
)
const SceneRaise: React.FC = () => (
  <g>
    <Bokeh id="p3" />
    <Rain amt={0.6} seed={33} />
    <BigHand x={600} y={1790} rot={-6} s={1.2} grip />
    <Phone x={540} y={1300} s={1.0} r={-4} screen="price" price={31} usual={14} held />
    <g transform="translate(900 1060)"><circle r={86} fill={ORANGE} stroke={INK} strokeWidth={6} /><path d="M0 -50 L40 6 H14 V50 H-14 V6 H-40 Z" fill="#FFFFFF" /></g>
    <Grade id="p3-g" tint="#FF8AD0" tintO={0.05} vig={0.5} />
  </g>
)
// # 4 · the twist: a driver at home on the sofa sees the high price and grabs her keys
const SceneHome: React.FC = () => (
  <g>
    <DriverRoom id="p4" />
    <Sofa x={420} y={1520} s={1.0} />
    <Mug x={720} y={1440} s={0.9} />
    <Keys x={990} y={1150} s={1.1} r={-24} />
    <Cast who="ubDriver" pose={pose('reachUp', 'smiling')} at={P(860, 1660, 1.0)} f={F} />
    <Grade id="p4-g" tint="#FFB86B" tintO={0.06} vig={0.42} />
  </g>
)
// # 5 · takeaway: you wait at the bus shelter on a calm street; the clock moves on, the price falls
const SceneWait: React.FC = () => (
  <g>
    <QuietStreet id="p5" />
    <Shelter x={400} y={1660} s={1.0} />
    <Clock x={965} y={1000} s={0.62} m={58} />
    <Cast who="hero" pose={pose('fistPump', 'smiling')} at={P(360, 1700, 0.95)} f={F} />
    <Phone x={790} y={1400} s={0.66} r={6} screen="price" price={17} usual={14} />
    <g transform="translate(1012 1440)"><path d="M0 80 L56 0 H22 V-80 H-22 V0 H-56 Z" fill={TEAL} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
    <Rain amt={1} ground={1370} seed={83} />
    <Grade id="p5-g" tint="#9A8AFF" tintO={0.05} vig={0.42} />
  </g>
)

// ------------------------------------------------------------ the post
export const UBER_RAIN = makePost({
  id: 'uber-rain',
  title: 'Why your Uber doubles when it rains',
  job: '20261203-1740_why-your-uber-costs-more-when-it-rains',
  art: 'storyuber',
  // # the video's own plum-neon night: amber kicker, warm gold hot line, plum ink, teal save pill
  layout: 'top', // # made before the text-in-the-middle rule (r164)
  palette: { kicker: '#FFB547', hot: '#FFD08A', ink: '#241A2E', save: '#14B8A6', note: '#7FE9DE' },
  slides: [
    { scene: SceneHook, crop45: 470, kicker: 'FRIDAY NIGHT. IT STARTS RAINING.', head: ['SAME RIDE.', 'DOUBLE THE PRICE.'], hot: 1, examples: ['$14', '$31'] },
    { scene: SceneGap, crop45: 570, kicker: 'RAIN = EVERYONE WANTS A RIDE', head: ['12 PEOPLE.', '3 DRIVERS.'], hot: 1, examples: ['12', '3'] },
    { scene: SceneRaise, crop45: 420, kicker: 'SO THE APP DOES ONE THING', head: ['IT RAISES THE', 'PRICE UNTIL…'], hot: 1, note: '…only as many people say yes as there are cars.', examples: ['$14', '$31'] },
    { scene: SceneHome, crop45: 570, kicker: 'THE TWIST', head: ['$31 IS A MESSAGE', 'TO DRIVERS AT HOME'], hot: 0, note: 'More cars come out. The price falls back.', examples: ['$31'] },
    { scene: SceneWait, crop45: 570, kicker: 'NEXT TIME IT RAINS', head: ['WAIT 5 MINUTES', 'OR WALK 2 STREETS.'], hot: 1, examples: ['5', '2', '$17'] },
  ],
  save: 'Save for the next storm',
  caption: {
    // # 1–2 sentences (owner 2026-12-04): this post explains itself on the slides
    ig: 'Same ride, same route, but the rain just doubled your price. Here\'s who that surge is really talking to.',
    tiktok: 'Same ride, but the rain doubled the price. The surge isn\'t really for you.',
    tags: ['#money', '#personalfinance', '#uber', '#surgepricing', '#moneytips', '#economics'],
    tiktokTags: ['#moneytok', '#uber', '#surgepricing', '#personalfinance'],
  },
})
