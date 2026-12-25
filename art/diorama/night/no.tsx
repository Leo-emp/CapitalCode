// ============================================================
// LOOP SHORT — "WHILE THEY SLEPT" (2026-12-02)
// Owner sent a reference loop (night, 3 floors: poor / middle class / the
// owner; a clock runs 11 PM → 7 AM; "5 years later") and asked to recreate
// it in our style with our own characters. No music, sound effects only.
// The picture: a three-floor cut-away at night.
//   POOR (buyer) sleeps with the phone glowing; bills tick in all night
//   (EMI, NETFLIX, INTEREST, LATE FEE) → the bank goes deeper red.
//   MIDDLE (hero) sleeps; the savings barely move ($1,200 → $1,350).
//   THE OWNER (owner look) is up all night at a laptop, coffee cups piling
//   up… ORDER #1 +$29!  — 5 YEARS LATER — the owner's floor glows green and
//   the owner sleeps too, while the business keeps paying: NEW SALE, RENT,
//   DIVIDEND… a tower of cash grows up through every floor.
//   7 AM: the other two wake up: "HOW?!" "WHAT?!"
// Set drawn fresh with the toon 3D projection engine + art/diorama/loopkit.
// Still: npx remotion still art/index.tsx NightOwnerLoop out.png --frame=300
// ============================================================
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { span, easeOut, easeInOut, lerp, rnd } from '../kit'
import { Box, INK, LW, type Cam } from '../pizzafilm/toon'
import { Cast, act, type Key } from '../story/kit'
import { getPose } from '../../rig/pose'
import { world, Room, Slab, Lamp, Plate, MoneyTag, Bubble, Bill, Bed, XW, ZF } from '../loopkit/lk'

export const NO_FPS = 30
export const NO_FRAMES = 540                         // # 18 s loop
const sec = (s: number) => Math.round(s * NO_FPS)

// ------------------------------------------------------------ story clock
export const T = {
  except: sec(1.4),                                  // # "…except the owner."
  order: sec(5.2),                                   // # ORDER #1 +$29
  night1End: sec(6.5),
  later: sec(6.6), laterE: sec(7.4),                 // # 5 YEARS LATER…
  dawn: sec(12.8),                                   // # 7 AM, same night
  wake: sec(13.3),
  card: sec(15.6), fade: sec(17.4),
}
// # time on the clock: 11 PM → 7 AM in each night (hours after 11 PM)
const hoursOf = (f: number) => f < T.later ? 8 * span(f, 0, T.night1End) : f < T.laterE ? 0 : 8 * span(f, T.laterE, T.dawn)
const clockText = (h: number) => { const t = (23 + h) % 24, hh = Math.floor(t), mm = Math.floor((t - hh) * 60 / 15) * 15; const h12 = hh % 12 === 0 ? 12 : hh % 12; return `${h12}:${String(mm).padStart(2, '0')} ${hh >= 12 ? 'PM' : 'AM'}` }
const later = (f: number) => f >= T.later + 12        // # the owner's floor has changed (5 years on)

// ------------------------------------------------------------ camera + floors
const CAM: Cam = { x: 0, y: -3.3, z: -14.5, yaw: 0, pitch: 0, f: 3200, cx: 540, cy: 1065 }
const { scr, at, wallRect, CS } = world(CAM, 1.55)
const Y_OWN = 0, Y_MID = -2.2, Y_POOR = -4.4, Y_ROOF = -6.6, RH = 2.2
const C = {
  poor: { wall: '#7A4E8E', wallS: '#5E3A72', wallD: '#6C4480', floor: '#3A2446', title: '#FF9AD6' },
  mid: { wall: '#B8904A', wallS: '#967236', wallD: '#A6823E', floor: '#5A4426', title: '#FFD86A' },
  own: { wall: '#2E4070', wallS: '#22305A', wallD: '#283A66', floor: '#18223E', title: '#9CC4FF' },
  ownL: { wall: '#2E8A5A', wallS: '#226A44', wallD: '#287A50', floor: '#164A30', title: '#8AFFB8' },
}

// ------------------------------------------------------------ money all night
// # the poor floor's bills (they keep coming, both nights)
const BILLS: [string, number][] = [['EMI', 100], ['NETFLIX', 15], ['INTEREST', 42], ['LATE FEE', 35], ['APP', 12]]
const BILL_EVERY = sec(1.05)
const billAt = (i: number) => sec(0.6) + i * BILL_EVERY + (i >= 6 ? sec(1.3) : 0)
const BILL_N = 15
const poorBank = (f: number) => -Array.from({ length: BILL_N }, (_, i) => i).reduce((s, i) => s + (f >= billAt(i) ? BILLS[i % BILLS.length][1] : 0), 0) * (f < T.laterE ? 1 : 1) - (f >= T.laterE ? 8400 : 0)
const midBank = (f: number) => f < T.laterE ? 1200 + Math.floor(4 * span(f, 0, T.night1End)) * 5 : 1350
// # the business pays while the owner sleeps (phase 2)
const PAYS: [string, number][] = [['NEW SALE', 49], ['RENT', 800], ['ORDER', 29], ['DIVIDEND', 120], ['NEW SALE', 99], ['RENT', 800]]
const PAY_EVERY = 9
const pays = (f: number) => f < T.laterE + 8 ? 0 : Math.floor((f - T.laterE - 8) / PAY_EVERY) + 1
const ownBank = (f: number) => {
  if (f < T.order) return 0
  if (f < T.laterE) return 29
  const u = span(f, T.laterE + 8, sec(15.4))
  return Math.round((18000 + (2312800 - 18000) * Math.pow(u, 1.7)) / 100) * 100
}
// # the cash tower (x on the owner's floor, grows up through the building)
const TX = 1.6, TZ = 0.45, TOWER_MAX = 5.0
const towerH = (f: number) => f < T.laterE + 8 ? 0 : TOWER_MAX * Math.pow(span(f, T.laterE + 8, sec(15.4)), 1.25)

// ------------------------------------------------------------ props
const Zzz: React.FC<{ x: number; y: number; f: number; seed?: number }> = ({ x, y, f, seed = 0 }) => (
  <g>{[0, 1, 2].map((k) => { const u = ((f + seed * 13 + k * 14) % 42) / 42; return <text key={k} x={x + u * 40 + k * 6} y={y - u * 70} fill="#FFFFFF" opacity={Math.sin(Math.PI * u)} stroke={INK} strokeWidth={5} paintOrder="stroke" style={{ font: `900 ${22 + k * 6}px "Inter"` }}>Z</text> })}</g>
)
const BankPanel: React.FC<{ x: number; y: number; w: number; h: number; v: number; col: string }> = ({ x, y, w, h, v, col }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="#141020" stroke={INK} strokeWidth={LW} />
    <text x={x + w / 2} y={y + 26} textAnchor="middle" fill="#B8AEC8" style={{ font: '800 18px "Inter"', letterSpacing: 3 }}>BANK ACCOUNT</text>
    <text x={x + w / 2} y={y + h - 14} textAnchor="middle" fill={col} style={{ font: `900 ${Math.abs(v) >= 100000 ? 34 : 42}px "Inter"` }}>{v < 0 ? '−' : ''}${Math.abs(v).toLocaleString('en-US')}</text>
  </g>
)
const Cup: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><rect x={x - 13} y={y - 30} width={26} height={30} rx={4} fill="#F4F0E6" stroke={INK} strokeWidth={3} /><rect x={x - 13} y={y - 22} width={26} height={8} fill="#8A5232" /><path d={`M${x + 13} ${y - 24} q10 3 0 14`} fill="none" stroke={INK} strokeWidth={3} /></g>
)

// ------------------------------------------------------------ acting
const SLEEP = { ...getPose('idle'), expression: 'smiling' as const, head: 0 }
const SIT_TYPE = getPose('typeSit'), SIT_TYPE_B = { ...SIT_TYPE, r: { ...SIT_TYPE.r, el: 72 }, l: { ...SIT_TYPE.l, el: -54 } }
const OWNER_KEYS: Key[] = [
  [0, SIT_TYPE, 'thinking', SIT_TYPE_B, 7],
  [sec(3.0), { ...SIT_TYPE, head: 8 }, 'worried', { ...SIT_TYPE_B, head: 8 }, 7],
  [T.order - 4, { ...getPose('celebrate'), rl: getPose('sit').rl, ll: getPose('sit').ll }, 'smiling'],
  [T.order + 26, SIT_TYPE, 'smiling', SIT_TYPE_B, 7],
]
const wakeKeys = (word: 'poor' | 'mid'): Key[] => [[0, { ...getPose('shock') }], [T.wake + 14, { ...getPose(word === 'poor' ? 'facepalm' : 'scratchHead'), expression: 'shocked' }]]

// ============================================================ the scene
export const NightOwnerScene: React.FC<{ f: number }> = ({ f }) => {
  const h = hoursOf(f), L = later(f), morning = f >= T.dawn
  const wakeU = span(f, T.wake, T.wake + 4)
  const H = towerH(f)
  const own = L ? C.ownL : C.own

  // ---------- beds
  const bedAt = (y: number) => at(-0.75, y, 0.62)
  const poorBed = bedAt(Y_POOR), midBed = bedAt(Y_MID), ownBed = bedAt(Y_OWN)
  const awakeAt = (y: number) => at(0.35, y, 0.45)

  // ---------- owner at the desk (night 1)
  const ownStand = at(-0.4, Y_OWN, 0.74)
  const ownSit = { ...ownStand, y: ownStand.y - 45 * ownStand.scale / CS }
  const ownPose = act(f, OWNER_KEYS)
  const cups = Math.min(7, Math.floor(h))

  // ---------- header
  const sky = morning ? '#E89A6A' : '#1E1A36'
  const flash = f >= T.later && f < T.laterE ? 1 - span(f, T.later + 6, T.laterE) : 0
  const cardK = f >= T.card ? easeOut(span(f, T.card, T.card + 10)) : 0
  const clockA = ((23 + h) % 12) / 12 * Math.PI * 2, minA = (h % 1) * Math.PI * 2

  const tagY = (a: { y: number }) => a.y - 120
  return (
    <g>
      <rect width={1080} height={1920} fill="#18142A" />
      {/* ================= rooms (top → bottom: poor, middle, the owner) */}
      <Room c={CAM} id="p" y={Y_POOR} h={RH} {...C.poor} />
      <Room c={CAM} id="m" y={Y_MID} h={RH} {...C.mid} />
      <Room c={CAM} id="o" y={Y_OWN} h={RH} {...own} />
      {/* # night: the rooms are dim except the owner's lamp; morning: everything warms up */}
      {!morning && <>
        {[Y_POOR, Y_MID].map((y, i) => { const a = scr([-XW, y - RH + 0.2, 1.2]), b = scr([XW, y, 1.2]); return <rect key={i} x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} fill="#0A0818" opacity={0.32} /> })}
      </>}
      {[Y_POOR, Y_MID, Y_OWN].map((y, i) => <Lamp key={i} c={CAM} x={0.25} y={y - RH + 0.2} on={morning || (i === 2) ? 1 : 0} />)}
      {(() => { const a = wallRect(-2.12, Y_POOR - 1.9, -2.1, Y_POOR - 1.9); return <Plate x={a.x} y={a.y} text="POOR MINDSET" col={C.poor.title} /> })()}
      {(() => { const a = wallRect(-2.12, Y_MID - 1.9, -2.1, Y_MID - 1.9); return <Plate x={a.x} y={a.y} text="MIDDLE CLASS" col={C.mid.title} /> })()}
      {(() => { const a = wallRect(-2.12, Y_OWN - 1.9, -2.1, Y_OWN - 1.9); return <Plate x={a.x} y={a.y} text="THE OWNER" col={own.title} /> })()}

      {/* ================= bank panels on the back walls */}
      {(() => { const r = wallRect(0.2, Y_POOR - 1.6, 0.9, Y_POOR - 1.05); return <BankPanel {...r} v={poorBank(f)} col="#FF5A6E" /> })()}
      {(() => { const r = wallRect(0.2, Y_MID - 1.6, 0.9, Y_MID - 1.05); return <BankPanel {...r} v={midBank(f)} col="#FFD86A" /> })()}
      {!L && (() => { const r = wallRect(0.15, Y_OWN - 1.75, 1.05, Y_OWN - 1.2); return <BankPanel {...r} v={ownBank(f)} col="#7CFF9E" /> })()}

      {/* ================= POOR: phone glowing on the pillow, bills all night */}
      {!morning || wakeU < 1
        ? <Bed c={CAM} x={-0.75} y={Y_POOR} z={0.62} w={1.55} sheet="#E85A8A" frame="#3A2440" who="buyer" pose={SLEEP} f={f} scale={poorBed.scale} seed={2} glow={['#7AC8FF', '#FF7AD0', '#FFE07A'][Math.floor(f / 20) % 3]} />
        : <Bed c={CAM} x={-0.75} y={Y_POOR} z={0.62} w={1.55} sheet="#E85A8A" frame="#3A2440" f={f} scale={poorBed.scale} />}
      {!morning && <Zzz x={poorBed.x - 100} y={poorBed.y - 170} f={f} seed={1} />}
      {morning && wakeU >= 1 && <Cast who="buyer" pose={act(f, wakeKeys('poor'))} at={awakeAt(Y_POOR)} f={f} seed={2} />}

      {/* ================= MIDDLE: asleep, savings barely move */}
      {!morning || wakeU < 1
        ? <Bed c={CAM} x={-0.75} y={Y_MID} z={0.62} w={1.55} sheet="#E8B84A" frame="#4A3420" who="hero" pose={SLEEP} f={f} scale={midBed.scale} seed={3} />
        : <Bed c={CAM} x={-0.75} y={Y_MID} z={0.62} w={1.55} sheet="#E8B84A" frame="#4A3420" f={f} scale={midBed.scale} />}
      {!morning && <Zzz x={midBed.x - 100} y={midBed.y - 170} f={f} seed={4} />}
      {morning && wakeU >= 1 && <Cast who="hero" pose={act(f, wakeKeys('mid'))} at={awakeAt(Y_MID)} f={f} seed={1} />}

      {/* ================= THE OWNER */}
      {!L ? <g>
        {/* # night 1: up at the desk, coffee cups piling up */}
        {(() => { const a = scr([-1.15, -1.45, 1.05]), b = scr([0.35, 0, 1.05]); return <g>
          <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={b[1] - a[1]} rx={10} fill="#3A4A78" stroke={INK} strokeWidth={LW} />
          {[[0.08, '#FFE58A'], [0.2, '#FF9AD6'], [0.82, '#A8E8C0'], [0.93, '#FFE58A']].map(([u, c], k) => <g key={k} transform={`translate(${a[0] + (b[0] - a[0]) * (u as number)} ${a[1] + 40 + (k % 2) * 28}) rotate(${(k % 2 ? 6 : -5)})`}>
            <rect x={-24} y={-20} width={48} height={40} fill={c as string} stroke={INK} strokeWidth={3} />
            {[0, 1].map((j) => <line key={j} x1={-14} y1={-6 + j * 10} x2={12} y2={-6 + j * 10} stroke="#6A6A7A" strokeWidth={3} />)}
          </g>)}
        </g> })()}
        <Cast who="owner" pose={ownPose} at={ownSit} f={f} seed={4} />
        <Box c={CAM} b={[-1.05, -0.7, 0.2, 0.35, 0, 0.58]} t={{ top: '#A8683E', front: '#8A5232', side: '#6A3A22' }} />
        {(() => { const q = scr([-0.4, -0.7, 0.36]), W = 150, Hh = 74; return <g>
          <ellipse cx={q[0]} cy={q[1] - Hh - 10} rx={W * 0.5} ry={22} fill="#9AD8FF" opacity={0.3 + 0.06 * Math.sin(f * 0.7)} />
          <path d={`M${q[0] - W / 2 - 14} ${q[1]} L${q[0] + W / 2 + 14} ${q[1]} L${q[0] + W / 2 + 4} ${q[1] - 12} L${q[0] - W / 2 - 4} ${q[1] - 12} Z`} fill="#5E6878" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <rect x={q[0] - W / 2} y={q[1] - 12 - Hh} width={W} height={Hh} rx={10} fill="#C2CAD6" stroke={INK} strokeWidth={LW} />
          <circle cx={q[0]} cy={q[1] - 12 - Hh / 2} r={12} fill="#8C96A6" stroke={INK} strokeWidth={3} />
        </g> })()}
        {(() => { const q = scr([-0.95, -0.7, 0.3]); return <g>{Array.from({ length: cups }, (_, k) => <Cup key={k} x={q[0] + (k % 4) * 30} y={q[1] - Math.floor(k / 4) * 32} />)}</g> })()}
        {(() => { const q = scr([0.2, -0.7, 0.4]); return <g><line x1={q[0]} y1={q[1]} x2={q[0] - 20} y2={q[1] - 70} stroke={INK} strokeWidth={6} /><path d={`M${q[0] - 50} ${q[1] - 60} L${q[0] - 30} ${q[1] - 92} L${q[0] + 6} ${q[1] - 80} L${q[0] - 6} ${q[1] - 50} Z`} fill="#FFD27A" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /><ellipse cx={q[0] - 20} cy={q[1] - 30} rx={60} ry={30} fill="#FFE7A8" opacity={0.25} /></g> })()}
      </g> : <g>
        {/* # 5 years later: the owner sleeps; the business keeps paying */}
        <Bed c={CAM} x={-0.75} y={Y_OWN} z={0.62} w={1.55} sheet="#2E9A5A" frame="#C8A040" who="owner" pose={SLEEP} f={f} scale={ownBed.scale} seed={4} />
        <Zzz x={ownBed.x - 100} y={ownBed.y - 170} f={f} seed={7} />
        {Array.from({ length: 14 }, (_, k) => { const q = scr([-2 + rnd(k * 3.1) * 3.4, -0.3 - rnd(k * 7.7) * 1.7, 1.1]); return <circle key={k} cx={q[0]} cy={q[1]} r={3 + 2 * Math.abs(Math.sin(f * 0.2 + k))} fill="#FFE58A" opacity={0.7} /> })}
      </g>}

      {/* ================= slabs + building sides */}
      <Slab c={CAM} y={Y_MID} trim="#E2B85A" /><Slab c={CAM} y={Y_POOR} trim="#FF9AD6" /><Slab c={CAM} y={Y_ROOF + 0.2} />
      {(() => { const a = scr([-XW, Y_ROOF, ZF]), b = scr([XW, Y_OWN + 0.03, ZF]); return <g>
        <rect x={0} y={a[1] - 10} width={a[0]} height={b[1] - a[1] + 10} fill="#2A2440" stroke={INK} strokeWidth={LW} />
        <rect x={b[0]} y={a[1] - 10} width={1080 - b[0]} height={b[1] - a[1] + 10} fill="#2A2440" stroke={INK} strokeWidth={LW} />
      </g> })()}
      {(() => { const b = scr([0, Y_OWN + 0.03, ZF]); return <rect x={0} y={b[1]} width={1080} height={1920 - b[1]} fill="#141020" /> })()}

      {/* ================= the cash tower + money bag (in front: breaks up through the floors) */}
      {L && (() => {
        const n = Math.round(H / 0.05), bag = scr([TX, Y_OWN, TZ])
        return <g>
          {Array.from({ length: n }, (_, i) => { const q = scr([TX, Y_OWN - 0.45 - i * 0.05, TZ]); return <g key={i}>
            <rect x={q[0] - 52} y={q[1] - 9} width={104} height={14} rx={3} fill={i % 2 ? '#9FDB95' : '#7CC878'} stroke={INK} strokeWidth={2.5} />
          </g> })}
          <path d={`M${bag[0] - 70} ${bag[1]} Q${bag[0] - 86} ${bag[1] - 80} ${bag[0] - 30} ${bag[1] - 110} L${bag[0] + 30} ${bag[1] - 110} Q${bag[0] + 86} ${bag[1] - 80} ${bag[0] + 70} ${bag[1]} Z`} fill="#C8925A" stroke={INK} strokeWidth={LW} />
          <text x={bag[0]} y={bag[1] - 30} textAnchor="middle" fill="#5A3A1A" style={{ font: '900 50px "Inter"' }}>$</text>
          {H > 0.1 && (() => { const q = scr([TX, Y_OWN - 0.45 - H, TZ]); return <g>
            {Array.from({ length: 4 }, (_, k) => { const u = ((f + k * 9) % 36) / 36; return <Bill key={k} x={q[0] + (k - 1.5) * 26 + Math.sin(u * 6 + k) * 14} y={q[1] - 20 - u * 90} s={0.55} r={u * 300 + k * 50} /> })}
            <g transform={`translate(${Math.min(q[0], 900)} ${q[1] - 120})`}>
              <text textAnchor="middle" fill="#7CFF9E" stroke={INK} strokeWidth={7} paintOrder="stroke" style={{ font: '900 44px "Inter"' }}>${ownBank(f).toLocaleString('en-US')}</text>
            </g>
          </g> })()}
        </g>
      })()}

      {/* ================= money tags */}
      {Array.from({ length: BILL_N }, (_, i) => { const [n, v] = BILLS[i % BILLS.length]; return <MoneyTag key={'b' + i} f={f} a={billAt(i)} x={poorBed.x + 40} y={tagY(poorBed) - 150} text={`${n} −$${v}`} fs={30} life={28} /> })}
      <MoneyTag f={f} a={T.order} x={ownStand.x + 170} y={ownStand.y - 420} text="ORDER #1 +$29" good fs={34} life={40} />
      {L && Array.from({ length: pays(f) }, (_, i) => { const [n, v] = PAYS[i % PAYS.length]; const a = T.laterE + 8 + i * PAY_EVERY; return <MoneyTag key={'p' + i} f={f} a={a} x={ownBed.x + 60 + (i % 3) * 140} y={ownBed.y - 250 - (i % 2) * 56} text={`${n} +$${v}`} good fs={28} life={26} /> })}
      {/* # wake-up bubbles */}
      <Bubble f={f} a={T.wake + 6} b={T.card} x={awakeAt(Y_POOR).x + 120} y={awakeAt(Y_POOR).y - 380} text="HOW?!" />
      <Bubble f={f} a={T.wake + 12} b={T.card} x={awakeAt(Y_MID).x + 120} y={awakeAt(Y_MID).y - 380} text="WHAT?!" jig={2} />

      {/* ================= header: moon, the clock, the line */}
      <rect x={0} y={0} width={1080} height={250} fill={sky} />
      <rect x={0} y={246} width={1080} height={6} fill="#F6C445" />
      {!morning ? <g><circle cx={110} cy={120} r={46} fill="#FFF4C8" stroke={INK} strokeWidth={4} /><circle cx={130} cy={106} r={42} fill={sky} /></g>
        : <g><circle cx={110} cy={130} r={46} fill="#FFE07A" stroke={INK} strokeWidth={4} />{Array.from({ length: 8 }, (_, k) => { const a = k / 8 * Math.PI * 2; return <line key={k} x1={110 + Math.cos(a) * 58} y1={130 + Math.sin(a) * 58} x2={110 + Math.cos(a) * 74} y2={130 + Math.sin(a) * 74} stroke="#FFE07A" strokeWidth={6} strokeLinecap="round" /> })}</g>}
      {Array.from({ length: 12 }, (_, k) => !morning && <circle key={k} cx={200 + rnd(k * 4.1) * 640} cy={30 + rnd(k * 2.3) * 190} r={2 + rnd(k) * 2} fill="#FFFFFF" opacity={0.4 + 0.4 * Math.abs(Math.sin(f * 0.1 + k))} />)}
      <g transform="translate(960 108)">
        <circle r={62} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 12 }, (_, k) => { const a = k / 12 * Math.PI * 2; return <line key={k} x1={Math.sin(a) * 50} y1={-Math.cos(a) * 50} x2={Math.sin(a) * 56} y2={-Math.cos(a) * 56} stroke={INK} strokeWidth={3} /> })}
        <line x1={0} y1={0} x2={Math.sin(clockA) * 30} y2={-Math.cos(clockA) * 30} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.sin(minA) * 46} y2={-Math.cos(minA) * 46} stroke="#E8473C" strokeWidth={4} strokeLinecap="round" />
        <circle r={6} fill={INK} />
        <text y={100} textAnchor="middle" fill="#FFFFFF" style={{ font: '800 26px "Inter"' }}>{clockText(h)}</text>
      </g>
      {(() => {
        const [l1, l2, c2] = f < T.later ? ["Everyone's asleep…", f >= T.except ? '…except the owner.' : '', '#F6C445']
          : f < T.laterE ? ['5 YEARS LATER…', '', '#F6C445']
          : f < T.dawn ? ['Now the owner sleeps.', f >= T.laterE + 20 ? "The business doesn't." : '', '#7CFF9E']
          : ['Same night. Same 7 AM.', f >= T.dawn + 14 ? 'Different life.' : '', '#7CFF9E']
        return <g>
          <text x={540} y={l2 ? 112 : 140} textAnchor="middle" fill="#FFFFFF" stroke={INK} strokeWidth={8} paintOrder="stroke" style={{ font: `900 ${f >= T.later && f < T.laterE ? 72 : 56}px "Inter"` }}>{l1}</text>
          {l2 && <text x={540} y={186} textAnchor="middle" fill={c2} stroke={INK} strokeWidth={8} paintOrder="stroke" style={{ font: '900 52px "Inter"' }}>{l2}</text>}
        </g>
      })()}
      {flash > 0 && <rect width={1080} height={1920} fill="#FFFFFF" opacity={flash * 0.7} />}

      {/* ================= end card */}
      {cardK > 0.01 && <g opacity={cardK}>
        <rect width={1080} height={1920} fill="#100C1C" opacity={0.82} />
        <text x={540} y={900} textAnchor="middle" fill="#FFFFFF" style={{ font: '900 64px "Inter"' }}>Worked while they slept.</text>
        <text x={540} y={1000} textAnchor="middle" fill="#F6C445" opacity={span(f, T.card + 16, T.card + 26)} style={{ font: '900 64px "Inter"' }}>Now the money works.</text>
      </g>}
      <rect width={1080} height={1920} fill="url(#no-vig)" />
    </g>
  )
}
void lerp; void easeInOut

export const NightOwnerLoop: React.FC = () => {
  const f = useCurrentFrame()
  const k = span(f, T.fade, NO_FRAMES - 1)
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs><radialGradient id="no-vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#0C0818" stopOpacity={0.5} /></radialGradient></defs>
      <NightOwnerScene f={f} />
      {k > 0 && <g opacity={easeInOut(k)}><NightOwnerScene f={0} /></g>}
    </svg>
  )
}
