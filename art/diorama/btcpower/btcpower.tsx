// ============================================================
// SHORT — "Why Bitcoin Uses as Much Power as a Whole Country" (2026-11-18)
// Own world: a dark industrial mining warehouse — charcoal steel, endless
// racks of mining machines glowing Bitcoin-orange, spinning fans, heat
// shimmer, a red power meter.
// Visual hook (r100/r110): frame 0 = your phone (a tiny spark, ≈0 power)
// in the foreground against a roaring wall of mining racks; on "a whole
// country" a sea of city lights spreads across the screen; on "giant
// guessing game" a huge number wheel starts spinning.
// Story (r118): no bank → someone must record payments → miners race to
// guess a number about every 10 min → winner gets 3.125 BTC → the twist:
// the game gets harder by itself → 138 TWh ≈ Norway's power plants.
// Sourced: Cambridge CCAF 2025 (138 TWh, 0.5%, 52.4% sustainable, US
// 75.4%), EIA (Norway 143 TWh, 2022), The Block / AFP (3.125 BTC, ~10 min),
// Bitcoin whitepaper (proof-of-work, difficulty).
// House rules: no zoom, nothing covering anything, characters ≥ 0.75,
// short labels, safe area x 60–940, y 220–1270.
// ============================================================
import React from 'react'
import { arc, easeInOut, easeOut, lerp, on, P, pop, span, Vignette } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Prop, TallStage, W, H } from '../shorts/tall'
import { Coin, CoinStream, Flash, Headline, Person, Sky, win, type Beat } from '../shorts/hooks1117'
import { Label } from '../charts'

const CX = 500
const CHAR0 = '#1B1D23', CHAR1 = '#0B0C10', STEEL = '#3A3F4B', ORANGE = '#F7931A', ORANGE2 = '#C46F0A', HOT = '#FF4D3D', CREAM = '#FFF1DC', GREEN = '#4ED17A', BLUE = '#5DA9E9'

// ------------------------------------------------------------ the world
// # rows of mining racks receding; each machine has glowing LEDs and a spinning fan (lit 0→1)
const Racks: React.FC<{ f: number; lit?: number; y0?: number }> = ({ f, lit = 1, y0 = 360 }) => (
  <g>
    {Array.from({ length: 4 }, (_, r) => {
      const s = 0.55 + r * 0.15, y = y0 + r * 150
      return <g key={r}>{Array.from({ length: 6 }, (_, k) => {
        const x = 70 + k * 160 * s + (1 - s) * 420
        return <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x={0} y={0} width={140} height={120} rx={8} fill={STEEL} stroke="#4C5262" strokeWidth={3} />
          <circle cx={45} cy={60} r={34} fill="#22252D" />
          <g transform={`translate(45 60) rotate(${(f * (14 + r * 3) * lit) % 360})`}>{[0, 1, 2, 3].map((b) => <path key={b} d="M0 0 L8 -30 L-8 -30 Z" fill="#5A6070" transform={`rotate(${b * 90})`} />)}</g>
          {[0, 1, 2].map((d) => <circle key={d} cx={105} cy={30 + d * 30} r={7} fill={ORANGE} opacity={0.2 + 0.8 * lit * (0.5 + 0.5 * Math.sin(f / 3 + k + d + r))} />)}
        </g>
      })}</g>
    })}
  </g>
)
const Warehouse: React.FC<{ f: number; id: string; lit?: number }> = ({ f, id, lit = 1 }) => (
  <g>
    <Sky id={id} top={CHAR0} bottom={CHAR1} />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${k * 150} 220 L${k * 150 + 60} 300`} stroke="#2A2D36" strokeWidth={10} />)}
    <rect x={0} y={1000} width={W} height={320} fill="#121318" />
    <Racks f={f} lit={lit} />
    {/* # heat shimmer above the racks */}
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${120 + k * 160} 360 q20 -40 0 -80 q-20 -40 0 -80`} stroke={HOT} strokeWidth={4} fill="none" opacity={0.12 * lit} transform={`translate(${Math.sin(f / 10 + k) * 8} 0)`} />)}
  </g>
)
// # a number wheel / combination lock with n digits that spin until `solved`
const Wheel: React.FC<{ x: number; y: number; s?: number; digits: number; f: number; solved?: boolean; o?: number }> = ({ x, y, s = 1, digits, f, solved = false, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-digits * 40 - 30} y={-70} width={digits * 80 + 60} height={140} rx={24} fill="#22252D" stroke={ORANGE} strokeWidth={6} />
    {Array.from({ length: digits }, (_, k) => <g key={k} transform={`translate(${-digits * 40 + 40 + k * 80} 0)`}>
      <rect x={-32} y={-50} width={64} height={100} rx={10} fill={solved ? GREEN : CREAM} />
      <text y={26} textAnchor="middle" fill={CHAR1} style={{ font: '400 70px "Bebas Neue"' }}>{solved ? '✓' : (Math.floor(f * 3.7 + k * 7) % 10)}</text>
    </g>)}
  </g>
)
// # a ledger page (the record of payments)
const Ledger: React.FC<{ x: number; y: number; s?: number; lines?: number; lock?: number; o?: number }> = ({ x, y, s = 1, lines = 6, lock = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-190} width={300} height={380} rx={12} fill={CREAM} stroke="#C9B8A0" strokeWidth={4} />
    <rect x={-150} y={-190} width={300} height={50} rx={12} fill={ORANGE} /><text y={-154} textAnchor="middle" fill={CHAR1} style={{ font: '400 40px "Bebas Neue"', letterSpacing: 3 }}>PAYMENTS</text>
    {Array.from({ length: lines }, (_, k) => <g key={k}><rect x={-120} y={-110 + k * 46} width={150} height={14} rx={6} fill="#8A7A66" /><rect x={60} y={-110 + k * 46} width={60} height={14} rx={6} fill={ORANGE2} /></g>)}
    {lock > 0 && <g opacity={lock} transform="translate(110 150)"><rect x={-40} y={-30} width={80} height={64} rx={10} fill={GREEN} /><path d="M-24 -30 V-52 Q0 -80 24 -52 V-30" stroke={GREEN} strokeWidth={10} fill="none" /></g>}
  </g>
)
const BtcCoin: React.FC<{ x: number; y: number; s?: number; o?: number; spin?: number }> = ({ x, y, s = 1, o = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.35 + 0.65 * Math.abs(Math.cos(spin)))} ${s})`} opacity={o}>
    <circle r={60} fill={ORANGE2} /><circle r={52} fill={ORANGE} /><text y={24} textAnchor="middle" fill="#FFFFFF" style={{ font: '700 66px Inter' }}>₿</text>
  </g>
)
// # a power meter (0 → 1), needle into the red
const Meter: React.FC<{ x: number; y: number; s?: number; v: number; label: string; o?: number }> = ({ x, y, s = 1, v, label, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-120 0 A120 120 0 0 1 120 0" fill="none" stroke="#2E323C" strokeWidth={26} />
    <path d="M-120 0 A120 120 0 0 1 120 0" fill="none" stroke={v > 0.7 ? HOT : ORANGE} strokeWidth={26} strokeDasharray={`${377 * v} 377`} />
    <path d={`M0 0 L${-100 * Math.cos(Math.PI * v)} ${-100 * Math.sin(Math.PI * v)}`} stroke={CREAM} strokeWidth={9} strokeLinecap="round" /><circle r={14} fill={CREAM} />
    <text y={56} textAnchor="middle" fill={CREAM} style={{ font: '400 44px "Bebas Neue"', letterSpacing: 2 }}>{label}</text>
  </g>
)

// ============================================================ 1) HOOK (s1–s4)
const BtHook: React.FC<PieceProps> = ({ f, c }) => {
  const phone = c('s1:phone'), almost = c('s1:almost'), power = c('s1:power')
  const s2 = c('s2'), bitcoin = c('s2:bitcoin'), electricity = c('s2:electricity'), country = c('s2:country')
  const bank = c('s3:bank'), guessing = c('s3:guessing'), game = c('s3:game')
  const works = c('s4:works')
  const city = on(f, country - 4, 20)
  return (
    <g>
      <TallStage id="bth" f={f} />
      <Warehouse f={f} id="bth" lit={lerp(0.5, 1, on(f, bitcoin, 10))} />
      {/* # s2: a whole country of city lights spreads over the floor */}
      <g opacity={city * (1 - on(f, bank - 2, 8))}>{Array.from({ length: 70 }, (_, k) => { const t = on(f, country - 4 + (k % 14) * 1.2, 6); return <rect key={k} x={70 + (k % 14) * 62} y={1030 + Math.floor(k / 14) * 44} width={44} height={24} rx={4} fill={ORANGE} opacity={0.25 + 0.75 * t} /> })}</g>
      <Meter x={800} y={560} s={pop(f, electricity - 4)} v={lerp(0.15, 0.95, on(f, electricity, 20))} label="POWER USED" o={on(f, electricity - 4, 6) * (1 - on(f, bank - 2, 8))} />
      {/* # s3: the bank crossed out, then the giant spinning number wheel */}
      <g opacity={on(f, bank - 2, 6) * (1 - on(f, guessing - 2, 6))} transform={`translate(${CX} 700) scale(${pop(f, bank - 2)})`}>
        <path d="M-180 0 L0 -110 L180 0 Z" fill="#9AA6B8" /><rect x={-160} y={0} width={320} height={190} fill="#C9D3DE" />{[-110, -40, 40, 110].map((d) => <rect key={d} x={d - 18} y={10} width={36} height={170} fill="#9AA6B8" />)}
        <text y={-26} textAnchor="middle" fill={CHAR1} style={{ font: '400 48px "Bebas Neue"' }}>BANK</text>
        <path d="M-220 -140 L220 220 M220 -140 L-220 220" stroke={HOT} strokeWidth={18} strokeLinecap="round" opacity={on(f, bank, 4)} />
      </g>
      <Wheel x={CX} y={720} s={1.1 * pop(f, guessing - 2)} digits={5} f={f} o={on(f, guessing - 2, 6)} />
      <g opacity={on(f, works, 6)} transform={`translate(830 900) rotate(-20) scale(${pop(f, works)})`}><Prop id="magnifier" x={0} y={0} size={180} f={f} /></g>
      {/* # YOUR phone in front: a tiny spark, almost no power */}
      <Person f={f} who="buyer" beats={[[0, 'phone', 'smiling'], [s2, 'think', 'thinking'], [country, 'shock', 'shocked'], [guessing, 'lookFar', 'thinking']]} x={190} y={1270} s={0.85} />
      <g transform="translate(400 1000) rotate(-8)" opacity={1 - on(f, s2, 8)}>
        <rect x={-70} y={-130} width={140} height={250} rx={22} fill="#111" stroke="#3A3A4A" strokeWidth={5} /><rect x={-58} y={-116} width={116} height={222} rx={12} fill="#EAF6FF" />
        <circle cx={0} cy={-10} r={10 + 4 * Math.sin(f / 3)} fill={ORANGE} opacity={on(f, phone, 6)} />
        <g opacity={on(f, almost, 6)}><text y={70} textAnchor="middle" fill={CHAR1} style={{ font: '400 36px "Bebas Neue"' }}>≈0 POWER</text></g>
      </g>
      <Flash f={f} at={country} col={ORANGE} k={0.18} />
      <Headline f={f} y={300} lines={[[phone, 'YOUR PHONE: ALMOST NO POWER', CREAM, 84], [bitcoin, 'BITCOIN?', ORANGE, 150], [country, 'A WHOLE COUNTRY', HOT, 130], [bank, 'NO BANK', CREAM, 140], [guessing, 'A GIANT GUESSING GAME', ORANGE, 100]]} />
      <Vignette id="bth" w={W} h={H} />
    </g>
  )
}

// ============================================================ 2) WHO WRITES IT DOWN (s5–s7)
const BtLedger: React.FC<PieceProps> = ({ f, c }) => {
  const card = c('s5:card'), checks = c('s5:checks'), writes = c('s5:writes')
  const s6 = c('s6'), noB = c('s6:no'), someone = c('s6:someone'), payment = c('s6:payment')
  const computers = c('s7:computers'), world = c('s7:world'), miners = c('s7:miners')
  const A = win(f, -6, s6), B = on(f, s6, 6)
  return (
    <g>
      <TallStage id="btl" f={f} />
      <Sky id="btl" top="#22242C" bottom="#0E0F14" />
      <g opacity={A}>
        {/* # a bank clerk writing your card payment into the bank's book */}
        <g transform="translate(700 1000)"><path d="M-220 0 L0 -130 L220 0 Z" fill="#9AA6B8" /><rect x={-200} y={0} width={400} height={240} fill="#C9D3DE" /><text y={-36} textAnchor="middle" fill={CHAR1} style={{ font: '400 54px "Bebas Neue"' }}>BANK</text></g>
        <g opacity={on(f, card, 6)} transform={`translate(${lerp(320, 600, easeInOut(span(f, card, checks)))} 640) rotate(-8)`}><rect x={-110} y={-70} width={220} height={140} rx={16} fill={BLUE} /><rect x={-110} y={-40} width={220} height={26} fill="#2A5AA6" /><rect x={-80} y={6} width={44} height={32} rx={6} fill={ORANGE} /></g>
        <g opacity={on(f, checks, 6)}><Prop id="tick" x={780} y={560} size={120} f={f} /></g>
        <Ledger x={720} y={1100} s={0.55 * pop(f, writes)} lines={Math.round(lerp(1, 6, on(f, writes, 16)))} o={on(f, writes, 6)} />
        <Person f={f} who="buyer" beats={[[0, 'offer', 'smiling'], [checks, 'idle', 'smiling']]} x={190} y={1270} s={0.82} />
      </g>
      <g opacity={B}>
        {/* # no bank: the book floats on its own, and computers all over a globe light up — the miners */}
        <g opacity={on(f, noB, 6) * (1 - on(f, someone - 2, 6))} transform={`translate(${CX} 720) scale(${pop(f, noB) * 0.7})`}><path d="M-180 0 L0 -110 L180 0 Z" fill="#5A6070" /><rect x={-160} y={0} width={320} height={190} fill="#5A6070" /><path d="M-220 -140 L220 220 M220 -140 L-220 220" stroke={HOT} strokeWidth={22} strokeLinecap="round" /></g>
        <g opacity={on(f, someone, 6) * (1 - on(f, computers - 2, 8))}><Ledger x={CX} y={760} s={0.8 * pop(f, someone)} lines={4} /><g opacity={on(f, payment, 6)}><text x={CX} y={1040} textAnchor="middle" fill={CREAM} style={{ font: '400 64px "Bebas Neue"' }}>WHO WRITES IT DOWN?</text></g></g>
        <g opacity={on(f, computers - 2, 6)} transform="translate(500 760)">
          <circle r={260} fill="#1E3A5F" stroke={BLUE} strokeWidth={6} />
          <path d="M-200 -80 Q-100 -150 -20 -90 Q40 -40 120 -110 Q190 -60 210 20 Q120 60 40 30 Q-40 100 -120 60 Q-210 40 -200 -80 Z" fill="#2E5A86" />
          {Array.from({ length: 22 }, (_, k) => { const a = (k * 137.5) * Math.PI / 180, r = 40 + (k * 41) % 200; return <g key={k} opacity={on(f, world - 6 + k * 0.6, 4)}><rect x={Math.cos(a) * r - 16} y={Math.sin(a) * r - 12} width={32} height={24} rx={4} fill={STEEL} /><circle cx={Math.cos(a) * r + 8} cy={Math.sin(a) * r - 4} r={4} fill={ORANGE} /></g> })}
        </g>
        <g opacity={on(f, miners, 6)} transform={`translate(${CX} 1110) scale(${pop(f, miners)})`}><rect x={-170} y={-56} width={340} height={104} rx={18} fill={ORANGE} /><text y={26} textAnchor="middle" fill={CHAR1} style={{ font: '400 80px "Bebas Neue"' }}>"MINERS"</text></g>
      </g>
      <Headline f={f} y={300} lines={[[card, 'A BANK WRITES IT DOWN', CREAM, 104], [s6, 'BITCOIN: NO BANK', ORANGE, 120], [computers, 'COMPUTERS EVERYWHERE', CREAM, 104]]} />
      <Vignette id="btl" w={W} h={H} />
    </g>
  )
}

// ============================================================ 3) THE RACE (s8–s12)
const BtRace: React.FC<PieceProps> = ({ f, c }) => {
  const n10 = c('s8:10'), race = c('s8:race'), page = c('s8:page')
  const win9 = c('s9:win'), special = c('s9:special'), number = c('s9:number'), shortcut = c('s9:shortcut'), guessing = c('s9:guessing')
  const machines = c('s10:machines'), again = c('s10:again'), fast = c('s10:fast'), night = c('s10:night')
  const first = c('s11:first'), right = c('s11:right'), adds = c('s11:adds'), wins = c('s11:wins')
  const winner = c('s12:winner'), btc = c('s12:bitcoin'), fees = c('s12:fees')
  const solved = f >= right
  return (
    <g>
      <TallStage id="btr" f={f} />
      <Warehouse f={f} id="btr" lit={on(f, machines - 4, 10) * 0.6 + 0.4} />
      {/* # the 10-minute clock */}
      <g opacity={on(f, n10 - 2, 6)} transform={`translate(830 470) scale(${pop(f, n10 - 2) * 0.85})`}>
        <circle r={100} fill={CREAM} stroke={ORANGE} strokeWidth={8} /><path d={`M0 0 L${80 * Math.sin(f / 8)} ${-80 * Math.cos(f / 8)}`} stroke={HOT} strokeWidth={8} strokeLinecap="round" />
        <text y={150} textAnchor="middle" fill={CREAM} style={{ font: '400 54px "Bebas Neue"' }}>~10 MIN</text>
      </g>
      {/* # the next page of payments waiting to be added */}
      <g opacity={on(f, page, 6) * (1 - on(f, adds, 6))}><Ledger x={330} y={540} s={0.5} lines={5} /></g>
      {/* # the special number: a spinning lock; the guesses counter racing */}
      <Wheel x={CX} y={760} s={pop(f, special - 2)} digits={4} f={solved ? 0 : f} solved={solved} o={on(f, special - 2, 6)} />
      <g opacity={on(f, shortcut, 6) * (1 - on(f, first, 6))}><text x={CX} y={900} textAnchor="middle" fill={HOT} style={{ font: '400 56px "Bebas Neue"' }}>NO SHORTCUT</text></g>
      <g opacity={on(f, again, 6) * (1 - on(f, first, 6))}><text x={CX + 60} y={1010} textAnchor="middle" fill={ORANGE} style={{ font: '400 60px "Bebas Neue"' }}>GUESS #{(Math.floor(f * 997) % 900000 + 100000).toLocaleString('en-US')}</text></g>
      {/* # the winner: the page slides into the chain, new bitcoin rains on the winning machine */}
      <g opacity={on(f, adds, 6)}><Ledger x={lerp(330, 500, easeInOut(span(f, adds, adds + 14)))} y={540} s={0.5} lines={6} lock={on(f, adds + 10, 6)} /></g>
      {f >= wins && Array.from({ length: 4 }, (_, k) => { const t = easeOut(span(f, wins + k * 4, wins + k * 4 + 14)); return <BtcCoin key={k} x={720 + (k % 2) * 90} y={lerp(560, 1060 - Math.floor(k / 2) * 70, t)} s={0.7} spin={t * 6} /> })}
      <g opacity={on(f, btc, 6)} transform={`translate(760 1180) scale(${pop(f, btc)})`}><rect x={-140} y={-46} width={280} height={92} rx={16} fill={ORANGE} /><text y={24} textAnchor="middle" fill={CHAR1} style={{ font: '400 66px "Bebas Neue"' }}>3.125 BTC</text></g>
      <g opacity={on(f, fees, 6)}><Label x={760} y={1260} text="+ FEES" size={50} font="Bebas Neue" color={CREAM} /></g>
      <Person f={f} who="investor" beats={[[n10, 'idle', 'thinking'], [guessing, 'countA', 'thinking', 'countB', 10], [right, 'celebrate', 'smiling'], [winner, 'fistPump', 'smiling']]} x={180} y={1270} s={0.8} />
      <Headline f={f} y={300} lines={[[race, 'THE RACE', ORANGE, 150], [number, 'GUESS THE NUMBER', CREAM, 120], [machines, 'GUESS AFTER GUESS', ORANGE, 116], [first, 'FIRST RIGHT WINS', GREEN, 120], [winner, 'NEW BITCOIN', ORANGE, 130]]} />
      <Vignette id="btr" w={W} h={H} />
    </g>
  )
}

// ============================================================ 4) THE TWIST — it gets harder by itself (s13–s16)
const BtHarder: React.FC<PieceProps> = ({ f, c }) => {
  const twist = c('s13:twist'), harder = c('s13:harder'), itself = c('s13:itself')
  const more = c('s14:more'), join = c('s14:join'), race14 = c('s14:race'), number14 = c('s14:number'), find = c('s14:find'), still = c('s14:still'), n10 = c('s14:10')
  const faster = c('s15:faster'), burn = c('s15:burn'), power = c('s15:power')
  const price = c('s16:price'), up = c('s16:up'), prize = c('s16:prize'), machines16 = c('s16:machines'), race = c('s16:race')
  const digits = 4 + Math.round(4 * on(f, find - 4, 16))
  const meter = lerp(0.35, 0.95, on(f, burn - 4, 20))
  return (
    <g>
      <TallStage id="btx" f={f} />
      <Warehouse f={f} id="btx" lit={1} />
      {/* # more machines roll in (extra racks light up on the floor) */}
      <g opacity={on(f, join - 4, 6)}>{Array.from({ length: 6 }, (_, k) => <g key={k} opacity={on(f, join - 4 + k * 2, 4)} transform={`translate(${90 + k * 150} 1060)`}><rect x={0} y={0} width={120} height={90} rx={8} fill={STEEL} /><circle cx={40} cy={45} r={26} fill="#22252D" /><circle cx={95} cy={30} r={6} fill={ORANGE} /></g>)}</g>
      {/* # on "race" the new racks flash; on "number" the lock pulses */}
      <rect x={60} y={1050} width={940} height={110} rx={12} fill={ORANGE} opacity={0.25 * (on(f, race14, 3) - on(f, race14 + 6, 8))} />
      <ellipse cx={CX} cy={760} rx={420} ry={120} fill={ORANGE} opacity={0.22 * (on(f, number14, 3) - on(f, number14 + 8, 10))} />
      {/* # the lock grows more digits — harder to find */}
      <Wheel x={CX} y={760} s={lerp(1, 0.62, on(f, find - 4, 16)) * pop(f, twist)} digits={digits} f={f} o={on(f, twist, 6)} />
      {/* # the clock still says ~10 min */}
      <g opacity={on(f, still, 6)} transform="translate(830 470) scale(0.8)"><circle r={100} fill={CREAM} stroke={ORANGE} strokeWidth={8} /><path d="M0 0 L0 -80" stroke={HOT} strokeWidth={8} strokeLinecap="round" /><text y={150} textAnchor="middle" fill={CREAM} style={{ font: '400 54px "Bebas Neue"' }}>STILL ~10 MIN</text></g>
      <Meter x={210} y={560} s={0.9} v={meter} label="POWER" o={on(f, faster - 4, 6)} />
      {/* # s16: price chart going up pulls in even more machines */}
      <g opacity={on(f, price, 6)} transform="translate(560 1000)">
        <path d="M-200 60 H200 M-200 60 V-140" stroke={CREAM} strokeWidth={4} />
        <path d={`M-200 40 L-100 20 L0 0 L${lerp(0, 180, on(f, up, 14))} ${-lerp(0, 150, on(f, up, 14))}`} stroke={GREEN} strokeWidth={9} fill="none" />
        <g opacity={on(f, prize, 6)}><BtcCoin x={220} y={-170} s={0.8 * pop(f, prize)} /></g>
      </g>
      <Headline f={f} y={300} lines={[[twist, 'THE TWIST', ORANGE, 150], [harder, 'IT GETS HARDER BY ITSELF', CREAM, 96], [join, 'MORE MACHINES', CREAM, 120], [find, 'HARDER NUMBER', ORANGE, 120], [faster, 'NOT FASTER', HOT, 140], [burn, 'MORE POWER BURNED', HOT, 116], [price, 'PRICE UP = MORE MACHINES', GREEN, 96]]} />
      <Vignette id="btx" w={W} h={H} />
    </g>
  )
}

// ============================================================ 5) HOW BIG (s17–s21)
const BtScale: React.FC<PieceProps> = ({ f, c }) => {
  const cambridge = c('s17:cambridge'), estimate = c('s17:estimate'), n138 = c('s17:138'), year = c('s17:year')
  const half = c('s18:half'), percent = c('s18:percent'), world = c('s18:world')
  const almost = c('s19:almost'), plant = c('s19:plant'), norway = c('s19:norway'), whole = c('s19:whole')
  const three = c('s20:three'), quarters = c('s20:quarters'), states = c('s20:states')
  const cleaner = c('s21:cleaner'), half21 = c('s21:half'), sustainable = c('s21:sustainable')
  const A = win(f, -6, three), B = on(f, three, 6)
  return (
    <g>
      <TallStage id="bts" f={f} />
      <Sky id="bts" top="#1B1D23" bottom="#0B0C10" />
      <g opacity={A}>
        {/* # on "estimate": the researchers' report board */}
        <g opacity={on(f, estimate, 6) * (1 - on(f, half - 2, 6))} transform={`translate(720 600) scale(${pop(f, estimate)})`}><Prop id="chart-board" x={0} y={0} size={200} f={f} /><text y={140} textAnchor="middle" fill={CREAM} style={{ font: '400 44px "Bebas Neue"' }}>CAMBRIDGE STUDY</text></g>
        {/* # BITCOIN 138 TWh bar vs NORWAY'S POWER PLANTS 143 TWh bar */}
        <g transform="translate(0 1180)">
          <rect x={200} y={-lerp(0, 600, on(f, n138 - 4, 18))} width={220} height={lerp(0, 600, on(f, n138 - 4, 18))} rx={14} fill={ORANGE} />
          <rect x={600} y={-lerp(0, 621, on(f, norway - 4, 18))} width={220} height={lerp(0, 621, on(f, norway - 4, 18))} rx={14} fill={BLUE} />
          <g opacity={on(f, n138, 6)}><text x={310} y={-lerp(0, 600, on(f, n138 - 4, 18)) - 20} textAnchor="middle" fill={ORANGE} style={{ font: '400 64px "Bebas Neue"' }}>138 TWh</text></g>
          <g opacity={on(f, norway, 6)}><text x={710} y={-lerp(0, 621, on(f, norway - 4, 18)) - 20} textAnchor="middle" fill={BLUE} style={{ font: '400 64px "Bebas Neue"' }}>143 TWh</text></g>
          <text x={310} y={60} textAnchor="middle" fill={CREAM} style={{ font: '400 48px "Bebas Neue"' }}>BITCOIN</text>
          <g opacity={on(f, norway, 6)}><text x={710} y={60} textAnchor="middle" fill={CREAM} style={{ font: '400 44px "Bebas Neue"' }}>NORWAY'S POWER PLANTS</text></g>
        </g>
        {/* # the world pie: a 0.5% sliver */}
        <g opacity={on(f, half - 2, 6) * (1 - on(f, almost, 8))} transform={`translate(710 760) scale(${pop(f, half - 2)})`}>
          <circle r={130} fill="#2E5A86" stroke={BLUE} strokeWidth={6} />
          {/* # TRUE-size 0.5% slice (1.8°), with a bright edge so it can be seen — never exaggerate a number */}
          <path d={`M0 0 L0 -130 A130 130 0 0 1 ${130 * Math.sin(0.005 * Math.PI * 2)} ${-130 * Math.cos(0.005 * Math.PI * 2)} Z`} fill={ORANGE} stroke={ORANGE} strokeWidth={5} />
          <circle cx={130 * Math.sin(0.0025 * Math.PI * 2)} cy={-130 * Math.cos(0.0025 * Math.PI * 2)} r={16} fill="none" stroke={ORANGE} strokeWidth={5} />
          <text y={190} textAnchor="middle" fill={CREAM} style={{ font: '400 54px "Bebas Neue"' }}>0.5% OF THE WORLD</text>
        </g>
        <g opacity={on(f, plant, 6)}><Prop id="factory" x={880} y={420} size={130} f={f} /></g>
      </g>
      <g opacity={B}>
        {/* # three quarters of reported mining in the US; just over half from sustainable energy */}
        <g transform={`translate(330 720) scale(${pop(f, three)})`}>
          {Array.from({ length: 4 }, (_, k) => <rect key={k} x={-200 + k * 100} y={-80} width={90} height={160} rx={10} fill={k < 3 ? ORANGE : '#4C5262'} opacity={on(f, quarters - 6 + k * 3, 4)} />)}
          <text y={140} textAnchor="middle" fill={CREAM} style={{ font: '400 56px "Bebas Neue"' }}>{f >= states ? '3/4 IN THE US' : '3/4'}</text>
        </g>
        <g opacity={on(f, cleaner, 6)} transform={`translate(740 1000) scale(${pop(f, cleaner)})`}>
          <circle r={120} fill="#2A3B2E" /><path d={`M0 0 L0 -120 A120 120 0 1 1 ${120 * Math.sin(0.524 * Math.PI * 2)} ${-120 * Math.cos(0.524 * Math.PI * 2)} Z`} fill={GREEN} opacity={on(f, half21, 10)} />
          <path d="M-20 -40 Q30 -60 30 -10 Q0 10 -20 -40 Z" fill="#FFFFFF" opacity={0.8} />
          <text y={180} textAnchor="middle" fill={GREEN} style={{ font: '400 50px "Bebas Neue"' }}>JUST OVER HALF CLEAN</text>
        </g>
      </g>
      <Headline f={f} y={300} lines={[[cambridge, 'ADD IT ALL UP', CREAM, 130], [n138, '138 TWh A YEAR', ORANGE, 130], [almost, 'ALMOST ALL OF NORWAY', BLUE, 116], [three, 'MOSTLY IN THE US', CREAM, 116], [cleaner, 'GETTING CLEANER', GREEN, 120]]} />
      <Vignette id="bts" w={W} h={H} />
    </g>
  )
}

// ============================================================ 6) PAYOFF + CTA (s22, s23, cta)
const BtEnd: React.FC<PieceProps> = ({ f, c }) => {
  const stops = c('s22:stops'), want = c('s22:want'), power22 = c('s22:power'), burns = c('s22:burns')
  const s23 = c('s23'), power23 = c('s23:power'), send = c('s23:send'), race = c('s23:race'), record = c('s23:record'), safe = c('s23:safe')
  const cta = c('cta'), next = c('cta:next'), uber = c('cta:uber'), expensive = c('cta:expensive'), rains = c('cta:rains'), follow = c('cta:follow')
  const A = win(f, -6, cta), B = on(f, cta, 8)
  return (
    <g>
      <TallStage id="bte" f={f} />
      <g opacity={A}>
        <Warehouse f={f} id="bte" lit={1} />
        <Meter x={800} y={560} s={0.9 * (1 + 0.12 * (on(f, power22, 3) - on(f, power22 + 8, 8)))} v={0.9 + 0.05 * Math.sin(f / 4)} label="NEVER STOPS" o={on(f, stops - 4, 6) * (1 - on(f, s23, 6))} />
        {/* # on "power … to send your money": a send-money arrow appears, then fades (that's NOT what the power is for) */}
        <g opacity={on(f, power23, 6) * (1 - on(f, record, 8))} transform="translate(520 640)"><path d="M-120 0 H100 M70 -30 L110 0 L70 30" stroke={CREAM} strokeWidth={14} strokeLinecap="round" fill="none" /><text y={-40} textAnchor="middle" fill={CREAM} style={{ font: '400 44px "Bebas Neue"' }}>SEND MONEY?</text><g opacity={on(f, send, 6)}><path d="M-140 -80 L140 60 M140 -80 L-140 60" stroke={HOT} strokeWidth={12} strokeLinecap="round" /></g></g>
        {/* # the payoff: the payment record, locked safe by the race */}
        <Ledger x={720} y={900} s={0.8 * pop(f, s23)} lines={6} lock={on(f, safe, 6)} o={on(f, s23, 6)} />
        <Person f={f} who="buyer" beats={[[stops, 'idle', 'thinking'], [send, 'phone', 'thinking'], [record, 'explain', 'smiling'], [safe, 'thumbsUp', 'smiling']]} x={220} y={1270} s={0.85} />
      </g>
      <g opacity={B}>
        {/* # CTA teaser: a rainy city street; a ride-share car's price tag climbs as the rain falls */}
        <Sky id="bte2" top="#3A4A66" bottom="#1A2233" />
        {Array.from({ length: 50 }, (_, k) => { const x = (k * 97) % 1080, y = ((f * 18 + k * 131) % 1400) + 200; return <path key={k} d={`M${x} ${y} l-10 30`} stroke="#9FC7EC" strokeWidth={3} opacity={on(f, rains - 6, 6) * 0.7} /> })}
        <rect x={0} y={1040} width={W} height={280} fill="#22293A" />
        <g transform={`translate(${lerp(1100, 620, easeOut(span(f, next, uber + 10)))} 1000)`} opacity={on(f, next, 6)}>
          <path d="M-200 0 Q-190 -70 -120 -80 L-60 -140 H90 L150 -80 Q200 -70 210 0 Z" fill="#2B2D33" /><rect x={-50} y={-128} width={120} height={46} rx={6} fill="#9FC7EC" opacity={0.7} />
          <circle cx={-110} cy={10} r={38} fill="#111" /><circle cx={130} cy={10} r={38} fill="#111" />
        </g>
        <g opacity={on(f, expensive, 6)} transform={`translate(620 ${lerp(760, 700, on(f, expensive, 10))}) rotate(-6) scale(${pop(f, expensive) * lerp(1, 1.3, on(f, rains, 12))})`}>
          <path d="M-130 0 L-90 -64 H130 V64 H-90 Z" fill={CREAM} stroke={HOT} strokeWidth={5} /><text x={20} y={26} textAnchor="middle" fill={HOT} style={{ font: '400 80px "Bebas Neue"' }}>{f >= rains ? '$$$' : '$'}</text>
        </g>
        <Person f={f} who="investorF" beats={[[cta, 'phone', 'thinking'], [expensive, 'shock', 'shocked'], [follow, 'waveA', 'smiling', 'waveB', 14]]} x={200} y={1270} s={0.8} />
      </g>
      <Headline f={f} y={300} lines={[[stops, 'THE RACE NEVER STOPS', ORANGE, 110], [s23, 'NOT TO SEND YOUR MONEY', CREAM, 100], [record, 'TO KEEP THE RECORD SAFE', GREEN, 100], [next, 'NEXT VIDEO', '#FFFFFF', 120], [rains, 'RIDES + RAIN = $$$', '#9FC7EC', 110]]} />
      <Vignette id="bte" w={W} h={H} />
    </g>
  )
}

const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const BTCPOWER = [
  makePiece('bt-hook', 'Short hook (r100/r110): a dark mining warehouse, endless racks glowing Bitcoin-orange with spinning fans; your phone in front shows a tiny spark (≈0 POWER); a power meter swings into the red and a whole country of city lights spreads across the floor (A WHOLE COUNTRY); a BANK is crossed out and a giant number wheel starts spinning (A GIANT GUESSING GAME)', {
    canvas: 'tall', mood: 'dark', Component: BtHook,
    beats: [...beat('s1', ['', 'phone', 'almost', 'power']), ...beat('s2', ['', 'bitcoin', 'electricity', 'country']), ...beat('s3', ['', 'bank', 'guessing', 'game']), ...beat('s4', ['', 'works'])],
    sfx: [['s1:power', 'softpop', 0.3], ['s2:country', 'impact', 0.5], ['s3:bank', 'thud', 0.4], ['s3:guessing', 'tick', 0.4], ['s4:works', 'chime', 0.35]] }),
  makePiece('bt-ledger', 'Short: your card payment goes to a BANK that writes it in its book; then the bank is crossed out, a PAYMENTS page floats alone (WHO WRITES IT DOWN?), and computers light up all over a globe ("MINERS")', {
    canvas: 'tall', mood: 'dark', Component: BtLedger,
    beats: [...beat('s5', ['', 'card', 'checks', 'writes']), ...beat('s6', ['', 'no', 'someone', 'payment']), ...beat('s7', ['', 'computers', 'world', 'miners'])],
    sfx: [['s5:checks', 'ding', 0.35], ['s6:no', 'thud', 0.4], ['s7:miners', 'chime', 0.4]] }),
  makePiece('bt-race', 'Short: the race — a ~10 MIN clock, the next PAYMENTS page waiting, a spinning combination lock (GUESS THE NUMBER, NO SHORTCUT) with a racing guess counter; the lock turns green (FIRST RIGHT WINS), the page locks into place and bitcoin coins rain down (3.125 BTC + FEES)', {
    canvas: 'tall', mood: 'dark', Component: BtRace,
    beats: [...beat('s8', ['', '10', 'race', 'page']), ...beat('s9', ['', 'win', 'special', 'number', 'shortcut', 'guessing']), ...beat('s10', ['', 'machines', 'again', 'fast', 'night']), ...beat('s11', ['', 'first', 'right', 'adds', 'wins']), ...beat('s12', ['', 'winner', 'bitcoin', 'fees'])],
    sfx: [['s8:race', 'whoosh', 0.3], ['s9:number', 'tick', 0.35], ['s11:right', 'ding', 0.5], ['s11:wins', 'cash', 0.4], ['s12:bitcoin', 'coin', 0.4]] }),
  makePiece('bt-harder', 'Short twist: more machines roll in and the lock grows from 4 to 8 digits (HARDER NUMBER) while the clock still says ~10 MIN (NOT FASTER); the power meter climbs into the red (MORE POWER BURNED); a price line shoots up with a bitcoin coin (PRICE UP = MORE MACHINES)', {
    canvas: 'tall', mood: 'dark', Component: BtHarder,
    beats: [...beat('s13', ['', 'twist', 'harder', 'itself']), ...beat('s14', ['', 'more', 'join', 'race', 'number', 'find', 'still', '10']), ...beat('s15', ['', 'faster', 'burn', 'power']), ...beat('s16', ['', 'price', 'up', 'prize', 'machines', 'race'])],
    sfx: [['s13:twist', 'chime', 0.35], ['s14:find', 'tick', 0.35], ['s15:burn', 'thud', 0.4], ['s16:up', 'swish', 0.35]] }),
  makePiece('bt-scale', 'Short: a BITCOIN bar (138 TWh) grows beside NORWAY\'S POWER PLANTS (143 TWh) with a factory icon; a world pie with a 0.5% orange sliver; then 3 of 4 blocks lit (3/4 IN THE US) and a green pie just over half (JUST OVER HALF CLEAN)', {
    canvas: 'tall', mood: 'dark', Component: BtScale,
    beats: [...beat('s17', ['', 'cambridge', 'estimate', '138', 'year']), ...beat('s18', ['', 'half', 'percent', 'world']), ...beat('s19', ['', 'almost', 'plant', 'norway', 'whole']), ...beat('s20', ['', 'three', 'quarters', 'states']), ...beat('s21', ['', 'cleaner', 'half', 'sustainable'])],
    sfx: [['s17:138', 'thud', 0.4], ['s19:norway', 'thud', 0.4], ['s20:three', 'pop', 0.35], ['s21:cleaner', 'chime', 0.35]] }),
  makePiece('bt-end', 'Short payoff + CTA: the racks roar on (THE RACE NEVER STOPS); the PAYMENTS record locks green (TO KEEP THE RECORD SAFE); teaser — a rainy city street, a ride-share car pulls in and its price tag jumps to $$$ (RIDES + RAIN = $$$)', {
    canvas: 'tall', mood: 'dark', Component: BtEnd,
    beats: [...beat('s22', ['', 'stops', 'want', 'power', 'burns']), ...beat('s23', ['', 'power', 'send', 'race', 'record', 'safe']), ...beat('cta', ['', 'next', 'uber', 'expensive', 'rains', 'follow'])],
    sfx: [['s22:burns', 'thud', 0.35], ['s23:safe', 'ding', 0.4], ['cta:next', 'whoosh', 0.3], ['cta:expensive', 'cash', 0.4]] }),
]
