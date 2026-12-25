// ============================================================
// HERO EXPLAINS: "Never Broke Before Payday" (2026-12-06, job 20261206-1750_never-broke-before-payday).
// First video of the Hero Explains format (owner refs: research/references/mascot_explainer). The script talks straight
// to the viewer, and our usual hero acts every line out as "you" in full, rich sets.
// Running visual idea: three money containers. BLUE lockbox = second checking (bills) · GREEN jar = high-yield
// savings · YELLOW wallet = spending money.
// ============================================================
import React from 'react'
import { span, easeInOut, easeOut, lerp, clamp01 } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, cut, Shot, Grade, handOf, HERO_S, type At } from '../story/kit'
import { Apartment, FloorLamp, Calendar, Coin, Bill, Wallet, BillsBox, SavingsJar, Moth, CoffeeTable, Glow, BB, IN, RED, INK, GREEN, BLUEBOX, JARD, WALLETY } from './props'
import { FL, TitleCard, BankHall, BankFront, BankCard, HomeDesk, DeskTop, BillCard, Calculator, Phone, ShopStreet, ShopBag, SunRoom, CoinFlow, VetClinic, Dog, VetBill, NoCard, Kitchen, KitchenTable, WeekEnvelope, Cafe, Coffee, Study, NumBadge, Arrow, Plant } from './sets'

const P = (x: number, y: number, s = HERO_S): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })
const pop = (f: number, at: number, d = 10) => easeOut(clamp01((f - at) / d))
// # a springy pop (overshoots a little, then settles) for objects landing on the counter
const spring = (f: number, at: number, d = 14) => { const t = clamp01((f - at) / d); return t <= 0 ? 0 : 1 + Math.sin(t * Math.PI) * 0.18 * (1 - t) }

// ============================================================ HOOK: broke before payday → do these exact steps (s1)
const PdHook: React.FC<PieceProps> = ({ f, c }) => {
  const s1 = c('s1'), broke = c('s1:broke'), payday = c('s1:payday'), doW = c('s1:do'), exact = c('s1:exact'), steps = c('s1:steps')
  const hero = P(330, 1560, 1.55)
  // # frame 0 (already moving): you hold your wallet wide open toward us, it's empty; a last coin drops out and rolls away;
  // # "broke": shocked, a moth flutters out · "payday": worried, the calendar's payday ring pulses 5 days away ·
  // # "do these exact steps": wallet away, confident, the three containers land on the coffee table
  const pose = act(f, [[s1, 'hold', 'worried'], [broke, 'hold', 'shocked'], [payday, 'hold', 'worried'], [doW, 'confident', 'smug']])
  const hand = handOf(pose, hero)
  const holding = f < doW
  const shake = holding ? Math.sin((f - s1) / 2.2) * 6 * (f < broke + 12 ? 1 : 0.3) : 0
  const wx = hand.x + 40, wy = hand.y - 30
  // # the last coin: drops from the wallet at frame 0, bounces on the floor, rolls under the table
  const fall = clamp01((f - s1) / 14), bounceT = clamp01((f - s1 - 14) / 12), roll = easeOut(clamp01((f - s1 - 14) / 46))
  const coinY = f - s1 < 14 ? lerp(wy + 70, 1540, fall * fall) : 1540 - Math.sin(bounceT * Math.PI) * 70
  const coinX = wx + roll * 380
  // # the whole room is lifted 110 px so your feet stand above the caption band (y 1450+), not under the words (owner 2026-12-06)
  return <Shot cam={still()}>
    <g transform="translate(0 -110)">
    <Apartment id="ph" t={f} />
    <Calendar x={770} y={270} s={1.05} crossed={25} circle={30} pulse={pop(f, payday, 8) * (0.5 + 0.5 * Math.sin((f - payday) / 4))} glowDays={pop(f, payday + 4, 10)} />
    {/* red PAYDAY tag pops beside the ringed 30 on the word "payday" */}
    <g opacity={pop(f, payday, 8)} transform={`translate(700 ${lerp(760, 728, pop(f, payday, 10))})`}>
      <path d="M-20 -50 L-36 -86" stroke={RED} strokeWidth={8} strokeLinecap="round" />
      <rect x={-110} y={-48} width={220} height={78} rx={20} fill={RED} stroke={INK} strokeWidth={6} />
      <text y={14} textAnchor="middle" fill="#FFFFFF" style={BB(58)}>PAYDAY</text>
    </g>
    <FloorLamp id="ph-l" x={110} y={1470} />
    <CoffeeTable x={745} y={1480} w={440} />
    {/* the three containers land on the table on "do these exact steps": bills box, savings jar, spending wallet */}
    <BillsBox id="ph-bb" x={615} y={1274} s={0.66 * spring(f, exact - 2)} o={pop(f, exact - 2, 6)} />
    <SavingsJar id="ph-sj" x={765} y={1274} s={0.66 * spring(f, exact + 4)} o={pop(f, exact + 4, 6)} grow={pop(f, steps, 14)} coins={0.4} />
    <Wallet x={895} y={1238} s={0.62 * spring(f, steps)} o={pop(f, steps, 6)} cash={0.7} />
    <Glow id="ph-steps" x={760} y={1180} r={300} c="#FFF2C0" o={0.4 * pop(f, steps, 10)} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {holding && <Wallet x={wx + shake} y={wy} s={0.95} open={1} tilt={-8 + shake * 0.6} />}
    <Moth x={wx} y={wy - 20} t={span(f, broke - 2, broke + 30)} s={1.8} />
    <Coin x={coinX} y={coinY} s={1.3} spin={(f - s1) / 16} o={1 - clamp01((f - s1 - 64) / 10)} />
    </g>
    <Grade id="ph-g" tint="#FFB86B" tintO={0.06} vig={0.32} />
  </Shot>
}

export const STORYPAYDAY = [
  makePiece('pd-hook', "Hero Explains (payday): evening apartment, you tip your empty wallet upside down, a last coin rolls away and a moth flies out; the wall calendar's payday ring pulses five days away; on 'exact steps' a blue bills lockbox, a green savings jar and a yellow wallet land on the counter",
    { canvas: 'tall', mood: 'light', Component: PdHook,
      beats: [...beat('s1', ['', 'broke', 'payday', 'do', 'exact', 'steps'])],
      scenes: [S('s1', 'broke before payday', ['apartment', 'night window', 'calendar', 'counter', 'fridge', 'lamp', 'wallet', 'coin', 'moth', 'three containers'])],
      sfx: [] }),
]
