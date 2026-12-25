// ============================================================
// THROWAWAY SPIKE — what a CapitalCode carousel looks like in style C
// (2026-12-03). NOT the real system: just example slides for the owner
// to react to before any design is written.
//
// Built from the REAL parts of the Uber-in-the-rain story Short:
//   • the usual cast (hero = "you", ubDriver, ubCoupleA…) via <Cast>
//   • that video's own drawn sets + props (art/diorama/storyuber/props.tsx)
//   • the story kit's light + colour grade (art/diorama/story/kit.tsx)
// The 1080×1920 story set is drawn once; a 4:5 post shows a 1080×1350
// window of it (viewBox crop), a 9:16 TikTok post shows the whole set.
// ============================================================
import React from 'react'
import { AbsoluteFill } from 'remotion'
import { getPose, type Pose } from '../../art/rig/pose'
import { act, Cast, LightPool, Grade, BigHand, handOf, headTopOf, type At } from '../../art/diorama/story/kit'
import {
  INK, NEON, WARM, TEAL, RED, ORANGE, Rain, BusyCorner, QuietStreet, Shelter, Clock, Phone, Asker, RideCar,
  DriverRoom, Sofa, Mug, Keys, Umbrella, Grad, Glow,
} from '../../art/diorama/storyuber/props'
import { Emblem } from '../../art/logo/Emblem'

// # a cast position (feet x, y, size)
const P = (x: number, y: number, s = 1.0): At => ({ x, y, scale: s })
// # every pose is "already happened" — f=200 with keys at 0 means the pose is fully settled
const F = 200
const pose = (p: string, face: string) => act(F, [[0, p, face as never]])

// ------------------------------------------------------------ the scenes (drawn in 1080×1920 story coordinates)
// # the umbrella holder: a one-hand 'hold' pose; the umbrella's handle goes exactly in that hand
// # custom pose: right forearm bent up, fist in front of the chest (like rubA in the story kit), left arm relaxed
const UMB_AT = P(150, 1350, 0.6)
const UMB_POSE: Pose = { ...getPose('idle'), head: 4, expression: 'worried', r: { sh: 52, el: 88, up: 0.86, fo: 0.72, hand: 'hold' } } as Pose
const UMB_HAND = handOf(UMB_POSE, UMB_AT), UMB_TOP = headTopOf(UMB_POSE, UMB_AT)
const UMB_S = (UMB_HAND.y - UMB_TOP.y + 30) / 200   // # canopy rim (200 units up the shaft) ends 30 px above the head
// # tilt the shaft so the canopy centre sits right over the head
const UMB_R = (Math.atan2(UMB_TOP.x - UMB_HAND.x, UMB_HAND.y - UMB_TOP.y + 30) * 180) / Math.PI
// # 1 · hook: rain just started on the busy corner, you look up shocked; your phone shows tonight's price
const SceneHook: React.FC = () => (
  <g>
    <BusyCorner id="p1" rain={1} />
    <rect width={1080} height={1920} fill="#1E1430" opacity={0.18} />
    {/* # rain first, so the splash rings stay on the ground and never land on anyone's body */}
    <Rain amt={1} ground={1360} seed={3} />
    <Cast who="ubCoupleA" pose={UMB_POSE} at={UMB_AT} f={F} />
    {/* # one hand grips the handle at chest height; the shaft runs up so the canopy sits just above her head */}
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
// # 3 · the app raises the price: close on your hand + phone, surge arrow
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

// ------------------------------------------------------------ the words on each slide
// # kicker = small line in amber; head = the one big line (Bebas, like the Shorts' hooks)
type Slide = { scene: React.FC; kicker: string; head: string[]; hot?: number; crop45: number; note?: string }
const SLIDES: Slide[] = [
  { scene: SceneHook, kicker: 'FRIDAY NIGHT. IT STARTS RAINING.', head: ['SAME RIDE.', 'DOUBLE THE PRICE.'], hot: 1, crop45: 470 },
  { scene: SceneGap, kicker: 'RAIN = EVERYONE WANTS A RIDE', head: ['12 PEOPLE.', '3 DRIVERS.'], hot: 1, crop45: 570 },
  { scene: SceneRaise, kicker: 'SO THE APP DOES ONE THING', head: ['IT RAISES THE', 'PRICE UNTIL…'], hot: 1, crop45: 420, note: '…only as many people say yes as there are cars.' },
  { scene: SceneHome, kicker: 'THE TWIST', head: ['$31 IS A MESSAGE', 'TO DRIVERS AT HOME'], hot: 0, crop45: 570, note: 'More cars come out. The price falls back.' },
  { scene: SceneWait, kicker: 'NEXT TIME IT RAINS', head: ['WAIT 5 MINUTES', 'OR WALK 2 STREETS.'], hot: 1, crop45: 570 },
]

const bebas = (size: number): React.CSSProperties => ({ fontFamily: '"Bebas Neue"', fontSize: size, lineHeight: 0.92, letterSpacing: 1 })
const inter = (size: number, w = 800): React.CSSProperties => ({ fontFamily: 'Inter', fontWeight: w, fontSize: size })

// # one slide. ratio '45' = Instagram/Facebook 1080×1350, '916' = TikTok 1080×1920
export const UberPost: React.FC<{ slide: number; ratio: '45' | '916' }> = ({ slide, ratio }) => {
  const s = SLIDES[slide - 1], H = ratio === '45' ? 1350 : 1920
  const vy = ratio === '45' ? s.crop45 : 0
  const Scene = s.scene
  // # TikTok covers the bottom ~320 px with its caption + buttons, and the top ~140 px with tabs
  const tall = ratio === '916', top = tall ? 230 : 70, bottom = tall ? 340 : 56
  const last = slide === SLIDES.length
  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={H} viewBox={`0 ${vy} 1080 ${H}`} style={{ position: 'absolute', inset: 0 }}>
        <Scene />
      </svg>
      {/* # a soft dark wash behind the headline so it reads over any set */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: top + 420, background: `linear-gradient(${INK}F0, ${INK}B3 55%, ${INK}00)` }} />
      <div style={{ position: 'absolute', left: 64, right: 64, top }}>
        <div style={{ ...inter(32), color: NEON.amber, letterSpacing: 3 }}>{s.kicker}</div>
        {s.head.map((l, k) => <div key={k} style={{ ...bebas(ratio === '45' ? 132 : 150), color: k === s.hot ? WARM : '#FFFFFF', marginTop: k ? 0 : 14, textShadow: `0 6px 0 ${INK}` }}>{l}</div>)}
        {s.note && <div style={{ ...inter(36, 700), color: '#F1E9FF', marginTop: 18, maxWidth: 820 }}>{s.note}</div>}
      </div>
      {/* # footer: emblem + slide count, on a soft bottom wash */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: bottom + 150, background: `linear-gradient(${INK}00, ${INK}B3)` }} />
      <div style={{ position: 'absolute', left: 60, ...(tall ? { top: 120 } : { bottom }), display: 'flex', alignItems: 'center', gap: 16 }}>
        <svg width={64} height={64} viewBox="0 0 64 64"><Emblem size={64} /></svg>
        <span style={{ fontFamily: 'Georgia, serif', fontSize: 34, color: '#F0EAE1' }}>CapitalCode</span>
      </div>
      {!(tall && !last) && <div style={{ position: 'absolute', right: 60, bottom: bottom + 8, ...inter(30, 700), color: '#FFFFFF',
        background: last ? TEAL : '#FFFFFF26', border: `3px solid ${last ? INK : 'transparent'}`, padding: '12px 26px', borderRadius: 40 }}>
        {last ? 'Save for the next storm' : slide === 1 ? 'Why? →' : `${slide}/${SLIDES.length}`}
      </div>}
    </AbsoluteFill>
  )
}
export const UBER_SLIDES = SLIDES.length
