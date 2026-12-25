// "Why Being Poor Is Expensive" — shots s1–s13 (hook, two people, the big pack, the burst pipe)
import React from 'react'
import { Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, ht, Slam, Stamp, Burst, Pill, Sparkles, Mark, NoSign, popS, slamS, shake, keyed, clamp01, hash, lerp, easeOut, prog } from '../kit'
import { POSES, walkPose, poseAt } from '../you'
import { Actor } from '../cast'
import { Wallet, Bill, Tree } from '../props'
import { at } from './cue'
import { T, Wall, Floor, Lamp, Plant, Frame, Win, WallClock, Prod, Shelves, Sack, Tag, Ex, Jar, Coin, City, Road, Corner, Park, Kitchen, Quote, Moth, FEET, GREEN, BLUE, GOLD, TEAL, many, PC } from './sets'

const push = (f: number, a: number, b: number, z0 = 1, z1 = 1.06) => keyed(f, [[a, z0], [b, z1]])
const mid = (h: { l: [number, number]; r: [number, number] }) => ({ x: (h.l[0] + h.r[0]) / 2, y: Math.max(h.l[1], h.r[1]) })
export const MilkBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-38 0 V-116 L-20 -150 H20 L38 -116 V0Z" fill="#FFFFFF" {...ink(4)} /><path d="M-38 -116 H38" stroke={INK} strokeWidth={4} /><rect x={-38} y={-92} width={76} height={48} fill={BLUE} {...ink(3)} />{T(0, -57, 'MILK', 30, '#FFFFFF')}<rect x={16} y={-114} width={22} height={112} {...ht(0.2)} /></g>

// s1 — "Being poor is expensive.": one carton of milk at the till, and the price keeps climbing; your wallet is empty
export const S1: InkShot = ({ f }) => { const poor = at('s1', 'poor'), ex = at('s1', 'expensive'), end = at('s2'), v = f < poor ? 4 : Math.min(9, 4 + Math.floor((f - poor) / 4)), sh = shake(f, ex, 12)
  return <Cam x={keyed(f, [[0, 540], [ex, 560]])} y={keyed(f, [[0, 960], [ex, 985]])} z={push(f, 0, end, 1, 1.09)} sx={sh.x} sy={sh.y}>
    <Corner f={f} price={`$${v}.00`} hot={f >= ex} back={<Actor look="guest" pose={f < ex ? POSES.idle : POSES.shrug} face={f < ex ? 'smile' : 'neutral'} x={975} y={1560} s={0.92} f={f} seed={4} lookDir={-1} />}>
      <MilkBox x={510} y={1234} s={0.95} />
      <Actor look="hero" pose={poseAt(f, [[0, 'hold'], [ex, 'hold']])} face={f < poor ? 'neutral' : f < ex ? 'worried' : 'shock'} x={235} y={1640} s={1.02} f={f} seed={1} lookDir={1}
        held={(h) => <Wallet x={mid(h).x} y={mid(h).y + 4} s={0.72} f={f} at={1e9} />} /><Moth x={300} y={1270} f={f} at={poor} />
      {f >= poor && <g transform={`translate(720 ${930 - ((f - poor) % 8)})`}><path d="M0 -44 L38 4 H16 V34 H-16 V4 H-38Z" fill={RED} {...ink(5)} /></g>}
    </Corner></Cam> }

// s2 a — "And here's the cruel part: sometimes,": the receipt keeps printing, down the counter and across the floor
export const S2a: InkShot = ({ f }) => { const a = at('s2'), cr = at('s2', 'cruel'), b = at('s2', 'less'), L = lerp(60, 480, clamp01((f - a) / (b - a)))
  return <Cam x={keyed(f, [[a, 640], [b, 600]])} y={keyed(f, [[a, 1140], [b, 1230]])} z={push(f, a, b, 1.22, 1.32)}>
    <Corner f={f} price="$9.00" hot back={<Actor look="guest" pose={POSES.idle} face="neutral" x={975} y={1560} s={0.92} f={f} seed={4} lookDir={-1} />}>
      <MilkBox x={510} y={1234} s={0.95} />
      <g transform="translate(720 1214)"><path d={`M-62 0 H62 V${L} ${many(6).map((i) => `L${62 - i * 20.7 - 10} ${L + 13} L${62 - (i + 1) * 20.7} ${L}`).join(' ')} V0Z`} fill="#FFFFFF" {...ink(4)} />
        {many(Math.max(0, Math.floor((L - 40) / 44))).map((i) => <g key={i}><rect x={-46} y={26 + i * 44} width={50} height={9} rx={4} fill="#C9C6BB" />{T(48, 38 + i * 44, `+$${1 + (i % 3)}`, 27, RED, 'end')}</g>)}<rect x={-72} y={-10} width={144} height={18} rx={6} fill="#3A404C" {...ink(4)} /></g>
      <Actor look="hero" pose={poseAt(f, [[a, 'hold'], [cr, 'shock']])} face="shock" x={275} y={1640} s={1.02} f={f} seed={1} lookDir={1} />
    </Corner></Cam> }

// s2 b — "the less money you have, the more money you end up paying": a playground seesaw: your jar empties and floats up, the price sinks and swells
export const S2b: InkShot = ({ f }) => { const a = at('s2', 'less') - 6, mo = at('s2', 'more'), pay = at('s2', 'paying'), end = at('s3')
  const k = keyed(f, [[a, 0.1], [mo, 0.5], [pay, 1]]), tilt = lerp(-9, 13, k), sh = shake(f, pay, 12), R = 390, rad = tilt * Math.PI / 180, px = 540, py = 1500
  const L = [px - Math.cos(rad) * (R - 40), py - Math.sin(rad) * (R - 40)], Rr = [px + Math.cos(rad) * (R - 60), py + Math.sin(rad) * (R - 60)]
  return <Cam x={540} y={keyed(f, [[a, 1000], [end, 1030]])} z={push(f, a, end, 1.0, 1.08)} sx={sh.x} sy={sh.y}>
    <Park f={f}>
      <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [mo, 'shrug']])} face={f < mo ? 'worried' : 'shock'} x={540} y={1500} s={0.86} f={f} seed={1} lookDir={f < mo ? -1 : 1} />
      <path d="M460 1636 L540 1470 L620 1636Z" fill={RED} {...ink(5)} /><path d="M556 1500 L618 1632 H560Z" {...ht(0.2)} />
      <g transform={`translate(${px} ${py}) rotate(${tilt})`}><rect x={-R} y={-15} width={R * 2} height={30} rx={12} fill={C.wood} {...ink(5)} /><path d={`M${-R + 20} 4 H${R - 20}`} stroke={C.woodD} strokeWidth={5} /><circle r={16} fill={GOLD} {...ink(4)} /></g>
      <g transform={`rotate(${tilt} ${L[0]} ${L[1]})`}><Jar x={L[0]} y={L[1] - 16} s={0.95} label="YOU" fill={lerp(0.85, 0.08, k)} /></g>
      <g transform={`translate(${Rr[0]} ${Rr[1] - 16}) rotate(${tilt}) scale(${lerp(0.72, 1.18, k)})`}><path d="M-104 0 L-84 -170 H84 L104 0Z" fill={RED} {...ink(6)} /><path d="M40 -168 H82 L101 -2 H52Z" {...ht(0.2)} /><path d="M-34 -170 Q-34 -218 0 -218 Q34 -218 34 -170" stroke={INK} strokeWidth={20} fill="none" />{T(0, -88, 'PRICE', 50, '#FFFFFF')}{T(0, -24, `$${Math.round(lerp(4, 9, k))}`, 60, '#FFFFFF')}</g>
      {f > pay && f < pay + 16 && many(5).map((i) => <circle key={i} cx={Rr[0] - 130 + i * 66} cy={1640 - (f - pay) * (2 + i % 2)} r={18 - (f - pay)} fill="#EED9A2" {...ink(3)} />)}
    </Park></Cam> }

// s3 — "Imagine two people who need the exact same things.": a cut-open house, two flats, the same four things pop in both
const Flat: React.FC<{ x: number; f: number; who: 'hero' | 'saver'; wall: string; wall2: string; t: number[]; day: boolean }> = ({ x, f, who, wall, wall2, t, day }) => <g transform={`translate(${x} 0)`}>
  <rect x={0} y={640} width={440} height={880} fill={wall} {...ink(5)} />{many(9).map((i) => <rect key={i} x={10 + i * 48} y={644} width={18} height={872} fill={wall2} />)}<rect x={360} y={644} width={78} height={872} {...ht(0.08)} />
  {/* # upstairs: bed, window, shelf */}
  <g transform="translate(104 770)"><rect x={-66} y={-70} width={132} height={130} fill={day ? '#CFE8F2' : '#33407A'} {...ink(4)} /><path d="M0 -70 V60 M-66 -5 H66" stroke="#FFFFFF" strokeWidth={8} /><path d="M-80 -84 H-34 Q-40 0 -70 70 H-80Z M80 -84 H34 Q40 0 70 70 H80Z" fill={who === 'hero' ? '#8DB4E8' : '#8CCB9A'} {...ink(3)} /></g>
  <Frame x={330} y={740} w={120} h={90} kind={1} />
  <g transform="translate(300 1040)"><rect x={-120} y={-90} width={20} height={92} fill={C.woodD} {...ink(4)} /><rect x={-104} y={-44} width={224} height={40} rx={8} fill="#FFFFFF" {...ink(4)} /><path d="M-30 -52 H120 V-10 H-50Z" fill={who === 'hero' ? BLUE : GREEN} {...ink(4)} /><rect x={-96} y={-66} width={60} height={28} rx={12} fill="#FFFFFF" {...ink(3)} /></g>
  <g transform="translate(66 1040)"><rect x={-36} y={-56} width={72} height={58} fill={C.wood} {...ink(4)} /><path d="M0 -56 V-84" stroke={INK} strokeWidth={6} /><path d="M-26 -84 H26 L16 -118 H-16Z" fill="#FFE79A" {...ink(3)} /></g>
  <g><rect x={186} y={870} width={232} height={14} fill={C.woodD} {...ink(3)} />{many(5).map((i) => <rect key={i} x={196 + i * 24} y={812 + (i % 2) * 8} width={20} height={58 - (i % 2) * 8} fill={[RED, GOLD, BLUE, GREEN, '#8E7BD0'][i]} {...ink(2)} />)}<g transform="translate(372 870)"><path d="M-20 0 L-24 -28 H24 L20 0Z" fill={C.brick} {...ink(3)} /><path d="M0 -28 q-22 -18 -14 -36 M0 -28 q22 -18 14 -36 M0 -28 V-68" stroke={C.grassD} strokeWidth={8} strokeLinecap="round" fill="none" /></g></g>
  <path d="M220 640 V676" stroke={INK} strokeWidth={4} /><path d="M192 700 Q196 672 220 672 Q244 672 248 700Z" fill={GOLD} {...ink(3)} />
  <rect x={-4} y={1042} width={448} height={30} fill={C.woodD} {...ink(4)} />
  {/* # downstairs: shelf with the four needs, person, rug */}
  <rect x={196} y={1236} width={226} height={14} fill={C.woodD} {...ink(3)} /><rect x={196} y={1404} width={226} height={14} fill={C.woodD} {...ink(3)} />
  <g transform={`translate(254 1236) scale(${popS(f, t[0])})`}><path d="M-38 0 L-44 -62 H44 L38 0Z" fill="#D8A66A" {...ink(4)} /><path d="M-26 -62 q0 -44 14 -44 q12 0 10 44" fill="#E8B86B" {...ink(3)} /><circle cx={20} cy={-74} r={16} fill={RED} {...ink(3)} />{T(0, -20, 'FOOD', 28)}</g>
  <g transform={`translate(368 1236) scale(${popS(f, t[1])})`}><rect x={-24} y={-98} width={48} height={96} rx={9} fill="#262A33" {...ink(4)} /><rect x={-17} y={-86} width={34} height={66} rx={4} fill="#9ED8F2" /><path d="M-9 -62 q9 -12 18 0 M-4 -50 q4 -6 8 0" stroke="#FFFFFF" strokeWidth={4} fill="none" /></g>
  <g transform={`translate(254 1404) scale(${popS(f, t[2])})`}><path d="M-30 -84 H30 L26 0 H-26Z" fill="#FFFFFF" {...ink(4)} /><rect x={-34} y={-98} width={68} height={18} rx={5} fill="#E9ECEF" {...ink(3)} /><path d="M0 -62 V-26 M-18 -44 H18" stroke={RED} strokeWidth={11} /></g>
  <g transform={`translate(368 1404) scale(${popS(f, t[3])})`}><path d="M0 -88 a20 20 0 1 1 -1 0 M0 -48 V-4 M0 -24 H18 M0 -8 H14" stroke={INK} strokeWidth={16} fill="none" /><path d="M0 -88 a20 20 0 1 1 -1 0 M0 -48 V-4 M0 -24 H18 M0 -8 H14" stroke={GOLD} strokeWidth={8} fill="none" /></g>
  <rect x={-4} y={1512} width={448} height={34} fill={C.woodD} {...ink(4)} /><ellipse cx={110} cy={1506} rx={100} ry={9} fill={who === 'hero' ? '#8DB4E8' : '#8CCB9A'} {...ink(3)} />
</g>
export const S3: InkShot = ({ f }) => { const a = at('s3'), two = at('s3', 'two'), need = at('s3', 'need'), same = at('s3', 'same'), end = at('s4'), t = [need, need + 6, need + 12, need + 18]
  return <Cam x={540} y={keyed(f, [[a, 960], [same, 1050]])} z={keyed(f, [[a, 0.96], [same, 1.04], [end, 1.07]])}>
    <City f={f} sky="#FFD9B0" sky2="#FFF3DC" seed={7} /><Tree x={-10} y={1530} s={0.7} f={f} /><Tree x={1100} y={1530} s={0.7} f={f} /><Road f={f} y={1530} roll={f * 3} />
    <path d="M50 650 L160 520 H920 L1030 650Z" fill="#B8523F" {...ink(6)} />{many(4).map((r) => <path key={r} d={`M${70 + r * 24} ${624 - r * 28} H${1010 - r * 24}`} stroke="#8F3A2B" strokeWidth={4} />)}<rect x={760} y={452} width={80} height={90} fill={C.brick} {...ink(5)} /><rect x={750} y={440} width={100} height={20} fill={C.brickD} {...ink(4)} />
    <rect x={76} y={640} width={928} height={906} fill="#8C4E3E" {...ink(6)} />
    <Flat x={92} f={f} who="hero" wall="#DCE8F6" wall2="#CEDDF0" t={t} day /><Flat x={548} f={f} who="saver" wall="#DDF0DF" wall2="#CDE6D0" t={t} day />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [two, 'wave'], [need + 8, 'idle']])} face="smile" x={186} y={1508} s={0.62 * (f < two ? popS(f, a, 8) : 1)} f={f} seed={1} lookDir={1} />
    <Actor look="saver" pose={poseAt(f, [[a, 'idle'], [two + 6, 'wave'], [need + 8, 'idle']])} face="smile" x={642} y={1508} s={0.62 * (f < two ? popS(f, a + 4, 8) : 1)} f={f} seed={2} />
    <Stamp x={540} y={1725} text="SAME THINGS" k={slamS(f, same)} size={66} r={-3} />
  </Cam> }

// s4 a — "But one has money in the bank,": the saver at an open deposit box in the vault
export const S4a: InkShot = ({ f }) => { const a = at('s4'), m = at('s4', 'money'), b = at('s4', 'while'), op = prog(f, a + 2, 12)
  return <Cam x={540} y={keyed(f, [[a, 960], [b, 1000]])} z={push(f, a, b, 1.0, 1.08)}>
    <Wall c="#E9DDC2" c2="#DCCDAA" />
    <rect x={-60} y={500} width={1200} height={1000} fill="#8E98A6" {...ink(6)} />
    {many(6).map((r) => many(7).map((c) => { const x = -44 + c * 168, y = 516 + r * 162, big = c >= 4 && c <= 5 && r >= 2 && r <= 3; return big ? null : <g key={`${r}${c}`}><rect x={x} y={y} width={156} height={150} rx={6} fill={hash(r * 7 + c) > 0.5 ? '#C3CAD3' : '#B4BDC8'} {...ink(4)} /><rect x={x + 12} y={y + 12} width={132} height={126} rx={4} fill="none" stroke="#8E98A6" strokeWidth={4} /><rect x={x + 50} y={y + 26} width={56} height={26} fill={GOLD} {...ink(2)} />{T(x + 78, y + 47, `${100 + r * 7 + c}`, 21)}<circle cx={x + 78} cy={y + 96} r={13} fill="#6F7885" {...ink(3)} /><path d={`M${x + 78} ${y + 92} v14`} stroke={INK} strokeWidth={5} /></g> }))}
    {/* # the open box */}
    <g><rect x={628} y={840} width={324} height={312} rx={8} fill="#3E4654" {...ink(6)} /><rect x={650} y={862} width={280} height={268} fill="#FFE9A8" {...ink(4)} />
      <g opacity={op}>{many(3).map((c) => many(4).map((r) => <g key={`${c}${r}`}><rect x={664 + c * 88} y={1070 - r * 50} width={78} height={44} rx={4} fill={C.money} {...ink(3)} /><rect x={694 + c * 88} y={1070 - r * 50} width={18} height={44} fill="#FFF4DA" {...ink(2)} /></g>))}</g>
      <g transform={`translate(952 840) scale(${lerp(-1, 0.42, op)} 1)`}><rect x={0} y={0} width={324} height={312} rx={8} fill="#D3D9E0" {...ink(6)} /><circle cx={230} cy={156} r={38} fill={GOLD} {...ink(5)} /><path d="M230 126 V186 M200 156 H260" stroke={INK} strokeWidth={9} /></g></g>
    <Lamp x={560} y={470} c={GREEN} />
    <Floor c="#E4DCCB" c2="#B99F77" check />
    {[80, 1000].map((x) => <g key={x}><rect x={x - 8} y={1470} width={16} height={190} fill={GOLD} {...ink(4)} /><circle cx={x} cy={1462} r={18} fill={GOLD} {...ink(4)} /><ellipse cx={x} cy={1664} rx={42} ry={13} fill={GOLD} {...ink(4)} /></g>)}
    <Actor look="saver" pose={poseAt(f, [[a, 'idle'], [m, 'present']])} face="grin" x={350} y={1610} s={1.04} f={f} seed={2} lookDir={1} />
    <path d="M80 1490 Q540 1660 1000 1490" stroke={INK} strokeWidth={24} fill="none" /><path d="M80 1490 Q540 1660 1000 1490" stroke="#C2413A" strokeWidth={15} fill="none" />
    <Sparkles x={790} y={980} f={f} at={m} spread={190} n={6} />
  </Cam> }

// s4 b — "while the other is living paycheck to paycheck.": you hop from one PAYDAY stone to the next over a river; bill sharks circle
export const S4b: InkShot = ({ f }) => { const a = at('s4', 'while'), p1 = at('s4', 'paycheck'), p2 = at('s4', 'paycheck', 2), end = at('s5'), X = [215, 525, 835]
  const seg = f < p1 ? 0 : 1, j = f < p1 ? clamp01((f - p1 + 12) / 12) : clamp01((f - p2 + 12) / 12), x = lerp(X[seg], X[seg + 1], j), y = 1390 - Math.sin(j * Math.PI) * 190, air = j > 0.02 && j < 0.98
  return <Cam x={keyed(f, [[a, 520], [p2, 560]])} y={1010} z={push(f, a, end, 1.03, 1.08)}>
    <City f={f} sky="#BFE3F0" sky2="#E9F7F4" y={960} seed={12} />
    <path d="M-300 960 Q100 900 540 950 T1400 930 V1200 H-300Z" fill={C.grass} {...ink(4)} />{many(6).map((i) => <Tree key={i} x={-30 + i * 230} y={1010 + (i % 2) * 22} s={0.42} f={f + i * 9} />)}
    <rect x={-300} y={1070} width={1700} height={1200} fill="#58B4DE" {...ink(4)} /><path d="M-300 1070 H1400 V1110 H-300Z" fill="#3E93BE" />
    {many(9).map((r) => many(7).map((i) => <path key={`${r}${i}`} d={`M${-180 + i * 210 + (r % 2) * 90 + Math.sin(f / 14 + r) * 16} ${1150 + r * 92} q26 -16 52 0 q26 16 52 0`} stroke="#B9E5F6" strokeWidth={6} fill="none" strokeLinecap="round" />))}
    {[['RENT', 350, 1250, 1], ['PHONE', 680, 1235, -1], ['CAR', 350, 1650, -1], ['POWER', 740, 1690, 1]].map(([w, sx, sy, d], i) => { const wx = Number(sx) + Math.sin(f / 18 + i * 2) * 34, wy = Number(sy) + Math.sin(f / 9 + i) * 6; return <g key={i} transform={`translate(${wx} ${wy})`}><path d={`M${-66 * Number(d)} 0 Q${-30 * Number(d)} -118 ${44 * Number(d)} -128 Q${26 * Number(d)} -60 ${62 * Number(d)} 0Z`} fill="#7C8A99" {...ink(5)} /><ellipse cx={0} cy={3} rx={94} ry={13} fill="#D8F1FA" {...ink(3)} /><rect x={-66} y={20} width={132} height={46} rx={8} fill={RED} {...ink(4)} />{T(0, 55, String(w), 34, '#FFFFFF')}</g> })}
    {X.map((sx, i) => { const land = i === 1 ? p1 : i === 2 ? p2 : -99, dip = shake(f, land, 14, 12).y; return <g key={i} transform={`translate(${sx} ${1400 + Math.abs(dip)}) scale(0.88)`}><ellipse cx={0} cy={56} rx={168} ry={26} fill="#D8F1FA" {...ink(3)} /><path d="M-146 10 Q-160 -26 -90 -34 H92 Q160 -26 146 14 L118 56 H-120Z" fill="#A9B0B8" {...ink(5)} /><path d="M60 -30 H100 Q156 -24 144 14 L116 54 H66Z" {...ht(0.2)} /><rect x={-108} y={-2} width={216} height={48} rx={8} fill={GREEN} {...ink(4)} />{T(0, 36, 'PAYDAY', 38, '#FFFFFF')}</g> })}
    <Actor look="hero" pose={air ? POSES.cheer : POSES.idle} face={air ? 'shock' : 'worried'} x={x} y={y} s={0.86} f={f} seed={1} lookDir={1} />
    {many(5).map((i) => <g key={i} transform={`translate(${20 + i * 260} 1900)`}>{[-30, -6, 18].map((d) => <path key={d} d={`M${d} 40 q${d / 2} -90 ${d * 1.2} -150`} stroke={C.grassD} strokeWidth={12} fill="none" strokeLinecap="round" />)}</g>)}
  </Cam> }

// s5 — "Surprisingly, the second person might pay more for almost everything.": a market street; every stall shows two tags and yours is always higher
const Stall: React.FC<{ x: number; name: string; c: string; kind: number }> = ({ x, name, c, kind }) => <g transform={`translate(${x} 0)`}>
  <rect x={-158} y={820} width={316} height={440} fill="#8A6A4C" {...ink(5)} /><rect x={-158} y={820} width={316} height={90} {...ht(0.3)} />
  {kind === 0 && [0, 1].map((r) => <g key={r}>{many(4).map((i) => <circle key={i} cx={-108 + i * 72} cy={1012 + r * 112} r={29} fill={[RED, GOLD, '#8CCB70', '#F08A3C'][(i + r) % 4]} {...ink(4)} />)}<path d={`M-146 ${1012 + r * 112} H146 V${1056 + r * 112} H-146Z`} fill={C.wood} {...ink(4)} /></g>)}
  {kind === 1 && [0, 1].map((r) => <g key={r}>{many(3).map((i) => <g key={i} transform={`translate(${-96 + i * 96} ${1050 + r * 118})`}><rect x={-25} y={-96} width={50} height={94} rx={9} fill="#262A33" {...ink(4)} /><rect x={-18} y={-84} width={36} height={64} fill={['#9ED8F2', '#F6B8C0', '#BFE8B0'][(i + r) % 3]} /></g>)}<rect x={-146} y={1050 + r * 118} width={292} height={14} fill={C.wood} {...ink(4)} /></g>)}
  {kind === 2 && [0, 1].map((r) => <g key={r}>{many(3).map((i) => <g key={i} transform={`translate(${-96 + i * 96} ${1050 + r * 118})`}><path d="M-10 -34 V-20 H10 V-34" fill="#AEB8C2" {...ink(3)} /><circle cy={-60} r={30} fill="#FFE79A" {...ink(4)} /><path d="M-8 -50 l5 -16 l6 10 l6 -14" stroke={INK} strokeWidth={3} fill="none" /><rect x={-13} y={-22} width={26} height={20} fill="#6F7885" {...ink(3)} /></g>)}<rect x={-146} y={1050 + r * 118} width={292} height={14} fill={C.wood} {...ink(4)} /></g>)}
  <rect x={-172} y={1236} width={344} height={260} fill={c} {...ink(5)} />{[-110, 0, 110].map((d) => <path key={d} d={`M${d} 1240 V1492`} stroke={INK} strokeWidth={3} opacity={0.35} />)}<rect x={100} y={1238} width={70} height={256} {...ht(0.16)} />
  {many(6).map((i) => <path key={i} d={`M${-180 + i * 60} 770 H${-120 + i * 60} V840 Q${-150 + i * 60} 876 ${-180 + i * 60} 840Z`} fill={i % 2 ? '#FFFFFF' : c} {...ink(4)} />)}
  <rect x={-112} y={884} width={224} height={58} rx={9} fill="#FFFFFF" {...ink(4)} />{T(0, 930, name, 42)}
</g>
export const S5: InkShot = ({ f }) => { const a = at('s5'), sec = at('s5', 'second'), pm = at('s5', 'pay'), al = at('s5', 'almost'), ev = at('s5', 'everything'), end = at('s6'), X = [180, 540, 900], sh = shake(f, ev, 8)
  return <Cam x={540} y={keyed(f, [[a, 1040], [pm, 990]])} z={push(f, a, end, 1.0, 1.05)} sx={sh.x} sy={sh.y}>
    <City f={f} sky="#A9DDF0" sky2="#FFF0CF" seed={21} y={1300} /><Road f={f} y={1480} roll={0} />
    <Stall x={X[0]} name="FOOD" c={RED} kind={0} /><Stall x={X[1]} name="PHONES" c={BLUE} kind={1} /><Stall x={X[2]} name="POWER" c="#E59A2B" kind={2} />
    {X.map((x, i) => { const k = [pm, al, ev][i], up = easeOut((f - k) / 9); return <g key={x}><Tag x={x - 78} y={700} k={popS(f, a + 8 + i * 5)} a="$" s={0.82} r={-4} /><g transform={`translate(0 ${-up * 66})`}><Tag x={x + 72} y={700} k={popS(f, sec + i * 4)} a={['$', '$$', '$$$'][Math.min(2, Math.round(up * 2))]} col={RED} s={0.82} r={4} /></g></g> })}
    <Actor look="saver" pose={POSES.idle} face="smile" x={358} y={1580} s={0.8} f={f} seed={2} lookDir={1} />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [pm, 'shrug'], [ev, 'shock']])} face={f < pm ? 'neutral' : 'shock'} x={722} y={1580} s={0.8} f={f} seed={1} lookDir={-1} />
  </Cam> }

// s6 — "Here's why.": the shutter of the big store rolls up
const Ware: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => <g>
  <rect x={-300} y={0} width={1700} height={2200} fill="#C9D6DF" />{many(7).map((i) => <g key={i}><path d={`M${-200 + i * 230} 430 l115 90 l115 -90`} stroke="#8D9CA8" strokeWidth={13} fill="none" /></g>)}<rect x={-300} y={418} width={1700} height={20} fill="#8D9CA8" {...ink(3)} />
  {[-196, 124, 444, 764, 1084].map((x, c) => <g key={x}><rect x={x} y={560} width={320} height={940} fill="#A6B5C0" {...ink(4)} />{[0, 1, 2].map((r) => <g key={r}>{[0, 1].map((k) => { const kind = (r + c + k) % 3, bx = x + 86 + k * 148, by = 852 + r * 300; return <g key={k} transform={`translate(${bx} ${by})`}>{kind === 0 ? <g>{[0, 1].map((q) => <g key={q}><rect x={-62} y={-104 - q * 100} width={124} height={100} fill="#D9A86A" {...ink(4)} /><rect x={-10} y={-104 - q * 100} width={20} height={100} fill="#C28E4E" /><rect x={-50} y={-50 - q * 100} width={34} height={26} fill="#FFFFFF" {...ink(2)} /></g>)}</g> : kind === 1 ? <Sack x={0} y={0} s={0.66} /> : <g>{[0, 1].map((q) => [0, 1].map((z) => <g key={`${q}${z}`} transform={`translate(${-32 + z * 64} ${-q * 98})`}><rect x={-28} y={-92} width={56} height={92} rx={9} fill={['#3E9BDD', '#8E7BD0'][(c + r) % 2]} {...ink(4)} /><rect x={-28} y={-62} width={56} height={32} fill="#FFFFFF" {...ink(2)} /></g>))}</g>}<rect x={-74} y={0} width={148} height={16} fill={C.woodD} {...ink(3)} /></g> })}<rect x={x - 10} y={868 + r * 300} width={340} height={24} fill="#EE7A2E" {...ink(4)} /></g>)}{[0, 316].map((d) => <rect key={d} x={x + d - 12} y={540} width={24} height={970} fill={BLUE} {...ink(4)} />)}</g>)}
  <rect x={-300} y={440} width={1700} height={1100} fill="#DCE6EC" opacity={0.42} />
  <Floor c="#D9DDE1" c2="#BFC6CC" skirt={GOLD} />
  <path d="M-300 1700 L1400 1700" stroke={GOLD} strokeWidth={18} opacity={0.9} />
  {children}</g>
export const S6: InkShot = ({ f }) => { const a = at('s6'), w = at('s6', 'why'), end = at('s7'), up = prog(f, w - 4, Math.max(8, end - w))
  return <Cam x={540} y={960} z={push(f, a, end, 1.02, 1.08)}>
    <Ware f={f} />
    <rect x={-300} y={0} width={360} height={1560} fill={C.brick} {...ink(5)} /><rect x={1020} y={0} width={380} height={1560} fill={C.brick} {...ink(5)} />{many(26).map((r) => <path key={r} d={`M-300 ${400 + r * 46} H60 M1020 ${400 + r * 46} H1400`} stroke={C.brickD} strokeWidth={4} />)}
    <g transform={`translate(0 ${-up * 900})`}><rect x={60} y={580} width={960} height={970} fill="#A9B3BD" {...ink(5)} />{many(20).map((i) => <path key={i} d={`M60 ${620 + i * 47} H1020`} stroke="#7C8792" strokeWidth={6} />)}<text x={540} y={1240} textAnchor="middle" fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke" style={{ fontFamily: 'Anton', fontSize: 420 }}>?</text><rect x={60} y={1530} width={960} height={30} fill={GOLD} {...ink(4)} /></g>
    <rect x={-10} y={490} width={1100} height={120} rx={12} fill={GREEN} {...ink(6)} />{T(540, 578, 'VALUE WAREHOUSE', 80, '#FFFFFF')}
    <Floor c={C.walk} c2={C.walk2} skirt="#9C9788" /><Plant x={40} y={1610} f={f} /><Plant x={1040} y={1610} f={f} c={TEAL} />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [w, 'present']])} face="neutral" x={300} y={1690} s={0.98} f={f} seed={1} lookDir={1} />
  </Cam> }

// s7 — "Let's start with the easiest example: buying in bulk.": a pallet of sacks rolls in under the BULK sign
export const S7: InkShot = ({ f }) => { const a = at('s7'), bu = at('s7', 'bulk'), end = at('s8'), p = easeOut((f - a) / (bu - a)), x = lerp(-420, 330, p), sh = shake(f, bu, 12)
  return <Cam x={keyed(f, [[a, 500], [bu, 560]])} y={1000} z={push(f, a, end, 1.0, 1.07)} sx={sh.x} sy={sh.y}>
    <Ware f={f}>
      <path d="M340 420 V570 M740 420 V570" stroke={INK} strokeWidth={8} /><g transform={`rotate(${Math.sin(f / 12) * 1.2} 540 430)`}><rect x={270} y={560} width={540} height={170} rx={18} fill={GOLD} {...ink(6)} />{T(540, 686, 'BULK', 130)}</g>
      <g transform={`translate(${x} 1640)`}><ellipse cx={0} cy={16} rx={270} ry={18} fill={INK} opacity={0.18} />{[-128, 0, 128].map((d) => <Sack key={d} x={d} y={-46} s={0.62} />)}{[-64, 64].map((d) => <Sack key={d} x={d} y={-210} s={0.62} />)}<rect x={-220} y={-46} width={440} height={20} fill={C.wood} {...ink(4)} />{[-200, -20, 160].map((d) => <rect key={d} x={d} y={-26} width={42} height={30} fill={C.woodD} {...ink(4)} />)}<path d="M200 -8 H300 L336 -200" stroke={INK} strokeWidth={22} fill="none" strokeLinejoin="round" /><path d="M200 -8 H300 L336 -200" stroke={RED} strokeWidth={13} fill="none" /></g>
      <Actor look="worker" pose={p < 0.97 ? walkPose(f) : POSES.thumbs} face="smile" x={x + 440} y={1650} s={0.98} f={f} seed={5} flip={p < 0.97 ? false : true} />
    </Ware></Cam> }

// s8 — "Someone with savings can buy a larger pack of groceries at a lower cost per unit."
export const S8: InkShot = ({ f }) => { const a = at('s8'), la = at('s8', 'larger'), lo = at('s8', 'lower'), un = at('s8', 'unit'), end = at('s9')
  return <Cam x={keyed(f, [[a, 540], [lo, 580]])} y={keyed(f, [[a, 960], [end, 990]])} z={push(f, a, end, 1.0, 1.08)}>
    <Ware f={f}>
      <Actor look="saver" pose={poseAt(f, [[a, 'idle'], [la, 'present']])} face="grin" x={250} y={1650} s={1.02} f={f} seed={2} lookDir={1} />
      <g transform="translate(720 1660)"><ellipse cx={0} cy={30} rx={250} ry={18} fill={INK} opacity={0.18} /><rect x={-230} y={-60} width={440} height={36} rx={8} fill="#6D7B88" {...ink(5)} /><path d="M-226 -60 L-262 -270" stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d="M-226 -60 L-262 -270" stroke={GREEN} strokeWidth={11} strokeLinecap="round" />{[-170, 150].map((w) => <g key={w}><circle cx={w} cy={6} r={28} fill="#2A2D33" {...ink(4)} /><circle cx={w} cy={6} r={10} fill="#C9CFD6" /></g>)}</g>
      <g transform={`translate(0 ${-(1 - easeOut((f - la + 6) / 9)) * 700})`}><Sack x={720} y={1598} s={1.45} /></g>
      <Tag x={720} y={760} k={popS(f, la + 6)} a="$10" b="10 POUNDS" s={1.05} />
      <Tag x={720} y={960} k={slamS(f, lo)} a="$1" b="PER POUND" col={INK} s={1.0} r={2} /><Ex x={960} y={850} k={popS(f, un)} />
      <Sparkles x={720} y={960} f={f} at={lo} spread={190} n={6} />
    </Ware></Cam> }

// s9 — "But if you're struggling financially, you might only be able to afford the smaller pack."
export const S9: InkShot = ({ f }) => { const a = at('s9'), st = at('s9', 'struggling'), on = at('s9', 'only'), sm = at('s9', 'smaller'), end = at('s10')
  return <Cam x={keyed(f, [[a, 520], [on, 560], [sm, 520]])} y={keyed(f, [[a, 980], [end, 1010]])} z={push(f, a, end, 1.02, 1.12)}>
    <Ware f={f}>
      <g transform="translate(800 1650)"><rect x={-180} y={-60} width={360} height={60} fill={C.wood} {...ink(5)} />{[-120, 0, 120].map((d) => <path key={d} d={`M${d} -58 V-2`} stroke={C.woodD} strokeWidth={5} />)}</g>
      <Sack x={800} y={1590} s={1.3} /><Tag x={800} y={1160} k={popS(f, a)} a="$10" s={0.9} />
      <NoSign x={800} y={1430} r={150} k={popS(f, on)} />
      <Actor look="hero" pose={f < sm ? POSES.hold : POSES.hold} face={f < st ? 'neutral' : f < sm ? 'worried' : 'sad'} x={300} y={1650} s={1.06} f={f} seed={1} lookDir={f < sm ? 1 : 0}
        held={(h) => f < sm ? <Wallet x={mid(h).x} y={mid(h).y + 10} s={0.95} f={f} at={1e9} /> : <Sack x={mid(h).x} y={mid(h).y + 60} s={0.5 * popS(f, sm)} big={false} />} />
      <Moth x={380} y={1270} f={f} at={st} /><Tag x={300} y={820} k={popS(f, sm + 5)} a="$2" b="1 POUND" col={RED} s={0.95} />
    </Ware></Cam> }

// s10 — "You end up paying more for the same amount of food over time.": one pantry, two shelves: same ten pounds, double the bill
export const S10: InkShot = ({ f }) => { const a = at('s10'), mo = at('s10', 'more'), sa = at('s10', 'same'), ti = at('s10', 'time'), end = at('s11'), n = Math.min(10, Math.max(1, Math.floor(lerp(1, 10.9, clamp01((f - a) / (ti - 6 - a))))))
  return <Cam x={540} y={keyed(f, [[a, 960], [end, 985]])} z={push(f, a, end, 1.0, 1.05)}>
    <Wall c="#F3E0C6" c2="#EBD2B0" /><rect x={40} y={500} width={1000} height={700} rx={12} fill={C.woodD} {...ink(6)} />
    {[[64, '#DDF0DF', GREEN], [552, '#FBE3DE', RED]].map(([x, bg, c], i) => <g key={i}><rect x={Number(x)} y={524} width={464} height={652} fill={String(bg)} {...ink(4)} /><rect x={Number(x)} y={524} width={464} height={36} {...ht(0.14)} /><rect x={Number(x)} y={1090} width={464} height={22} fill={C.wood} {...ink(4)} /><rect x={Number(x) + 400} y={526} width={62} height={648} {...ht(0.08)} />{!!c && null}</g>)}
    <Sack x={296} y={1088} s={1.35} />
    <rect x={552} y={820} width={464} height={18} fill={C.wood} {...ink(4)} />
    {many(n).map((i) => { const k = i === n - 1 ? 1 : 1; return <Sack key={i} x={604 + (i % 5) * 90} y={i < 5 ? 1088 : 818} s={0.4 * k} big={false} /> })}
    <Tag x={296} y={640} k={1} a="$10" s={0.95} /><Tag x={784} y={618} k={1 + (f - a) % 5 * 0.004} a={`$${n * 2}`} col={RED} s={f >= ti ? 1.15 : 0.95} r={3} />
    <Pill x={540} y={1172} text="SAME 10 POUNDS" k={popS(f, sa)} cal={false} r={0} />
    <Floor c="#D7A871" c2="#BD8C55" y={1500} /><Frame x={540} y={1330} w={140} h={110} kind={0} /><Plant x={540} y={1590} s={0.8} f={f} c={TEAL} />
    <ellipse cx={540} cy={1700} rx={560} ry={80} fill="#7FA9D9" {...ink(4)} /><ellipse cx={540} cy={1700} rx={490} ry={62} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="24 16" />
    <Actor look="saver" pose={poseAt(f, [[a, 'idle'], [sa, 'thumbs']])} face="grin" x={250} y={1700} s={0.72} f={f} seed={2} lookDir={1} />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [mo, 'shrug'], [ti, 'shock']])} face={f < mo ? 'neutral' : f < ti ? 'worried' : 'shock'} x={830} y={1700} s={0.72} f={f} seed={1} lookDir={-1} /><Ex x={905} y={1172} k={popS(f, mo)} />
  </Cam> }

// s11 — "Then there's credit.": night street; the loan shop's neon flicks on
export const S11: InkShot = ({ f }) => { const a = at('s11'), cr = at('s11', 'credit'), end = at('s12'), on = f >= cr && !(f - cr > 4 && f - cr < 7), g = on ? '#FF6FA0' : '#6B4560'
  return <Cam x={keyed(f, [[a, 540], [end, 560]])} y={1000} z={push(f, a, end, 1.0, 1.1)}>
    <City f={f} sky="#1D2452" sky2="#54498A" night seed={31} />
    <rect x={230} y={640} width={720} height={890} fill="#5B4A78" {...ink(6)} />{many(18).map((r) => <path key={r} d={`M230 ${680 + r * 48} H950`} stroke="#4A3B66" strokeWidth={4} />)}<rect x={210} y={610} width={760} height={44} fill="#7B679C" {...ink(5)} />
    {on && <ellipse cx={590} cy={790} rx={420} ry={170} fill="#FF6FA0" opacity={0.28} />}<rect x={290} y={690} width={600} height={190} rx={24} fill="#2A2342" {...ink(6)} /><rect x={308} y={708} width={564} height={154} rx={16} fill="none" stroke={on ? '#FFE27A' : '#5E5430'} strokeWidth={8} />{T(590, 832, 'CREDIT', 124, g)}
    <rect x={280} y={950} width={360} height={400} fill={on ? '#FFE7A6' : '#8D83A5'} {...ink(5)} /><g transform="translate(460 1120)"><g transform="rotate(-8)"><rect x={-130} y={-82} width={260} height={164} rx={16} fill={BLUE} {...ink(5)} /><rect x={-130} y={-50} width={260} height={30} fill={INK} /><rect x={-104} y={4} width={52} height={38} rx={6} fill={GOLD} {...ink(3)} /><path d="M10 40 H100 M10 18 H70" stroke="#FFFFFF" strokeWidth={8} /></g></g>{T(460, 1310, 'FAST CASH', 54, RED)}
    <rect x={700} y={980} width={190} height={540} fill="#8E5A46" {...ink(5)} /><rect x={724} y={1010} width={142} height={220} fill={on ? '#FFE7A6' : '#8D83A5'} {...ink(4)} /><rect x={738} y={1090} width={114} height={52} rx={6} fill={GREEN} {...ink(4)} />{T(795, 1130, 'OPEN', 38, '#FFFFFF')}<circle cx={722} cy={1290} r={12} fill={GOLD} {...ink(3)} />
    <Road f={f} night /><g><rect x={1010} y={980} width={18} height={560} fill="#30364E" {...ink(4)} /><path d="M1019 984 Q1019 930 960 930" stroke={INK} strokeWidth={13} fill="none" /><path d="M924 930 H990 L976 962 H938Z" fill="#FFE79A" {...ink(4)} /><path d="M930 964 L820 1540 H1080 L980 964Z" fill="#FFE79A" opacity={0.16} /></g>
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [cr, 'idle']])} face={f < cr ? 'neutral' : 'worried'} x={150} y={1640} s={0.98} f={f} seed={1} lookDir={1} />
  </Cam> }

// s12 a — "When an unexpected expense comes up,": a pipe bursts under the saver's sink
export const S12a: InkShot = ({ f }) => { const a = at('s12'), un = at('s12', 'unexpected'), b = at('s12', 'someone'), sh = shake(f, un, 14)
  return <Cam x={keyed(f, [[a, 520], [un, 500], [b, 490]])} y={keyed(f, [[a, 1040], [un, 1160]])} z={keyed(f, [[a, 1.05], [un, 1.24], [b, 1.28]])} sx={sh.x} sy={sh.y}>
    <Kitchen f={f} rich burst={f - un}><Actor look="saver" pose={poseAt(f, [[a, 'idle'], [un, 'shock']])} face={f < un ? 'smile' : 'shock'} x={235} y={1650} s={1.0} f={f} seed={2} lookDir={1} /><Burst x={745} y={850} w={300} text="BURST!" k={popS(f, un + 2) * (f < un + 34 ? 1 : 0)} size={64} /></Kitchen></Cam> }
// s12 b — "someone with savings can pay for it immediately.": the plumber fixes it, the saver pays from the jar, PAID
export const S12b: InkShot = ({ f }) => { const a = at('s12', 'someone'), p = at('s12', 'pay'), im = at('s12', 'immediately'), end = at('s13'), t = prog(f, p, 12), sh = shake(f, im, 10)
  return <Cam x={540} y={keyed(f, [[a, 1010], [end, 1040]])} z={push(f, a, end, 1.03, 1.1)} sx={sh.x} sy={sh.y}>
    <Kitchen f={f} rich burst={f - a + 30} fixed={f >= p}>
      <Jar x={300} y={1092} s={0.82} fill={lerp(0.85, 0.62, t)} />
      <Actor look="saver" pose={poseAt(f, [[a, 'idle'], [p, 'present'], [im, 'thumbs']])} face={f < p ? 'neutral' : 'grin'} x={170} y={1670} s={1.0} f={f} seed={2} lookDir={1} />
      <Actor look="worker" pose={poseAt(f, [[a, 'cash'], [p, 'idle'], [im, 'thumbs']])} face="smile" x={890} y={1670} s={1.0} f={f} seed={5} flip lookDir={1}
        held={(h) => <g transform={`translate(${h.r[0]} ${h.r[1]}) rotate(24)`}>{f < im && <g><rect x={-11} y={-20} width={22} height={150} rx={9} fill="#AEB8C2" {...ink(4)} /><path d="M-34 -20 Q-40 -76 -14 -86 V-52 H14 V-86 Q40 -76 34 -20 Q0 2 -34 -20Z" fill="#AEB8C2" {...ink(4)} /></g>}</g>} />
      {t > 0 && t < 1 && <Bill x={lerp(300, 780, t)} y={1200 - Math.sin(t * Math.PI) * 190} r={t * 40} />}
      <Stamp x={540} y={700} text="$300 PAID" k={slamS(f, im)} size={92} col={GREEN} r={-5} />
    </Kitchen></Cam> }

// s13 a — "But someone without savings": your kitchen, the same leak, and an empty jar
export const S13a: InkShot = ({ f }) => { const a = at('s13'), wo = at('s13', 'without'), b = at('s13', 'might')
  return <Cam x={540} y={keyed(f, [[a, 1080], [b, 1110]])} z={push(f, a, b, 1.08, 1.16)}><Kitchen f={f} rich={false} burst={f - a + 6}>
    <Jar x={310} y={1092} s={0.86} fill={0} />{f >= wo && <g transform={`translate(${310 + (f - wo) * 3} ${860 - (f - wo) * 4})`}><path d={`M0 0 L-30 ${Math.sin(f) * 16 - 14} L-8 8Z M0 0 L30 ${Math.sin(f) * 16 - 14} L8 8Z`} fill="#E3D8C2" {...ink(3)} /><ellipse rx={6} ry={13} fill="#8C7B66" {...ink(2)} /></g>}
    <Actor look="hero" pose={poseAt(f, [[a, 'shock'], [wo, 'shrug']])} face={f < wo ? 'shock' : 'worried'} x={880} y={1660} s={1.0} f={f} seed={1} lookDir={-1} /></Kitchen></Cam> }

// s13 b — "might have to rely on high-interest debt,": across the loan counter
export const S13b: InkShot = ({ f }) => { const a = at('s13', 'might'), re = at('s13', 'rely'), hi = at('s13', 'high-interest'), b = at('s13', 'meaning'), sh = shake(f, hi, 9)
  return <Cam x={540} y={keyed(f, [[a, 970], [b, 1000]])} z={push(f, a, b, 1.0, 1.08)} sx={sh.x} sy={sh.y}>
    <Wall c="#E8D3E0" c2="#DEC2D3" /><rect x={90} y={490} width={900} height={150} rx={16} fill={RED} {...ink(6)} />{T(540, 598, 'HIGH-INTEREST LOANS', 88, '#FFFFFF')}
    
    <rect x={320} y={690} width={760} height={560} fill="#CFE9EE" {...ink(5)} />{[500, 700, 900].map((x) => <path key={x} d={`M${x} 690 V1250`} stroke={INK} strokeWidth={7} />)}<path d="M350 710 L450 710 L350 960Z M620 710 L690 710 L560 1040Z" fill="#FFFFFF" opacity={0.6} />
    <g>{[0, 1].map((r) => <g key={r}><rect x={860} y={860 + r * 150} width={210} height={14} fill={C.woodD} {...ink(3)} />{[0, 1, 2, 3].map((i) => <rect key={i} x={872 + i * 46} y={780 + r * 150} width={36} height={80} fill={[BLUE, GOLD, GREEN, RED][(i + r) % 4]} {...ink(3)} />)}</g>)}</g>
    <Actor look="buyer" pose={poseAt(f, [[a, 'idle'], [re, 'present']])} face="smug" x={690} y={1500} s={0.96} f={f} seed={6} flip lookDir={1} />
    <Floor c="#D9CBD6" c2="#B79CB0" check />
    <rect x={400} y={1250} width={900} height={360} fill="#8E5A78" {...ink(5)} />{[430, 650, 870].map((x) => <rect key={x} x={x} y={1296} width={196} height={280} rx={8} fill="#A66F90" {...ink(4)} />)}<rect x={376} y={1222} width={940} height={38} rx={8} fill={C.wood} {...ink(5)} />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [re, 'hold']])} face="worried" x={220} y={1670} s={1.04} f={f} seed={1} lookDir={1} held={(h) => f >= re + 6 ? <Bill x={mid(h).x} y={mid(h).y - 8} s={0.95} /> : null} />
    <g transform={`translate(955 1130) scale(${popS(f, re)})`}><rect x={-96} y={-86} width={192} height={176} rx={8} fill="#FFFFFF" {...ink(5)} />{T(0, -36, 'LOAN', 52)}{[0, 1, 2].map((i) => <rect key={i} x={-70} y={-12 + i * 22} width={i === 2 ? 80 : 140} height={8} rx={4} fill="#C9C6BB" />)}<path d="M-60 72 q20 -26 40 0 q20 18 44 -8" stroke={BLUE} strokeWidth={5} fill="none" /></g>
    <Burst x={226} y={795} w={290} text="+ INTEREST" k={popS(f, hi)} size={46} r={-7} />
  </Cam> }

// s13 c — "meaning they pay extra just because they couldn't afford the expense upfront.": both bills on a fridge door
export const S13c: InkShot = ({ f }) => { const a = at('s13', 'meaning'), ex = at('s13', 'extra'), be = at('s13', 'because'), end = at('s14'), n = Math.round(lerp(300, 420, prog(f, ex, 16))), sh = shake(f, ex + 14, 9)
  return <Cam x={keyed(f, [[a, 540], [ex, 580], [end, 540]])} y={keyed(f, [[a, 970], [ex, 1000], [end, 985]])} z={keyed(f, [[a, 1.0], [ex, 1.09], [be, 1.06], [end, 1.02]])} sx={sh.x} sy={sh.y}>
    <Wall c="#EFE2C6" c2="#E0CDA6" kind="tile" />
    <rect x={30} y={440} width={1020} height={1300} rx={40} fill="#DCE6EA" {...ink(7)} /><rect x={930} y={446} width={116} height={1288} rx={34} {...ht(0.12)} /><path d="M30 1380 H1050" stroke={INK} strokeWidth={8} /><rect x={62} y={1050} width={26} height={270} rx={13} fill="#A9B5BC" {...ink(5)} /><rect x={62} y={1430} width={26} height={170} rx={13} fill="#A9B5BC" {...ink(5)} />
    <Quote x={320} y={890} k={1} title="THEIR BILL" rows={[['Pipe repair', '$300'], ['Interest', '$0']]} total="$300" s={1.0} r={-3} col={GREEN} />
    <Quote x={760} y={890} k={popS(f, a + 3)} title="YOUR BILL" rows={[['Pipe repair', '$300'], ['Interest', f < ex ? '...' : `$${n - 300}`]]} total={`$${n}`} s={1.0} r={3} />
    {[[320, 664, GOLD], [760, 664, BLUE]].map(([x, y, c], i) => <g key={i}><circle cx={Number(x)} cy={Number(y)} r={22} fill={String(c)} {...ink(4)} /><circle cx={Number(x) - 6} cy={Number(y) - 7} r={6} fill="#FFFFFF" /></g>)}
    <Stamp x={540} y={1190} text="SAME PIPE" k={slamS(f, be)} size={76} r={-4} col={BLUE} /><Slam x={770} y={600} text="+$120" k={slamS(f, ex + 10)} size={104} />
    <Ex x={935} y={1190} k={popS(f, ex)} />
    <g transform="translate(270 1530)"><rect x={-110} y={-92} width={220} height={170} fill="#FFF3A6" {...ink(4)} transform="rotate(-4)" />{T(0, -18, 'CALL', 46)}{T(0, 40, 'PLUMBER', 46)}<circle cx={0} cy={-84} r={16} fill={RED} {...ink(3)} /></g>
    <Frame x={560} y={1540} w={200} h={160} kind={1} r={3} /><g transform="translate(850 1540)"><path d="M-70 60 V-40 L0 -90 L70 -40 V60Z" fill={RED} {...ink(4)} /><rect x={-22} y={0} width={44} height={60} fill="#FFFFFF" {...ink(3)} /><path d="M-90 -28 L0 -96 L90 -28" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" /></g>
    <Floor c="#E2D2AC" c2="#C7A878" y={1790} check />
  </Cam> }
void Prod; void Win; void Mark; void hash; void PC; void Coin; void Shelves; void FEET
