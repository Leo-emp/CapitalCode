// ============================================================
// "10 Money Habits That Keep You Broke" (2026-12-19) — Number cards + habit 1 (impress people) + habit 2 (small expenses).
// Bar (owner 2026-12-19, hook v2 approved): every set fully dressed — depth, light, texture, many real-life props.
// ============================================================
import React from 'react'
import { clamp01, easeInOut, easeOut, lerp } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { act, Cast, Shot, Grade, handOf, BigHand, type At } from '../story/kit'
import { HallSet } from './sets'
import { INK, GOLD, GOLD_D, RED, GREEN, BB, pop, spring, Shadow, Label, Coin, Phone, BalanceScreen, ShopBag, CoffeeCup, Parcel, Car, BigWeight, Sparkle, arc } from './props'

const P = (x: number, y: number, s = 1.3): At => ({ x, y, scale: s })
const still = () => ({ x: 540, y: 960, z: 1 })
export const beat = (sid: string, ws: string[]) => ws.map((w) => (w ? `${sid}:${w}` : sid))
export const S = (at: string, name: string, drawn: string[]) => ({ at, name, drawn })

// ============================================================ NUMBER CARD (shared by every habit)
// # the hallway, dimmed; weight N swings in on its chain from the top and its number lights up gold
export const NumberCard: React.FC<{ f: number; at: number; n: number }> = ({ f, at, n }) => {
  const t = clamp01((f - at) / 14)
  const swing = Math.sin((f - at) / 5) * 14 * (1 - clamp01((f - at) / 40))
  const y = lerp(-200, 1040, easeOut(t))
  return <g>
    <HallSet f={f} pulse={0.5} />
    <rect x={0} y={0} width={1080} height={1920} fill="#1A0E08" opacity={0.62} />
    <circle cx={540} cy={980} r={380} fill={GOLD} opacity={0.12 * pop(f, at + 8, 10)} />
    {/* chain from the top of the frame to the weight's handle */}
    {Array.from({ length: 22 }, (_, i) => { const ty = (i / 21) * (y - 160); return <ellipse key={i} cx={540 + swing * (i / 21) * 3} cy={ty} rx={i % 2 ? 8 : 14} ry={i % 2 ? 16 : 11} fill="none" stroke={i % 2 ? '#767C88' : '#3A3E48'} strokeWidth={6} /> })}
    <BigWeight x={540 + swing * 3} y={y + 140} s={2.6 * spring(f, at + 10, 12) || 2.6} n={n} glow={pop(f, at + 10, 10)} rot={swing * 0.6} />
    {pop(f, at + 12, 6) > 0 && [[-260, -260], [250, -220], [-220, 120], [240, 140]].map(([dx, dy], i) => <Sparkle key={i} x={540 + dx} y={980 + dy} s={0.8 + 0.4 * Math.sin(7 / 4 + i)} o={pop(f, at + 12 + i * 2, 6) * (1 - clamp01((f - at - 30) / 10))} />)}
  </g>
}

// ============================================================ HABIT 1 SET: a luxury shopping street at night
const LuxStreet: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs>
      <linearGradient id="h1-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1440" /><stop offset="1" stopColor="#4A2A6A" /></linearGradient>
      <linearGradient id="h1-walk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A7A8E" /><stop offset="1" stopColor="#4A3E52" /></linearGradient>
      <linearGradient id="h1-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0C8" /><stop offset="1" stopColor="#FFC870" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1300} fill="url(#h1-sky)" />
    {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 97) % 1080} cy={(i * 53) % 260 + 20} r={2 + (i % 2)} fill="#FFFFFF" opacity={0.4 + 0.3 * Math.sin(7 / 10 + i)} />)}
    <circle cx={900} cy={130} r={46} fill="#FFF4D0" /><circle cx={900} cy={130} r={90} fill="#FFF4D0" opacity={0.12} />
    {/* building facades: stone, cornices, upper windows lit */}
    {[[0, 300, '#6A4A5A'], [360, 230, '#7A5468'], [720, 280, '#5E4458']].map(([x, top, c], i) => (
      <g key={i}>
        <rect x={x as number} y={top as number} width={360} height={1300 - (top as number)} fill={c as string} stroke={INK} strokeWidth={4} />
        <rect x={x as number} y={(top as number)} width={360} height={26} fill="#3A2434" />
        {[0, 1, 2].map((wx) => [0, 1].map((wy) => <g key={`${wx}${wy}`}><rect x={(x as number) + 40 + wx * 110} y={(top as number) + 60 + wy * 150} width={70} height={100} rx={6} fill={(wx + wy + i) % 3 ? '#FFD88A' : '#2A1E36'} stroke={INK} strokeWidth={3} /><path d={`M${(x as number) + 75 + wx * 110} ${(top as number) + 60 + wy * 150} l0 100`} stroke={INK} strokeWidth={2} opacity={0.5} /></g>))}
      </g>
    ))}
    {/* three boutique fronts with awnings, glowing display windows and handbags/shoes on display */}
    {[[20, '#C8443A', 'BOUTIQUE'], [380, '#2E6A5A', 'LUXE'], [740, '#B8802A', 'MAISON']].map(([x, aw, name], i) => (
      <g key={i}>
        <rect x={(x as number) + 10} y={760} width={320} height={540} fill="#2A1E26" stroke={INK} strokeWidth={5} />
        <rect x={(x as number)} y={700} width={340} height={70} fill={aw as string} stroke={INK} strokeWidth={5} />
        <text x={(x as number) + 170} y={750} textAnchor="middle" fill="#FFF4DC" style={BB(46)}>{name as string}</text>
        <path d={`M${x} 770 ${Array.from({ length: 9 }, (_, k) => `q19 34 38 0`).join(' ')}`} fill={aw as string} stroke={INK} strokeWidth={4} />
        <rect x={(x as number) + 30} y={840} width={190} height={330} fill="url(#h1-win)" stroke={INK} strokeWidth={5} />
        {/* display: a handbag on a plinth + a pair of heels */}
        <rect x={(x as number) + 70} y={1080} width={110} height={90} fill="#E8D8C0" stroke={INK} strokeWidth={3} />
        <ShopBag x={(x as number) + 125} y={1080} s={0.7} c={['#E8556A', '#3A8AC0', '#8A4AB0'][i]} />
        <path d={`M${(x as number) + 60} 1170 l20 -30 l12 30 Z`} fill="#C8443A" stroke={INK} strokeWidth={2} />
        {/* the shop door */}
        <rect x={(x as number) + 240} y={890} width={80} height={410} fill="#FFE2A0" stroke={INK} strokeWidth={5} opacity={0.95} />
        <circle cx={(x as number) + 254} cy={1100} r={6} fill={GOLD} />
      </g>
    ))}
    {/* neon sign + string lights */}
    <path d={`M0 690 ${Array.from({ length: 12 }, (_, k) => `Q${45 + k * 90} 720 ${90 + k * 90} 690`).join(' ')}`} fill="none" stroke="#3A2434" strokeWidth={3} />
    {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={22 + i * 45} cy={700 + (i % 2) * 10} r={7} fill={['#FFE27A', '#FF8AB0', '#8AE8FF'][i % 3]} opacity={0.7 + 0.3 * Math.sin(7 / 6 + i)} />)}
    {/* sidewalk tiles + kerb + street */}
    <rect x={0} y={1300} width={1080} height={620} fill="url(#h1-walk)" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 120} 1300 L${i * 120 - 80} 1640`} stroke="#3A2E44" strokeWidth={3} opacity={0.6} />)}
    {[1400, 1520].map((y) => <path key={y} d={`M0 ${y} L1080 ${y}`} stroke="#3A2E44" strokeWidth={3} opacity={0.5} />)}
    <rect x={0} y={1640} width={1080} height={28} fill="#B8B0BC" stroke={INK} strokeWidth={4} />
    <rect x={0} y={1668} width={1080} height={252} fill="#2A2632" />
    {/* street lamp */}
    <g transform="translate(50 1420)"><rect x={-10} y={-700} width={20} height={700} fill="#2A2232" stroke={INK} strokeWidth={4} /><path d="M-40 -700 L40 -700 L28 -760 L-28 -760 Z" fill="#2A2232" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-690} r={110} fill="#FFE9A8" opacity={0.18} /><ellipse cx={0} cy={0} rx={220} ry={40} fill="#FFE9A8" opacity={0.12} /></g>
  </g>
)

// ============================================================ HABIT 1 piece (s3 number card · s4 · s5)
const H1: React.FC<PieceProps> = ({ f, c }) => {
  const n1 = c('s3'), s4 = c('s4'), impress = c('s4:impress'), s5 = c('s5'), need = c('s5:need'), look = c('s5:look'), rich = c('s5:rich'), fastest = c('s5:fastest'), broke = c('s5:broke')
  if (f < s4) return <Shot cam={still()}><NumberCard f={f} at={n1} n={1} /><Grade id="h1n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  // # shot A (s4 → "fastest"): you strut out of the boutique loaded with designer bags; two people on the street turn and stare
  if (f < fastest) {
    const w = clamp01((f - s4) / 40)
    const hero = P(lerp(250, 420, easeInOut(w)), 1430, 1.35)
    const walkingNow = f < s4 + 40
    const pose = walkingNow ? act(f, [[s4, 'walkA', 'smug', 'walkB', 8]]) : act(f, [[s4 + 40, 'carry', 'smug'], [look, 'phone', 'smiling'], [rich, 'taDa', 'smug']])
    const hand = handOf(pose, hero)
    // # bags: two at first, more pop onto your arms on "don't need"
    const bagN = 2 + Math.round(3 * pop(f, need, 12))
    const flash = f >= look && f < look + 6 ? 1 - (f - look) / 6 : 0
    return <Shot cam={still()}>
      <LuxStreet f={f} />
      {/* parked sports car at the kerb (part of the look-rich street) */}
      {/* onlookers: turn and stare on "impress", thumbs up when you pose */}
      <Cast who="guest" pose={act(f, [[s4, 'idle', 'neutral'], [impress, 'shock', 'shocked'], [rich, 'thumbsUp', 'smiling']])} at={P(730, 1420, 1.0)} f={f} />
      <Cast who="guest2" pose={act(f, [[s4, 'phone', 'neutral'], [impress + 4, 'point', 'shocked'], [rich, 'clapA', 'smiling', 'clapB', 8]])} at={P(930, 1440, 1.0)} f={f} />
      <Cast who="hero" pose={pose} at={hero} f={f} />
      {/* the bags hang from your hands */}
      {Array.from({ length: bagN }, (_, i) => <ShopBag key={i} x={hand.x - 60 + i * 34} y={hand.y + 120 + (i % 2) * 18} s={0.75 * (i < 2 ? 1 : spring(f, need + (i - 2) * 4, 12))} c={['#E8556A', '#3A8AC0', '#8A4AB0', '#E8A23A', '#2E9A7A'][i]} rot={-8 + i * 5} />)}
      {/* "look rich": a gold watch flashes on your wrist + a camera flash for the selfie */}
      <circle cx={hand.x} cy={hand.y} r={60 * flash} fill="#FFFFFF" opacity={flash} />
      {f >= rich && <Label x={420} y={300} text="LOOKING RICH" bg={GOLD} o={pop(f, rich, 8)} s={0.9} />}
    </Shot>
  }
  // # shot B ("fastest ways to stay broke"): close on your phone — the bank balance drains to zero, red
  const t = clamp01((f - fastest) / 28)
  const amt = Math.round(lerp(2140, 0, easeInOut(t)))
  return <Shot cam={still()}>
    <LuxStreet f={f} />
    <rect x={0} y={0} width={1080} height={1920} fill="#120A1E" opacity={0.55} />
    <BigHand x={560} y={1250} rot={-6} s={2.4} grip />
    <Phone x={560} y={980} s={2.4} rot={-4} glow={1}><BalanceScreen amount={`$${amt.toLocaleString('en-US')}`} low={amt < 300} /></Phone>
    {/* the bags slump at the bottom of the frame */}
    {[0, 1, 2].map((i) => <ShopBag key={i} x={200 + i * 120} y={1440} s={0.9} c={['#E8556A', '#3A8AC0', '#8A4AB0'][i]} rot={-20 + i * 18} />)}
    {f >= broke && <Label x={560} y={420} text="BROKE" bg={RED} ink="#FFFFFF" o={pop(f, broke, 6)} s={1.2 * spring(f, broke, 10)} />}
  </Shot>
}

// ============================================================ HABIT 2 SET: a cosy café counter
const Cafe: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs>
      <linearGradient id="h2-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8C9A0" /><stop offset="1" stopColor="#C89A6A" /></linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1300} fill="url(#h2-wall)" />
    {/* brick feature wall behind the counter */}
    {Array.from({ length: 16 }, (_, r) => Array.from({ length: 9 }, (_, k) => <rect key={`${r}-${k}`} x={k * 130 - (r % 2) * 65} y={340 + r * 46} width={124} height={40} rx={4} fill={(r + k) % 3 ? '#B8653E' : '#A8552E'} opacity={0.55} />))}
    {/* chalkboard menu with drawn cups and prices */}
    <rect x={90} y={120} width={520} height={300} rx={10} fill="#2A3430" stroke="#7A4A2A" strokeWidth={16} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${170 + i * 170} 270)`}><path d="M-26 -30 L26 -30 L20 20 L-20 20 Z" fill="none" stroke="#F4EEDC" strokeWidth={4} /><path d="M26 -16 c18 0 18 24 0 24" fill="none" stroke="#F4EEDC" strokeWidth={4} /><text y={80} textAnchor="middle" fill="#F4EEDC" style={BB(40)}>{['$5', '$6', '$7'][i]}</text></g>)}
    {/* hanging pendant lamps */}
    {[730, 930].map((x, i) => <g key={x} transform={`translate(${x} 0) rotate(${Math.sin(7 / 30 + i) * 1.5})`}><path d="M0 0 L0 140" stroke={INK} strokeWidth={4} /><path d="M-56 200 L56 200 L36 140 L-36 140 Z" fill="#2E5A4A" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={204} rx={44} ry={10} fill="#FFF0C0" /><circle cx={0} cy={240} r={110} fill="#FFE2A0" opacity={0.14} /></g>)}
    {/* shelf of mugs + plant */}
    <rect x={660} y={470} width={380} height={16} fill="#7A4A2A" stroke={INK} strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${690 + i * 62} 470)`}><path d="M-20 -50 L20 -50 L16 0 L-16 0 Z" fill={['#F4EEDC', '#2E6A8A', '#E8556A', '#F2C14E', '#4F9A5A'][i]} stroke={INK} strokeWidth={3} /></g>)}
    <g transform="translate(1000 470)"><path d="M-24 0 L24 0 L18 -40 L-18 -40 Z" fill="#B85A3A" stroke={INK} strokeWidth={3} />{[-30, -10, 10, 30].map((a) => <path key={a} d={`M0 -40 q${a} -60 ${a * 1.6} -110`} fill="none" stroke="#3D9058" strokeWidth={6} />)}</g>
    {/* espresso machine with steam */}
    <g transform="translate(820 960)">
      <rect x={-130} y={-200} width={260} height={200} rx={16} fill="#B8BCC8" stroke={INK} strokeWidth={6} />
      <rect x={-130} y={-200} width={260} height={40} rx={14} fill="#8A8E9A" />
      {[-70, 0, 70].map((gx) => <g key={gx}><circle cx={gx} cy={-120} r={18} fill="#5A5E68" stroke={INK} strokeWidth={3} /><rect x={gx - 8} y={-100} width={16} height={40} fill="#3A3E48" /></g>)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 40} -210 c-14 -30 14 -50 0 -80`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.45 + 0.25 * Math.sin(7 / 7 + i)} />)}
    </g>
    {/* counter: wood front, marble top, pastry case with croissants and muffins */}
    <rect x={0} y={960} width={1080} height={36} fill="#E8E4DC" stroke={INK} strokeWidth={5} />
    <rect x={0} y={996} width={1080} height={304} fill="#8A5634" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 120 + 10} y={1010} width={100} height={276} fill="#7A4A2A" opacity={0.6} />)}
    <g transform="translate(240 960)">
      <path d="M-170 0 L-150 -170 L150 -170 L170 0 Z" fill="#DDF0F4" opacity={0.5} stroke={INK} strokeWidth={5} />
      {[-110, -40, 30, 100].map((px, i) => <path key={px} d={`M${px - 30} -12 q30 -50 60 0 Z`} fill={i % 2 ? '#C8742A' : '#E8A84A'} stroke={INK} strokeWidth={3} />)}
      {[-80, 0, 80].map((px) => <g key={px}><path d={`M${px - 24} -90 L${px + 24} -90 L${px + 18} -60 L${px - 18} -60 Z`} fill="#E8D8C0" stroke={INK} strokeWidth={3} /><circle cx={px} cy={-102} r={24} fill="#8A4A2A" stroke={INK} strokeWidth={3} /></g>)}
    </g>
    {/* cash register on the counter */}
    <g transform="translate(560 960)"><path d="M-80 0 L-70 -110 L70 -110 L80 0 Z" fill="#3A3E48" stroke={INK} strokeWidth={5} /><rect x={-56} y={-150} width={112} height={50} rx={6} fill="#1E2430" stroke={INK} strokeWidth={4} /><text y={-114} textAnchor="middle" fill="#8AE88A" style={BB(32)}>$5.00</text></g>
    {/* tiled floor in front */}
    <rect x={0} y={1300} width={1080} height={620} fill="#D8C8B0" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 120} 1300 L${i * 120 - 140} 1920`} stroke="#B8A890" strokeWidth={3} />)}
    {[1400, 1540, 1720].map((y) => <path key={y} d={`M0 ${y} L1080 ${y}`} stroke="#B8A890" strokeWidth={3} />)}
  </g>
)

// ============================================================ HABIT 2 piece (s6 number card · s7 · s8 · s9)
const H2: React.FC<PieceProps> = ({ f, c }) => {
  const n2 = c('s6'), s7 = c('s7'), s8 = c('s8'), coffee = c('s8:coffee'), sub = c('s8:subscription'), online = c('s8:online'), purchase = c('s8:purchase'), s9 = c('s9'), up = c('s9:up'), faster = c('s9:faster')
  if (f < s7) return <Shot cam={still()}><NumberCard f={f} at={n2} n={2} /><Grade id="h2n" tint="#FFB070" tintO={0.04} vig={0.35} /></Shot>
  const hero = P(330, 1430, 1.35)
  // # "ignoring small expenses": you shrug at the counter · "coffee": the barista hands it over · "subscription": your phone
  // # pings · "online purchase": a parcel thuds down beside you · s9: the register prints a receipt that keeps growing
  const pose = act(f, [[s7, 'shrug', 'smiling'], [coffee, 'receive', 'smiling'], [sub, 'phone', 'neutral'], [purchase, 'shrug', 'smug'], [up, 'shock', 'shocked'], [faster, 'despair', 'worried']])
  const hand = handOf(pose, hero)
  const cup = clamp01((f - coffee + 6) / 16)
  const cupPos = arc([720, 880], [hand.x + 10, hand.y + 10], easeInOut(cup), 120)
  const receipt = clamp01((f - s9) / 40)
  return <Shot cam={still()}>
    <Cafe f={f} />
    {/* barista behind the counter */}
    <Cast who="rtBarista" pose={act(f, [[s7, 'idle', 'smiling'], [coffee - 8, 'offer', 'smiling'], [sub, 'idle', 'smiling']])} at={P(720, 1100, 1.05)} f={f} />
    <rect x={560} y={960} width={340} height={36} fill="#E8E4DC" stroke={INK} strokeWidth={5} />
    <Cast who="hero" pose={pose} at={hero} f={f} />
    {/* the $5 coffee travels from the barista to your hand, then stays held */}
    {f >= coffee - 6 && f < up && <g><CoffeeCup x={cupPos[0]} y={cupPos[1] + 60} s={0.9} f={f} />{f < sub && <Label x={cupPos[0] + 110} y={cupPos[1] + 60} text="$5" bg={GOLD} s={0.8 * pop(f, coffee, 6)} />}</g>}
    {/* subscription ping: a notification card pops out of your phone */}
    {f >= sub && f < up && <g transform={`translate(380 580) scale(${spring(f, sub, 10)})`}>
      <rect x={-130} y={-50} width={260} height={100} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <rect x={-112} y={-32} width={64} height={64} rx={14} fill={RED} /><path d="M-92 -14 L-64 0 L-92 14 Z" fill="#FFF" />
      <text x={30} y={-4} textAnchor="middle" fill={INK} style={BB(34)}>RENEWED</text>
      <text x={30} y={34} textAnchor="middle" fill={RED} style={BB(36)}>$10/MO</text>
    </g>}
    {/* online purchase: a parcel drops beside your feet */}
    {f >= online && <Parcel x={780} y={lerp(900, 1440, Math.min(1, ((f - online) / 12) ** 2))} s={0.9} />}
    {/* s9: a receipt unrolls out of the register down to the floor, lines of charges adding up */}
    {f >= s9 && <g>
      <rect x={516} y={830} width={88} height={lerp(0, 620, easeOut(receipt))} fill="#FFFDF4" stroke={INK} strokeWidth={4} />
      {Array.from({ length: Math.floor(receipt * 14) }, (_, i) => <rect key={i} x={528} y={852 + i * 42} width={i % 3 === 2 ? 64 : 48} height={10} rx={5} fill={i % 3 === 2 ? RED : '#B8B0A0'} />)}
      <Label x={760} y={1250} text="ADDS UP" bg={RED} ink="#FFFFFF" o={pop(f, up, 8)} s={0.9} />
    </g>}
  </Shot>
}

export const HABITS_A = [
  makePiece('hb-h1', 'Habit 1 (impress people): NUMBER 1 weight swings in; night luxury street — you strut out of a boutique with designer bags, people stare, more bags on "don\'t need", selfie flash + LOOKING RICH on "look rich"; close on your phone: balance drains to $0, BROKE',
    { canvas: 'tall', mood: 'dark', Component: H1,
      beats: [...beat('s3', ['']), ...beat('s4', ['', 'impress']), ...beat('s5', ['', 'need', 'look', 'rich', 'fastest', 'broke'])],
      scenes: [S('s3', 'number one', ['hallway', 'chain', 'weight one', 'sparkles']), S('s4', 'luxury street', ['boutiques', 'awnings', 'display windows', 'string lights', 'street lamp', 'sports car', 'shopping bags', 'onlookers']), S('s5:fastest', 'phone balance', ['phone', 'hand', 'balance', 'bags'])],
      sfx: [] }),
  makePiece('hb-h2', 'Habit 2 (small expenses): NUMBER 2 weight; café counter — you shrug, the barista hands you a $5 coffee, your phone pings RENEWED $10/MO, a parcel thuds down; the register prints a receipt that unrolls to the floor: ADDS UP',
    { canvas: 'tall', mood: 'light', Component: H2,
      beats: [...beat('s6', ['']), ...beat('s7', ['']), ...beat('s8', ['', 'coffee', 'subscription', 'online', 'purchase']), ...beat('s9', ['', 'up', 'faster'])],
      scenes: [S('s6', 'number two', ['hallway', 'chain', 'weight two']), S('s7', 'café counter', ['chalkboard menu', 'brick wall', 'espresso machine', 'pastry case', 'mug shelf', 'pendant lamps', 'register', 'barista', 'coffee', 'parcel', 'receipt'])],
      sfx: [] }),
]
