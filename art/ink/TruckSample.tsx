// ============================================================
// INK STYLE SAMPLE (owner 2026-12-11): the first 26.6 s of the owner-approved
// "Same Paycheck, One Bought a Truck" voice, redrawn in the ink style studied
// from ref5. A look test: same audio as the shipped reel, so the two can be
// compared side by side. Every phrase gets its own action; camera never sits still.
// ============================================================
import React from 'react'
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion'
import WORDS from '../../public/ink/truck_words.json'
import { InkDefs, C, Slam, Pill, Stamp, Burst, Sparkles, SpeedLines, Mark, popS, slamS, shake, keyed, prog, lerp, clamp01, hash } from './kit'
import { Actor, poseAt, walkPose, POSES, type Face } from './you'
import { Sky, Hills, Ground, GROUND, Tree, Office, Dealership, House, Truck, OldCar, Calendar, FlyPage, Envelope, Contract, Bill, Wallet, RainCloud, PovHands, Lobby } from './props'
import { Frame, HalftoneWipe, buildPhrases, type Word } from './Frame'

const W = WORDS as Word[]
const at = (i: number) => Math.round(W[i].s * 30)          // # frame when word i is spoken
export const TS_FRAMES = 798
const FEET = 1585

const PHRASES = buildPhrases(W,
  [[0, 3], [4, 10], [11, 17], [18, 20], [21, 26], [27, 31], [32, 35], [36, 40], [41, 45], [46, 49], [50, 55], [56, 59], [60, 66], [67, 69], [70, 71], [72, 77], [78, 80], [81, 86], [87, 91]],
  [{ from: 13, to: 15, text: '$40,000' }, { from: 18, to: 18, text: '7' }, { from: 33, to: 35, text: '$100,000.' }, { from: 63, to: 65, text: '$90,000' },
    { from: 73, to: 75, text: '$1,400' }, { from: 79, to: 79, text: '7' }, { from: 88, to: 89, text: '$300' }],
  [6, 10, 13, 18, 19, 25, 33, 48, 49, 55, 61, 62, 63, 68, 71, 73, 80, 84, 88])
const CHAPTERS: [number, string][] = [[0, 'same job, same day'], [W[18].s, 'seven years later'], [W[36].s, 'the first payday'],
  [W[50].s, 'the dealership'], [W[70].s, 'the payment'], [W[81].s, 'the used car']]

// # sound effects on the pops (ref5: one about every 0.75 s)
const SFX: [number, string, number][] = [
  [0, 'whoosh', 0.3], [at(6), 'pop', 0.4], [at(9), 'pop', 0.45], [at(13), 'impact', 0.5], [at(13) + 2, 'cash', 0.5], [at(16), 'softpop', 0.45],
  [at(18), 'whoosh', 0.4], ...[0, 6, 12, 18, 24].map((d) => [at(18) + 4 + d, 'tick', 0.3] as [number, string, number]),
  [at(21), 'swish', 0.35], [at(25), 'thud', 0.45], [at(26), 'impact', 0.45], [at(27), 'whoosh', 0.35], [at(33), 'chime', 0.55], [at(33) + 3, 'cash', 0.5],
  [at(36), 'swish', 0.4], [at(36) + 2, 'pop', 0.4], [at(48), 'impact', 0.6], [at(49), 'coin', 0.5],
  [at(50), 'whoosh', 0.4], [at(55), 'ding', 0.35], [at(61), 'riser', 0.35], [at(63), 'cash', 0.6], [at(61) + 22, 'thud', 0.4], [at(66), 'pop', 0.4], [at(67), 'impact', 0.65],
  [at(70), 'whoosh', 0.4], [at(71), 'pop', 0.45], [at(73), 'cash', 0.55], [at(77), 'softpop', 0.4], ...[0, 5, 10, 15, 20].map((d) => [at(79) + d, 'tick', 0.25] as [number, string, number]),
  [at(81), 'whoosh', 0.4], [at(84) + 12, 'thud', 0.6], [at(84) + 18, 'crack', 0.35], [at(88), 'coin', 0.55], [at(91), 'softpop', 0.4],
]

// # camera: look at world point (x, y) with zoom z (+ optional shake offset)
const Cam: React.FC<{ x: number; y: number; z: number; sx?: number; sy?: number; children: React.ReactNode }> = ({ x, y, z, sx = 0, sy = 0, children }) => (
  <g transform={`translate(${540 + sx} ${960 + sy}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>
)
const talk = (f: number, a: number, b: number) => (f >= at(a) && f < at(b) + 6 ? 1 : 0)

// ------------------------------------------------------------ shot A: same job, same day, $40,000 a year
const ShotA: React.FC<{ f: number }> = ({ f }) => {
  const samX = keyed(f, [[0, -160], [26, 330]]), leoX = keyed(f, [[0, 1240], [26, 750]])
  const walking = f < 26
  const samPose = walking ? walkPose(f) : poseAt(f, [[26, 'idle'], [at(6), 'wave'], [at(11), 'present'], [at(13), 'cheer']])
  const leoPose = walking ? walkPose(f + 4) : poseAt(f, [[26, 'idle'], [at(6), 'wave'], [at(11), 'thumbs'], [at(13), 'cheer']])
  const face: Face = f >= at(13) ? 'grin' : f >= at(6) ? 'smile' : 'smile'
  return <Cam x={540} y={keyed(f, [[0, 1180], [150, 1150]])} z={keyed(f, [[0, 1.0], [150, 1.08]])}>
    <Sky w={1080} h={1300} f={f} sunX={900} sunY={540} />
    <Hills w={1080} y={1120} />
    <Ground w={1080} f={f} cars />
    <Tree x={60} y={GROUND.walk + 4} s={1.05} f={f} /><Tree x={1030} y={GROUND.walk + 4} s={0.95} f={f} />
    <Office x={540} y={GROUND.walk} w={680} floors={4} f={f} />
    <Calendar x={930} y={760} s={0.7 * popS(f, at(9))} top="DAY" big="1" r={6} />
    <Sparkles x={930} y={760} f={f} at={at(9)} spread={140} />
    <Burst x={540} y={900} w={300} text="FIRST DAY!" k={f < at(13) ? popS(f, at(7)) : 1 - clamp01((f - at(13)) / 5)} size={46} />
    <Actor look="sam" pose={samPose} face={face} x={samX} y={FEET} s={0.95} f={f} seed={1} />
    <Actor look="you" pose={leoPose} face={face} x={leoX} y={FEET} s={0.95} f={f} seed={2} flip />
    <Slam x={500} y={830} text="$40,000" k={slamS(f, at(13))} size={160} />
    <Pill x={500} y={910} text="A YEAR" k={popS(f, at(16))} />
  </Cam>
}

// ------------------------------------------------------------ shot B1: seven years later (calendar flips at dusk)
const ShotB1: React.FC<{ f: number }> = ({ f }) => {
  const t = f - at(18)
  const year = Math.min(7, 1 + Math.floor(t / 5))
  return <Cam x={540} y={1100} z={keyed(f, [[at(18), 1.04], [at(21), 1.14]])}>
    <Sky w={1080} h={1300} f={f} night={clamp01(t / 30) * 0.8} sunX={900} sunY={540 + t * 6} />
    <Hills w={1080} y={1120} />
    <Ground w={1080} f={f} />
    <Office x={540} y={GROUND.walk} w={680} floors={4} f={f} />
    <rect x={-200} y={0} width={1480} height={2000} fill="#1D2A55" opacity={clamp01(t / 30) * 0.25} />
    <Calendar x={540} y={1010} s={1.7 * popS(f, at(18), 7)} top="YEAR" big={String(year)} />
    {/* # torn pages fly away up-right, one per year */}
    {Array.from({ length: 6 }, (_, i) => {
      const a = 4 + i * 5, k = clamp01((t - a) / 22)
      return k > 0 && k < 1 ? <FlyPage key={i} x={lerp(700, 1150 - i * 40, k)} y={lerp(1000, 380 + hash(i) * 200, k) - Math.sin(k * 3.14) * 120} r={k * (200 + i * 40)} s={1.2} /> : null
    })}
  </Cam>
}

// ------------------------------------------------------------ shot B2: nothing saved vs $100,000 (pan across one wide street)
const ShotB2: React.FC<{ f: number }> = ({ f }) => {
  const camX = keyed(f, [[at(21), 520], [at(27), 540], [at(27) + 22, 1380]])
  const samPose = poseAt(f, [[at(21), 'idle'], [at(25), 'shrug']])
  const leoPose = poseAt(f, [[at(27), 'idle'], [at(33), 'cheer']])
  const pan = clamp01((f - at(27)) / 22)
  return <Cam x={camX} y={1140} z={1.04}>
    <Sky w={1900} h={1300} f={f} sunX={1560} sunY={560} />
    <defs><linearGradient id="gloom" x1="0" y1="0" x2="1" y2="0"><stop offset="0.5" stopColor="#7C8796" stopOpacity={0.4} /><stop offset="1" stopColor="#7C8796" stopOpacity={0} /></linearGradient></defs>
    <rect x={-200} y={0} width={1400} height={1300} fill="url(#gloom)" />
    <Hills w={1900} y={1120} />
    <Ground w={1900} f={f} />
    <House x={260} y={GROUND.walk} col="#C9C2B4" s={0.9} />
    <House x={1640} y={GROUND.walk} col="#F6CFA0" s={0.95} />
    <Tree x={1120} y={GROUND.walk + 4} f={f} /><Tree x={1880} y={GROUND.walk + 4} s={0.9} f={f} />
    <SpeedLines x={camX - 300} y={1200} h={600} o={pan > 0 && pan < 1 ? 0.5 : 0} dir={1} f={f} />
    {/* # Sam: wallet empty, a rain cloud only over him, $0 */}
    <RainCloud x={420} y={900} f={f} k={popS(f, at(26))} />
    <Actor look="sam" pose={samPose} face={f >= at(25) ? 'worried' : 'neutral'} x={420} y={FEET} s={0.95} f={f} seed={1} />
    <Wallet x={640} y={1240} s={popS(f, at(25))} f={f} at={at(25)} />
    <Slam x={420} y={800} text="$0" k={slamS(f, at(26))} size={170} col="#8E99A6" colD="#56606B" />
    {/* # Leo: money falling, $100,000+ */}
    <Actor look="you" pose={leoPose} face={f >= at(33) ? 'grin' : 'smile'} x={1380} y={FEET} s={0.95} f={f} seed={2} flip />
    {f >= at(33) && Array.from({ length: 14 }, (_, i) => {
      const t = (f - at(33) - i * 3) / 40
      return t > 0 && t < 1.4 ? <Bill key={i} x={1180 + hash(i) * 400} y={lerp(520, 1500, Math.min(1, t))} r={Math.sin(t * 6 + i) * 40} s={0.7} /> : null
    })}
    <Slam x={1380} y={830} text="$100,000+" k={slamS(f, at(33))} size={150} col="#3FA65A" colD="#256B38" />
    <Sparkles x={1380} y={790} f={f} at={at(33)} spread={260} n={6} />
  </Cam>
}

// ------------------------------------------------------------ shot C: their very first payday (POV hands)
const ShotC: React.FC<{ f: number }> = ({ f }) => {
  const punch = keyed(f, [[at(48) - 1, 0], [at(48) + 3, 0.16]])
  const sh = shake(f, at(48), 14, 10)
  return <Cam x={540} y={1080} z={keyed(f, [[at(36), 1.0], [at(48), 1.07]]) + punch} sx={sh.x} sy={sh.y}>
    <Lobby f={f} />
    <PovHands hx={540} hy={1300} spread={190}>
      <Envelope x={540} y={1180} s={2.1 * popS(f, at(36) + 2, 8)} r={-4} open={prog(f, at(49), 10)} />
    </PovHands>
    <Stamp x={540} y={1150} text="PAYDAY #1" k={slamS(f, at(48), 6)} size={70} r={-10} />
  </Cam>
}

// ------------------------------------------------------------ shot D: dealership, $90,000 truck, no money down
const ShotD: React.FC<{ f: number }> = ({ f }) => {
  const a = at(50), walkEnd = a + 54
  const samX = keyed(f, [[a, 260], [walkEnd, 1040]], (t) => t)
  const camX = keyed(f, [[a, 540], [walkEnd, 1140], [at(61), 1240]])
  const truckX = keyed(f, [[at(61), 2500], [at(61) + 22, 1440]])
  const spin = f < at(61) + 22 ? (f - at(61)) * -24 : 0
  const samPose = f < walkEnd ? walkPose(f) : poseAt(f, [[walkEnd, 'idle'], [at(61), 'shock'], [at(66), 'cheer'], [at(67), 'thumbs']])
  const sh = shake(f, at(67), 12, 10)
  return <Cam x={camX} y={1130} z={1.02} sx={sh.x} sy={sh.y}>
    <Sky w={2100} h={1300} f={f} sunX={300} sunY={560} />
    <Hills w={2100} y={1120} />
    <Ground w={2100} f={f} />
    <Tree x={120} y={GROUND.walk + 4} f={f} />
    <Dealership x={1480} y={GROUND.walk} f={f} />
    <Actor look="suit" pose={poseAt(f, [[a, 'idle'], [at(55), 'wave'], [at(61), 'present'], [at(67), 'thumbs']])} face={f >= at(67) ? 'grin' : 'smug'} x={1700} y={FEET} s={0.92} f={f} seed={3} flip talk={talk(f, 67, 69)} />
    {f >= at(61) && <Truck x={truckX} y={FEET + 10} s={0.95} spin={spin} shine={clamp01((f - at(61) - 24) / 16)} />}
    <Sparkles x={1440} y={1300} f={f} at={at(61) + 22} spread={360} n={6} />
    <SpeedLines x={samX - 80} y={1350} h={300} o={f < walkEnd ? 0.55 : 0} f={f} />
    <Actor look="sam" pose={samPose} face={f >= at(61) ? 'grin' : 'smile'} x={samX} y={FEET} s={0.95} f={f} seed={1} talk={talk(f, 56, 66)} />
    <Mark x={samX + 60} y={880} k={popS(f, at(61))} />
    <Slam x={1260} y={820} text="$90,000" k={slamS(f, at(63))} size={180} />
    <Stamp x={1440} y={1230} text="NO MONEY DOWN" k={slamS(f, at(67), 6)} size={62} r={-7} />
  </Cam>
}

// ------------------------------------------------------------ shot E: the loan contract, $1,400 a month for 7 years
const ShotE: React.FC<{ f: number }> = ({ f }) => {
  const filled = prog(f, at(79), 24)
  const face: Face = f >= at(79) + 4 ? 'worried' : f >= at(73) ? 'shock' : 'neutral'
  return <Cam x={560} y={keyed(f, [[at(70), 1100], [at(81), 1060]])} z={keyed(f, [[at(70), 1.0], [at(81), 1.1]])}>
    <Lobby f={f + 400} />
    <Actor look="sam" pose={poseAt(f, [[at(70), 'idle'], [at(71), POSES.cash], [at(79), 'shock']])} face={face} x={250} y={2140} s={1.75} f={f} seed={1} talk={0} />
    <Contract x={700} y={keyed(f, [[at(71), 1400], [at(71) + 8, 1290]])} s={1.15 * popS(f, at(71), 8)} r={6} filled={filled} />
    <Slam x={690} y={800} text="$1,400" k={slamS(f, at(73))} size={190} />
    <Pill x={690} y={885} text="A MONTH" k={popS(f, at(77))} />
    <Mark x={340} y={1000} k={popS(f, at(79) + 4)} ch="!" />
  </Cam>
}

// ------------------------------------------------------------ shot F: Leo's beat-up used car, $300 a month
const ShotF: React.FC<{ f: number }> = ({ f }) => {
  const land = at(84) + 12
  const carY = f < land ? keyed(f, [[at(84), 700], [land, FEET + 8]], (t) => t * t) : FEET + 8 - Math.abs(Math.sin((f - land) / 3)) * 30 * Math.max(0, 1 - (f - land) / 14)
  const sq = f >= land && f < land + 6 ? 1 - 0.08 * Math.sin(((f - land) / 6) * Math.PI) : 1
  return <Cam x={540} y={1150} z={keyed(f, [[at(81), 1.0], [TS_FRAMES, 1.06]])}>
    <Sky w={1080} h={1300} f={f} sunX={180} sunY={560} />
    <Hills w={1080} y={1120} />
    <Ground w={1080} f={f} cars />
    <House x={330} y={GROUND.walk} col="#BFD6E8" s={0.95} />
    <Tree x={1010} y={GROUND.walk + 4} s={0.95} f={f} />
    {f >= at(84) && <g transform={`translate(0 ${carY}) scale(1 ${sq}) translate(0 ${-carY})`}><OldCar x={400} y={carY} s={0.95} /></g>}
    {f >= land && f < land + 14 && [0, 1, 2, 3].map((i) => <circle key={i} cx={400 + (i - 1.5) * 160 + (f - land) * (i - 1.5) * 4} cy={FEET - 10 - (f - land) * 2} r={30 + (f - land) * 3} fill="#FFFFFF" stroke="#1C1B17" strokeWidth={4} opacity={1 - (f - land) / 14} />)}
    {/* # the hubcap falls off and rolls away */}
    {f >= land + 6 && <g transform={`translate(${590 + (f - land - 6) * 9} ${FEET - 20}) rotate(${(f - land) * 20})`}><circle r={22} fill="#C9CFD6" stroke="#1C1B17" strokeWidth={4} /><path d="M-14 0 H14 M0 -14 V14" stroke="#1C1B17" strokeWidth={3} /></g>}
    <Actor look="you" pose={poseAt(f, [[at(81), 'present'], [land + 4, 'thumbs']])} face={f >= land + 4 ? 'grin' : 'smile'} x={850} y={FEET} s={0.95} f={f} seed={2} flip talk={talk(f, 81, 86)} />
    <Burst x={250} y={1120} w={240} text="CLUNK!" k={popS(f, land)} size={44} />
    <Slam x={560} y={820} text="$300" k={slamS(f, at(88))} size={200} />
    <Pill x={560} y={910} text="A MONTH" k={popS(f, at(91))} />
  </Cam>
}

// ------------------------------------------------------------ the composition
export const InkTruckSample: React.FC = () => {
  const f = useCurrentFrame()
  const shot = f < at(18) ? ShotA : f < at(21) ? ShotB1 : f < at(36) ? ShotB2 : f < at(50) ? ShotC : f < at(70) ? ShotD : f < at(81) ? ShotE : ShotF
  const S = shot
  return <AbsoluteFill style={{ background: C.sky }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <InkDefs />
      <S f={f} />
    </svg>
    {/* # halftone dot wipe on the time jump (ref5 uses it once, at its climax) */}
    <HalftoneWipe k={f < at(18) ? clamp01((f - at(18) + 9) / 9) : 1 - clamp01((f - at(18)) / 9)} />
    <Frame t={f / 30} phrases={PHRASES} chapters={CHAPTERS} hideBottom />
    <Audio src={staticFile('ink/truck_voice.wav')} />
    {SFX.map(([fr, name, v], i) => <Sequence key={i} from={fr} durationInFrames={60}><Audio src={staticFile(`sfx/cc/${name}.wav`)} volume={v} /></Sequence>)}
  </AbsoluteFill>
}
