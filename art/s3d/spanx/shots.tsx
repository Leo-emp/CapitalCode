// art/s3d/spanx/shots.tsx — shot list for "The Saleswoman With the Scissors" (Spanx)
// Times are on the voice clock (seconds, whisper-aligned words.json). Every line is
// acted out literally; faces change ON the causing word; the key noun glows on its word.
import React from 'react'
import { Person, rig, POSE, type Look, type Pose, type Mood } from '../cutout'
import { Glow, GlowCard, Sparkles, CardProp, glowAmt } from '../fx'
import { Scissors, Fax, Cash, Phone } from '../props'
import type { Shot } from '../film'
import { blinkAt, ramp } from '../film'
import { SARA, SARA_WHITE, SARA_SALES, SARA_BOSS, MILL_OWNER, MILL_MAN, DAUGHTER_A, DAUGHTER_B, DAUGHTER_C, BUYER, DOOR_MAN, WORKER_A, WORKER_B, WORKER_C, WORKER_D, HOST } from './cast'
import { Bedroom, Pantyhose, WhitePants } from './bedroom'
import { HQ, Mill, MillOffice, Florida, Highway, Dining, BuyerOffice, LadiesRoom, Studio, SpanxBox } from './sets'

export const FPS = 30
const mood = (t: number, steps: [number, Mood][], first: Mood = 'smile'): Mood => { let m = first; for (const [s, mm] of steps) if (t >= s) m = mm; return m }
const talk = (f: number, t: number, a: number, b: number) => (t >= a && t <= b ? 0.35 + 0.65 * Math.abs(Math.sin(f * 0.55)) : 0)
const P = (pose: Pose, f: number, seed = 0): Pose => ({ ...pose, bob: Math.sin((f + seed * 13) / 14) * 0.6 })
const mid = (r: ReturnType<typeof rig>) => [(r.handL[0] + r.handR[0]) / 2, (r.handL[1] + r.handR[1]) / 2] as const

// # ink cards: $10,000 envelope + first-class ticket
const drawEnvelope = (g: CanvasRenderingContext2D, W: number, H: number) => {
  g.lineJoin = 'round'; g.beginPath(); g.roundRect(8, 8, W - 16, H - 16, 14); g.fillStyle = '#f7ecd2'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#3a2519'; g.stroke()
  g.beginPath(); g.moveTo(8, 12); g.lineTo(W / 2, H * 0.55); g.lineTo(W - 8, 12); g.stroke()
  g.fillStyle = '#3f8a4a'; g.font = '900 64px Montserrat, Arial Black'; g.textAlign = 'center'; g.fillText('$10,000', W / 2, H * 0.88)
}
const drawTicket = (g: CanvasRenderingContext2D, W: number, H: number) => {
  g.beginPath(); g.roundRect(8, 8, W - 16, H - 16, 12); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#3a2519'; g.stroke()
  g.fillStyle = '#2f5f9a'; g.fillRect(12, 12, W - 24, H * 0.32)
  g.fillStyle = '#fff'; g.font = '900 40px Montserrat, Arial Black'; g.textAlign = 'center'; g.fillText('FIRST CLASS', W / 2, H * 0.27)
  g.fillStyle = '#3a2519'; g.font = '900 34px Montserrat, Arial Black'; g.fillText('✈  ANYWHERE', W / 2, H * 0.7)
}

// # classic phone handset (ink card), held at the ear
const drawHandset = (g: CanvasRenderingContext2D, W: number, H: number) => {
  g.lineJoin = 'round'; g.lineCap = 'round'
  g.beginPath(); g.moveTo(W * 0.3, H * 0.12); g.quadraticCurveTo(W * 0.62, H * 0.5, W * 0.3, H * 0.88)
  g.lineWidth = W * 0.2; g.strokeStyle = '#3a2519'; g.stroke(); g.lineWidth = W * 0.14; g.strokeStyle = '#ece4d2'; g.stroke()
  for (const y of [0.12, 0.88]) { g.beginPath(); g.ellipse(W * 0.34, H * y, W * 0.26, H * 0.09, 0, 0, 6.3); g.fillStyle = '#ece4d2'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#3a2519'; g.stroke() }
}
const Handset = ({ r, glow = 0 }: { r: ReturnType<typeof rig>; glow?: number }) => <>
  <CardProp id="handset" w={0.14} h={0.3} p={[r.handR[0] + 0.03, r.handR[1] + 0.13, 0.06]} draw={drawHandset} />
  {glow > 0 && <GlowCard w={0.14} h={0.3} p={[r.handR[0] + 0.03, r.handR[1] + 0.13, 0.055]} amt={glow} />}
</>

// # fax machine (ink card)
const drawFax = (g: CanvasRenderingContext2D, W: number, H: number) => {
  g.lineJoin = 'round'
  g.beginPath(); g.moveTo(W * 0.3, H * 0.28); g.lineTo(W * 0.36, H * 0.04); g.lineTo(W * 0.68, H * 0.04); g.lineTo(W * 0.72, H * 0.28); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#3a2519'; g.stroke()
  for (let i = 0; i < 4; i++) { g.fillStyle = '#b8b0a4'; g.fillRect(W * 0.4, H * (0.09 + i * 0.04), W * 0.24, 4) }
  g.beginPath(); g.roundRect(W * 0.04, H * 0.26, W * 0.92, H * 0.68, 22); g.fillStyle = '#e9e2d4'; g.fill(); g.lineWidth = 9; g.stroke()
  g.beginPath(); g.roundRect(W * 0.07, H * 0.3, W * 0.86, H * 0.16, 10); g.fillStyle = '#cfc6b6'; g.fill(); g.lineWidth = 5; g.stroke()
  g.beginPath(); g.roundRect(W * 0.1, H * 0.52, W * 0.3, H * 0.13, 8); g.fillStyle = '#7fb28f'; g.fill(); g.stroke()
  for (let i = 0; i < 12; i++) { g.beginPath(); g.roundRect(W * (0.5 + (i % 4) * 0.11), H * (0.52 + Math.floor(i / 4) * 0.12), W * 0.08, H * 0.08, 5); g.fillStyle = '#fbf8f0'; g.fill(); g.lineWidth = 4; g.stroke() }
  g.beginPath(); g.ellipse(W * 0.2, H * 0.8, W * 0.08, H * 0.07, 0, 0, 6.3); g.fillStyle = '#3a2519'; g.fill()
}

const shots: Shot[] = []
const add = (s: Shot) => shots.push(s)

// 1 — 0.0–2.3 "A fax machine saleswoman cut the feet off her pantyhose," : macro, scissors cut on the bed
add({
  id: 'hook_macro', from: 0, to: 2.3,
  cam: [{ u: 0, pos: [2.3, 1.2, 0.1], look: [1.95, 0.7, -0.95], fov: 34 }, { u: 1, pos: [2.15, 1.25, 0.25], look: [1.95, 0.7, -0.95], fov: 36 }],
  post: { focus: 1.15, range: 0.3, maxBlur: 10 },
  scene: ({ f, t, T }) => {
    const cut = ramp(t, 1.55, 2.1)
    return <>
      <Bedroom f={f} hose={false} />
      <Pantyhose p={[1.95, 0.705, -1.5]} r={[-Math.PI / 2, 0, 0]} s={0.9} cut={cut} flat />
      <Glow amt={glowAmt(f, T(1.2), T(2.25))} thick={0.006}>
        <Scissors p={[2.25 - ramp(t, 0.4, 1.9) * 0.3, 0.74, -0.72]} r={[-Math.PI / 2, 0, Math.PI]} s={0.85} a={t > 1.3 && t < 2.0 ? 0.08 + Math.abs(Math.sin(t * 16)) * 0.45 : 0.5} />
      </Glow>
      <Sparkles p={[1.95, 0.78, -0.72]} f={f} amt={cut > 0.5 ? 1 : 0} />
    </>
  },
})

// 2 — 2.3–3.3 "...pantyhose," : Sara holds the cut pantyhose up, proud
add({
  id: 'hook_reveal', from: 2.3, to: 3.3,
  cam: [{ u: 0, pos: [0.9, 1.45, 2.3], look: [0.05, 1.2, 0], fov: 38 }, { u: 1, pos: [0.6, 1.4, 2.75], look: [0.05, 1.15, 0], fov: 38 }],
  post: { focus: 2.6, range: 0.6, maxBlur: 9 },
  scene: ({ f }) => {
    const pose = P(POSE.holdHigh, f)
    const [mx, my] = mid(rig(SARA, pose))
    return <>
      <Bedroom f={f} />
      <Person id="sara" look={SARA} pose={pose} face={{ mood: 'grin', blink: blinkAt(f, 1) }} p={[0, 0, 0.2]}>
        <Pantyhose p={[mx, my + 0.06, 0.05]} s={0.62} cut={1} />
        <Sparkles p={[0, 0.9, 0.1]} f={f} spread={0.5} />
      </Person>
    </>
  },
})

// 3 — 3.3–5.95 "and every factory she called said no." : mill manager on the phone, NO, hangs up
add({
  id: 'factory_no', from: 3.3, to: 5.95,
  cam: [{ u: 0, pos: [1.1, 1.5, 1.5], look: [-0.55, 1.2, -2.05], fov: 38 }, { u: 1, pos: [0.4, 1.45, 0.9], look: [-0.55, 1.25, -2.05], fov: 38 }],
  post: { focus: 3.0, range: 0.7, maxBlur: 8 },
  scene: ({ f, t }) => {
    const hung = t > 5.35
    const pose = P(hung ? POSE.cross : POSE.phone, f)
    const r = rig(MILL_MAN, pose)
    return <>
      <MillOffice f={f} lift={hung ? 0 : 1} />
      <Person id="mgr" look={MILL_MAN} pose={pose} face={{ mood: mood(t, [[4.7, 'furious'], [5.4, 'angry']], 'smug'), talk: talk(f, t, 4.7, 5.3), blink: blinkAt(f, 2) }} p={[-0.55, 0, -2.05]}>
        {!hung && <Handset r={r} />}
      </Person>
    </>
  },
})

// 4 — 5.95–10.75 "21 years later, her company was worth $1.2 billion." : HQ crane down, logo glows, confetti
add({
  id: 'hq_reveal', from: 5.95, to: 10.75,
  cam: [{ u: 0, pos: [-1.5, 3.2, 3.5], look: [2.6, 1.6, -5], fov: 40 }, { u: 0.55, pos: [0.4, 1.9, 1.2], look: [2.8, 1.5, -4.5], fov: 38 }, { u: 1, pos: [1.2, 1.55, 0.1], look: [2.6, 1.4, -3.5], fov: 36 }],
  post: { focus: 3.2, range: 1.0, maxBlur: 6 },
  scene: ({ f, t, T }) => <>
    <HQ f={f} confetti={ramp(t, 8.6, 9.2)} logoGlow={glowAmt(f, T(8.46), T(10.6))} />
    <Person id="boss" look={SARA_BOSS} pose={P(t > 8.4 ? POSE.cheer : POSE.hips, f)} face={{ mood: t > 8.4 ? 'laugh' : 'proud', blink: blinkAt(f, 3) }} p={[2.2, 0, -2.6]} />
    {([[-4.8, -2.2, WORKER_A], [-3.0, -0.6, WORKER_B], [-5.6, -0.4, WORKER_C]] as [number, number, Look][]).map(([x, z, L], i) => (
      <Person key={i} id={`w${i}`} look={L} pose={P(t > 8.6 ? POSE.cheer : POSE.rest, f, i)} face={{ mood: t > 8.6 ? 'laugh' : 'smile', blink: blinkAt(f, i + 4) }} p={[x, 0, z]} h={1.7} />
    ))}
  </>,
})

// 5 — 10.75–13.15 "Her name? Sara Blakely." : close-up + name tag (overlay)
add({
  id: 'name', from: 10.75, to: 13.15,
  cam: [{ u: 0, pos: [1.6, 1.45, 0.9], look: [2.2, 1.15, -2.6], fov: 36 }, { u: 1, pos: [1.75, 1.45, 0.5], look: [2.2, 1.15, -2.6], fov: 36 }],
  post: { focus: 3.1, range: 0.5, maxBlur: 10 },
  scene: ({ f, t }) => <>
    <HQ f={f} />
    <Person id="boss" look={SARA_BOSS} pose={P(t > 11.9 ? POSE.wave : POSE.hips, f)} face={{ mood: t > 11.9 ? 'grin' : 'smile', blink: blinkAt(f, 5), look: t < 11.9 ? [0.3, -0.2] : [0, 0] }} p={[2.2, 0, -2.6]} />
  </>,
})

// 6 — 13.15–17.15 "For seven years, she sold fax machines door to door in the Florida heat." : walking, fax glows, sweat
add({
  id: 'florida_walk', from: 13.15, to: 17.15,
  cam: [{ u: 0, pos: [-7.4, 1.35, 4.2], look: [-6.4, 1.05, 0.8], fov: 38 }, { u: 1, pos: [-2.9, 1.4, 3.9], look: [-1.8, 1.05, 0.8], fov: 38 }],
  ease: (x) => x, exposure: 0.8,
  post: { focus: 3.6, range: 1.2, maxBlur: 7 },
  scene: ({ f, t, T }) => {
    const pose: Pose = { ...POSE.hold, walk: (t * 1.6) % 1, stride: 1 }
    const [mx, my] = mid(rig(SARA_SALES, pose))
    return <>
      <Florida f={f} />
      <Person id="sara" look={SARA_SALES} pose={pose} face={{ mood: t > 16.2 ? 'worried' : 'determined', blink: blinkAt(f, 6), sweat: t > 16.2 ? t : 0 }} p={[-6.6 + (t - 13.15) * 1.15, 0.18, 0.8]}>
        <GlowCard w={0.42} h={0.3} p={[mx, my - 0.06, 0.075]} amt={glowAmt(f, T(14.54), T(15.6))} />
        <Glow amt={0} thick={0.008}>
          <CardProp id="faxcard" w={0.42} h={0.3} p={[mx, my - 0.06, 0.08]} draw={drawFax} />
        </Glow>
      </Person>
    </>
  },
})

// 7 — 17.15–19.45 "Most doors slammed in her face." : door opens, man glares, SLAM
add({
  id: 'door_slam', from: 17.15, to: 19.45,
  cam: [{ u: 0, pos: [-0.9, 1.5, 3.4], look: [0.7, 1.2, -1.6], fov: 38 }, { u: 1, pos: [-0.5, 1.45, 2.8], look: [0.7, 1.2, -1.6], fov: 38 }],
  exposure: 0.8,
  post: { focus: 2.8, range: 0.9, maxBlur: 7 },
  scene: ({ f, t }) => {
    const open = t < 17.4 ? ramp(t, 17.15, 17.4) * 0.75 : t < 17.75 ? 0.75 : 0.75 * (1 - ramp(t, 17.75, 17.92))
    const pose = P(POSE.hold, f)
    const [mx, my] = mid(rig(SARA_SALES, pose))
    return <>
      <Florida f={f} doorOpen={open} />
      {open > 0.25 && <Person id="man" look={DOOR_MAN} pose={P(POSE.stop, f)} face={{ mood: 'angry' }} p={[1.05, 0.18, -2.35]} />}
      <Person id="sara" look={SARA_SALES} pose={pose} face={{ mood: mood(t, [[17.9, 'shock'], [18.5, 'sad']], 'smile'), blink: blinkAt(f, 7) }} p={[0.25, 0.18, -0.9]}>
        <CardProp id="faxcard" w={0.42} h={0.3} p={[mx, my - 0.06, 0.08]} draw={drawFax} />
        <></>
      </Person>
    </>
  },
})

// 8 — 19.45–24.3 "One night, she wanted to wear white pants to a party, but nothing underneath looked smooth."
add({
  id: 'white_pants', from: 19.45, to: 24.3,
  cam: [{ u: 0, pos: [1.7, 1.4, 3.4], look: [-0.1, 1.0, -0.2], fov: 40 }, { u: 1, pos: [0.9, 1.35, 2.7], look: [0, 1.0, -0.1], fov: 40 }],
  post: { focus: 2.7, range: 0.6, maxBlur: 9 },
  scene: ({ f, t, T }) => {
    const pose = P(POSE.hold, f)
    const [mx, my] = mid(rig(SARA, pose))
    return <>
      <Bedroom f={f} />
      <Person id="sara" look={SARA} pose={pose} face={{ mood: mood(t, [[20.8, 'grin'], [22.3, 'worried'], [23.4, 'sad']], 'smile'), blink: blinkAt(f, 8), look: t > 22.3 ? [0.2, 0.7] : [0, 0] }} p={[0, 0, 0.2]}>
        <Glow amt={glowAmt(f, T(20.86), T(22.2))} thick={0.008}>
          <WhitePants p={[mx, my - 0.02, 0.07]} />
        </Glow>
      </Person>
    </>
  },
})

// 9 — 24.3–25.95 "So she grabbed scissors" : scissors raised, determined, glow + sparkle
add({
  id: 'grab_scissors', from: 24.3, to: 25.95,
  cam: [{ u: 0, pos: [1.25, 1.45, 3.0], look: [-0.4, 1.15, -0.2], fov: 38 }, { u: 1, pos: [0.75, 1.45, 2.4], look: [-0.35, 1.18, -0.2], fov: 38 }],
  post: { focus: 2.5, range: 0.5, maxBlur: 9 },
  scene: ({ f, t, T }) => {
    const pose = P({ armL: [30, -130], armR: [120, 20] }, f)
    const r = rig(SARA, pose)
    return <>
      <Bedroom f={f} />
      <Person id="sara" look={SARA} pose={pose} face={{ mood: t > 24.9 ? 'determined' : 'focus', blink: blinkAt(f, 9), look: [0.5, -0.4] }} p={[0, 0, 0.2]}>
        <Pantyhose p={[r.handL[0] + 0.03, r.handL[1] + 0.05, 0.04]} s={0.6} />
        <Glow amt={glowAmt(f, T(25.16), T(25.95) + 6)} thick={0.007}>
          <Scissors p={[r.handR[0], r.handR[1] + 0.08, 0.1]} r={[0, 0, 1.4]} s={0.85} a={0.5} />
        </Glow>
        <Sparkles p={[r.handR[0], r.handR[1] + 0.2, 0.12]} f={f} amt={t > 25.16 ? 1 : 0} size={0.11} />
      </Person>
    </>
  },
})

// 10 — 25.95–27.75 "and cut the feet off her pantyhose." : macro cut
add({
  id: 'cut_macro', from: 25.95, to: 27.75,
  cam: [{ u: 0, pos: [1.55, 1.25, 0.05], look: [1.95, 0.7, -0.9], fov: 32 }, { u: 1, pos: [1.65, 1.15, -0.1], look: [1.95, 0.7, -0.85], fov: 32 }],
  post: { focus: 0.95, range: 0.3, maxBlur: 10 },
  scene: ({ f, t, T }) => {
    const cut = ramp(t, 26.35, 26.95)
    return <>
      <Bedroom f={f} hose={false} />
      <Pantyhose p={[1.95, 0.705, -1.5]} r={[-Math.PI / 2, 0, 0]} s={0.9} cut={cut} flat />
      <Glow amt={glowAmt(f, T(26.28), T(27.2))} thick={0.006}>
        <Scissors p={[2.2 - ramp(t, 26.0, 26.9) * 0.25, 0.74, -0.72]} r={[-Math.PI / 2, 0, Math.PI]} s={0.85} a={t < 26.9 ? 0.08 + Math.abs(Math.sin(t * 16)) * 0.45 : 0.5} />
      </Glow>
      <Sparkles p={[1.95, 0.78, -0.72]} f={f} amt={cut > 0.6 ? 1 : 0} />
    </>
  },
})

// 11 — 27.75–28.8 "It worked." : white pants, smooth, proud
add({
  id: 'worked', from: 27.75, to: 28.8,
  cam: [{ u: 0, pos: [0.3, 1.1, 2.6], look: [0, 0.95, 0], fov: 40 }, { u: 1, pos: [0.25, 1.2, 3.1], look: [0, 1.0, 0], fov: 40 }],
  post: { focus: 2.8, range: 0.6, maxBlur: 9 },
  scene: ({ f }) => <>
    <Bedroom f={f} />
    <Person id="sara" look={SARA_WHITE} pose={P(POSE.hips, f)} face={{ mood: 'proud' }} p={[0, 0, 0.2]}>
      <Sparkles p={[0, 0.55, 0.1]} f={f} n={6} spread={0.45} size={0.13} />
    </Person>
  </>,
})

// 12 — 28.8–30.55 "She took her $5,000 in savings" : cash on the vanity glows
add({
  id: 'savings', from: 28.8, to: 30.55,
  cam: [{ u: 0, pos: [-0.25, 1.5, -1.55], look: [-0.22, 0.78, -2.5], fov: 32 }, { u: 1, pos: [-0.2, 1.35, -1.8], look: [-0.22, 0.78, -2.5], fov: 32 }],
  post: { focus: 0.85, range: 0.25, maxBlur: 12 },
  scene: ({ f, t, T }) => <>
    <Bedroom f={f} />
    <Glow amt={glowAmt(f, T(29.18), T(30.4))} thick={0.006}>
      <Cash p={[-0.35, 0.765, -2.55]} r={[0, 0.3, 0]} n={8} s={1.4} />
      <Cash p={[-0.12, 0.765, -2.5]} r={[0, -0.2, 0]} n={6} s={1.4} />
      <Cash p={[-0.24, 0.765, -2.38]} r={[0, 0.9, 0]} n={5} s={1.4} />
    </Glow>
    <Sparkles p={[-0.22, 0.9, -2.45]} f={f} amt={t > 29.2 ? 1 : 0} spread={0.25} />
  </>,
})

// 13 — 30.55–33.35 "and drove to the hosiery mills in North Carolina." : highway tracking shot, sign, mill
add({
  id: 'drive', from: 30.55, to: 33.35,
  cam: [{ u: 0, pos: [-12, 3.2, 15], look: [-6, 1.0, 0], fov: 40 }, { u: 1, pos: [12, 3.8, 15], look: [20, 2.0, -6], fov: 40 }],
  ease: (x) => x,
  post: { maxBlur: 0 },
  scene: ({ f, t }) => <Highway f={f} carX={-8 + (t - 30.55) * 8.5} />,
})

// 14 — 33.35–35.55 "Every single one said no." : pitch on the mill floor, three men cross arms
add({
  id: 'mills_no', from: 33.35, to: 35.55,
  cam: [{ u: 0, pos: [0.15, 1.6, 4.2], look: [0.05, 1.2, -0.8], fov: 42 }, { u: 1, pos: [0.1, 1.55, 3.6], look: [0.05, 1.2, -0.8], fov: 42 }],
  post: { focus: 2.4, range: 0.9, maxBlur: 8 },
  scene: ({ f, t }) => {
    const pose = P(POSE.hold, f)
    const [mx, my] = mid(rig(SARA, pose))
    const men: [Look, number, number][] = [[MILL_MAN, -0.62, -1.7], [DOOR_MAN, 0.0, -0.75], [MILL_OWNER, 0.62, -1.75]]
    return <>
      <Mill f={f} />
      {men.map(([L, x, z], i) => <Person key={i} id={`m${i}`} look={L} pose={P(t > 34.3 ? POSE.cross : POSE.rest, f, i)} face={{ mood: t > 34.3 ? (i === 1 ? 'furious' : 'angry') : 'smug', blink: blinkAt(f, i + 10), talk: i === 1 ? talk(f, t, 34.3, 34.9) : 0 }} p={[x, 0, z]} />)}
      <Person id="sara" look={SARA} pose={pose} face={{ mood: t > 34.6 ? 'sad' : 'smile', blink: blinkAt(f, 13) }} p={[0.78, 0, 0.75]} flip>
        <Pantyhose p={[mx, my + 0.05, 0.05]} s={0.55} cut={1} />
      </Person>
    </>
  },
})

// 15 — 35.55–38.1 "Two weeks later, one mill owner called back." : phone glows, owner picks up
add({
  id: 'owner_call', from: 35.55, to: 38.1,
  cam: [{ u: 0, pos: [1.3, 1.45, 1.0], look: [-0.45, 1.15, -2.05], fov: 38 }, { u: 1, pos: [0.6, 1.4, 0.5], look: [-0.45, 1.2, -2.05], fov: 38 }],
  post: { focus: 2.2, range: 0.5, maxBlur: 9 },
  scene: ({ f, t, T }) => {
    const up = t > 37.1
    const pose = P(up ? POSE.phone : POSE.rest, f)
    const r = rig(MILL_OWNER, pose)
    return <>
      <MillOffice f={f} lift={up ? 1 : 0} />
      {!up && <Glow amt={glowAmt(f, T(36.6), T(37.1))} thick={0.006}><Phone p={[-0.9, 0.785, -1.25]} r={[0, 0.3, 0]} /></Glow>}
      <Person id="owner" look={MILL_OWNER} pose={pose} face={{ mood: up ? 'smile' : 'focus', talk: talk(f, t, 37.4, 38.0), blink: blinkAt(f, 14), look: up ? [0, 0] : [-0.5, 0.5] }} p={[-0.45, 0, -2.05]}>
        {up && <Handset r={r} glow={glowAmt(f, T(37.18), T(37.9))} />}
      </Person>
    </>
  },
})

// 16 — 38.1–41.3 "His daughters told him, Dad, this is a great idea." : family dinner
add({
  id: 'daughters', from: 38.1, to: 41.3,
  cam: [{ u: 0, pos: [0.1, 1.6, 3.9], look: [-0.25, 1.1, -1.0], fov: 44 }, { u: 1, pos: [-0.2, 1.55, 3.3], look: [-0.3, 1.12, -1.0], fov: 44 }],
  post: { focus: 2.9, range: 0.9, maxBlur: 8 },
  scene: ({ f, t }) => {
    const said = (i: number) => talk(f, t, 39.5 + i * 0.05, 40.9)
    return <>
      <Dining f={f} />
      <Person id="owner" look={MILL_OWNER} pose={P(t > 40.5 ? POSE.thumbs : POSE.rest, f)} face={{ mood: mood(t, [[39.5, 'shock'], [40.5, 'grin']], 'neutral'), blink: blinkAt(f, 15) }} p={[-1.75, 0, -0.5]} />
      <Person id="d1" look={DAUGHTER_A} pose={P(t > 39.4 ? POSE.point : POSE.rest, f, 1)} face={{ mood: 'grin', talk: said(0), blink: blinkAt(f, 16) }} p={[-0.6, 0, -1.6]} h={1.6} flip />
      <Person id="d2" look={DAUGHTER_B} pose={P(t > 39.4 ? POSE.cheer : POSE.rest, f, 2)} face={{ mood: 'laugh', talk: said(1), blink: blinkAt(f, 17) }} p={[0.5, 0, -1.6]} h={1.6} />
      <Person id="d3" look={DAUGHTER_C} pose={P(t > 39.4 ? POSE.hold : POSE.rest, f, 3)} face={{ mood: 'grin', talk: said(2), blink: blinkAt(f, 18) }} p={[1.5, 0, -1.1]} h={1.3} />
    </>
  },
})

// 17 — 41.3–44.85 "Then she called Neiman Marcus and got 10 minutes with a buyer." : office, clock glows
add({
  id: 'buyer_office', from: 41.3, to: 44.85,
  cam: [{ u: 0, pos: [-1.5, 1.6, 2.6], look: [0.05, 1.2, -1.5], fov: 40 }, { u: 1, pos: [-1.0, 1.5, 1.8], look: [0.1, 1.22, -1.5], fov: 40 }],
  post: { focus: 3.0, range: 0.9, maxBlur: 8 },
  scene: ({ f, t, T }) => <>
    <BuyerOffice f={f} clockGlow={<GlowCard w={0.36} h={0.36} p={[0, 0, 0.03]} amt={glowAmt(f, T(43.16), T(44.4))} />} />
    <Person id="buyer" look={BUYER} pose={P(t > 43.1 ? { armL: [10, 8], armR: [125, 25] } : POSE.cross, f)} face={{ mood: t > 43.1 ? 'smug' : 'neutral', blink: blinkAt(f, 19), talk: talk(f, t, 43.1, 43.9) }} p={[0.5, 0, -2.45]} />
    <Person id="sara" look={SARA} pose={P(POSE.hold, f)} face={{ mood: 'grin', blink: blinkAt(f, 20) }} p={[-0.5, 0, -0.6]}>
      <SpanxBox p={[0, 0.82, 0.08]} s={0.75} />
    </Person>
  </>,
})

// 18 — 44.85–47.85 "Sara took her into the ladies' room and showed her the difference."
add({
  id: 'ladies', from: 44.85, to: 47.85,
  cam: [{ u: 0, pos: [0.3, 1.5, 2.9], look: [0.1, 1.12, -1.55], fov: 42 }, { u: 1, pos: [0.15, 1.45, 2.2], look: [0.1, 1.12, -1.55], fov: 42 }],
  exposure: 0.8,
  post: { focus: 2.6, range: 0.8, maxBlur: 8 },
  scene: ({ f, t, T }) => <>
    <LadiesRoom f={f} />
    <Person id="buyer" look={BUYER} pose={P(t > 47.0 ? POSE.shrug : POSE.cross, f)} face={{ mood: t > 47.0 ? 'shock' : 'neutral', blink: blinkAt(f, 21), look: [-0.6, 0.4] }} p={[0.75, 0, -1.4]} />
    <Person id="sara" look={SARA_WHITE} pose={P(t > 46.6 ? POSE.hips : POSE.rest, f)} face={{ mood: t > 46.6 ? 'smug' : 'smile', blink: blinkAt(f, 22) }} p={[-0.55, 0, -1.7]}>
      <Sparkles p={[0, 0.5, 0.1]} f={f} n={6} spread={0.4} size={0.13} amt={t > 46.9 ? 1 : 0} />
      <GlowCard w={0.34} h={0.62} p={[0, 0.48, 0.03]} amt={glowAmt(f, T(47.06), T(47.85) + 3)} />
    </Person>
  </>,
})

// 19 — 47.85–49.25 "The buyer said yes." : close-up, laugh, thumbs up
add({
  id: 'yes', from: 47.85, to: 49.25, exposure: 0.8,
  cam: [{ u: 0, pos: [0.6, 1.5, 1.2], look: [0.75, 1.25, -1.4], fov: 36 }, { u: 1, pos: [0.65, 1.48, 0.9], look: [0.75, 1.25, -1.4], fov: 36 }],
  post: { focus: 1.3, range: 0.3, maxBlur: 12 },
  scene: ({ f, t }) => <>
    <LadiesRoom f={f} />
    <Person id="buyer" look={BUYER} pose={P(t > 48.4 ? POSE.thumbs : POSE.cross, f)} face={{ mood: t > 48.4 ? 'laugh' : 'smug', blink: blinkAt(f, 23), talk: talk(f, t, 48.4, 48.9) }} p={[0.75, 0, -1.4]} />
  </>,
})

// 20 — 49.25–51.05 "Team scissors? Subscribe." : Sara smug with glowing scissors (subscribe widget overlay)
add({
  id: 'team', from: 49.25, to: 51.05, exposure: 0.8,
  cam: [{ u: 0, pos: [-0.2, 1.5, 1.5], look: [-0.4, 1.2, -1.7], fov: 38 }, { u: 1, pos: [-0.25, 1.48, 1.15], look: [-0.4, 1.2, -1.7], fov: 38 }],
  post: { focus: 2.0, range: 0.4, maxBlur: 10 },
  scene: ({ f, T }) => {
    const pose = P({ armL: [10, 8], armR: [120, 20] }, f)
    const r = rig(SARA_WHITE, pose)
    return <>
      <LadiesRoom f={f} />
      <Person id="sara" look={SARA_WHITE} pose={pose} face={{ mood: 'smug', blink: blinkAt(f, 24) }} p={[-0.55, 0, -1.7]}>
        <Glow amt={glowAmt(f, T(49.6), T(51.0))} thick={0.007}>
          <Scissors p={[r.handR[0], r.handR[1] + 0.08, 0.1]} r={[0, 0, 1.4]} s={0.85} a={Math.abs(Math.sin(f * 0.3)) * 0.5} />
        </Glow>
      </Person>
    </>
  },
})

// 21 — 51.05–53.55 "Then Oprah named it one of her favorite things." : TV stage, host holds the box up
add({
  id: 'studio', from: 51.05, to: 53.55,
  cam: [{ u: 0, pos: [0.2, 2.2, 6.6], look: [-0.5, 1.4, -2.5], fov: 34 }, { u: 1, pos: [-0.2, 2.0, 5.4], look: [-0.6, 1.4, -2.5], fov: 32 }],
  post: { focus: 5.5, range: 1.5, maxBlur: 7 },
  scene: ({ f, t, T }) => {
    const pose = P(t > 52.4 ? POSE.holdHigh : POSE.wave, f)
    const [mx, my] = mid(rig(HOST, pose))
    return <>
      <Studio f={f} />
      <Person id="host" look={HOST} pose={pose} face={{ mood: t > 52.4 ? 'laugh' : 'grin', blink: blinkAt(f, 25), talk: talk(f, t, 51.3, 52.3) }} p={[-0.9, 0.4, -2.5]}>
        {t > 52.4 && <Glow amt={glowAmt(f, T(52.46), T(53.5))} thick={0.008}><SpanxBox p={[mx, my - 0.15, 0.1]} s={0.8} /></Glow>}
      </Person>
    </>
  },
})

// 22 — 53.55–57.95 "In 2021, Spanx was valued at $1.2 billion" : HQ celebration, logo glow, confetti
add({
  id: 'valued', from: 53.55, to: 57.95,
  cam: [{ u: 0, pos: [2.6, 1.55, 1.6], look: [2.8, 1.65, -4.5], fov: 40 }, { u: 1, pos: [2.2, 1.7, 2.6], look: [2.6, 1.6, -4.5], fov: 44 }],
  post: { focus: 4.2, range: 1.4, maxBlur: 6 },
  scene: ({ f, t, T }) => <>
    <HQ f={f} confetti={ramp(t, 55.9, 56.6)} logoGlow={glowAmt(f, T(55.88), T(57.9))} />
    <Person id="boss" look={SARA_BOSS} pose={P(t > 55.9 ? POSE.cheer : POSE.hips, f)} face={{ mood: t > 55.9 ? 'laugh' : 'proud', blink: blinkAt(f, 26) }} p={[2.4, 0, -2.6]} />
    {([[1.65, -3.3, WORKER_A], [3.2, -3.35, WORKER_B], [1.35, -1.7, WORKER_D], [3.5, -1.75, WORKER_C]] as [number, number, Look][]).map(([x, z, L], i) => (
      <Person key={i} id={`w${i}`} look={L} pose={P(t > 55.9 ? POSE.cheer : POSE.rest, f, i)} face={{ mood: t > 55.9 ? 'laugh' : 'smile', blink: blinkAt(f, i + 27) }} p={[x, 0, z]} h={1.7} />
    ))}
  </>,
})

// 23 — 57.95–62.95 "and Sara gave every employee $10,000 and two first-class plane tickets."
add({
  id: 'gift', from: 57.95, to: 62.95,
  cam: [{ u: 0, pos: [-3.5, 1.6, 5.4], look: [-4.3, 1.2, 0.3], fov: 42 }, { u: 1, pos: [-3.9, 1.55, 4.6], look: [-4.3, 1.2, 0.3], fov: 42 }],
  post: { focus: 2.8, range: 1.0, maxBlur: 8 },
  scene: ({ f, t, T }) => {
    const ws: [Look, number, number][] = [[WORKER_A, -4.95, 1.0], [WORKER_C, -3.75, 0.85], [WORKER_B, -4.6, -0.2], [WORKER_D, -4.0, -0.35]]
    const envOn = t > 59.5, tixOn = t > 61.0
    return <>
      <HQ f={f} confetti={0.5} />
      <Person id="boss" look={SARA_BOSS} pose={P(POSE.point, f)} face={{ mood: 'grin', blink: blinkAt(f, 31) }} p={[-3.0, 0, 1.9]} />
      {ws.map(([L, x, z], i) => {
        const pose = P(envOn ? (i % 2 ? POSE.thumbs : POSE.holdHigh) : POSE.rest, f, i)
        const r = rig(L, pose, 1.7)
        const [mx, my] = mid(r)
        return <Person key={i} id={`g${i}`} look={L} pose={pose} face={{ mood: envOn ? (tixOn ? 'laugh' : 'shock') : 'smile', blink: blinkAt(f, i + 32) }} p={[x, 0, z]} h={1.7}>
          {envOn && i % 2 === 0 && <CardProp id="env" w={0.3} h={0.2} p={[mx, my + 0.06, 0.06]} draw={drawEnvelope} />}
          {envOn && i % 2 === 0 && <GlowCard w={0.3} h={0.2} p={[mx, my + 0.06, 0.055]} amt={glowAmt(f, T(59.52), T(60.7))} />}
          {tixOn && i % 2 === 1 && <CardProp id="tix" w={0.3} h={0.16} p={[r.handR[0], r.handR[1] + 0.08, 0.06]} draw={drawTicket} />}
          {tixOn && i % 2 === 1 && <GlowCard w={0.3} h={0.16} p={[r.handR[0], r.handR[1] + 0.08, 0.055]} amt={glowAmt(f, T(61.32), T(62.6))} />}
        </Person>
      })}
    </>
  },
})

// 24 — 62.95–65.7 "So next time everyone says no to your idea," : the mill men, arms crossed
add({
  id: 'lesson_no', from: 62.95, to: 65.7,
  cam: [{ u: 0, pos: [0.0, 1.5, 3.4], look: [0.0, 1.25, -1.0], fov: 42 }, { u: 1, pos: [0.0, 1.45, 2.5], look: [0.0, 1.3, -1.0], fov: 42 }],
  post: { focus: 2.6, range: 0.8, maxBlur: 8 },
  scene: ({ f, t }) => {
    const men: [Look, number, number][] = [[MILL_MAN, -0.62, -1.7], [DOOR_MAN, 0.0, -0.75], [MILL_OWNER, 0.62, -1.75]]
    return <>
      <Mill f={f} run={false} />
      {men.map(([L, x, z], i) => <Person key={i} id={`m${i}`} look={L} pose={P(POSE.cross, f, i)} face={{ mood: t > 64.0 ? 'furious' : 'angry', blink: blinkAt(f, i + 40), talk: talk(f, t, 64.0, 64.6) }} p={[x, 0, z]} />)}
    </>
  },
})

// 25 — 65.7–68.2 "remember the saleswoman with the scissors." : framed scissors glow, pull back
add({
  id: 'final', from: 65.7, to: 68.2,
  cam: [{ u: 0, pos: [-3.5, 1.75, -6.2], look: [-3.6, 1.7, -7.9], fov: 36 }, { u: 1, pos: [-2.4, 1.7, -3.6], look: [-3.4, 1.45, -7.6], fov: 40 }],
  post: { focus: 3.0, range: 1.2, maxBlur: 6 },
  scene: ({ f, T }) => <>
    <HQ f={f} />
    <GlowCard w={0.95} h={1.15} p={[-3.6, 1.75, -7.8]} amt={glowAmt(f, T(67.14), T(68.2) + 5)} />
    <Person id="boss" look={SARA_BOSS} pose={P(POSE.hips, f)} face={{ mood: 'smug', blink: blinkAt(f, 44), look: [-0.5, 0] }} p={[-2.6, 0, -7.0]} />
  </>,
})

export const SHOTS = shots
