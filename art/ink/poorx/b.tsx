// "Why Being Poor Is Expensive" — shots s14–s25 (the car, the loop, what money buys)
import React from 'react'
import { Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, ht, Slam, Stamp, Burst, Pill, Sparkles, NoSign, popS, slamS, shake, keyed, clamp01, hash, lerp, easeOut, prog } from '../kit'
import { POSES, walkPose, poseAt } from '../you'
import { Actor } from '../cast'
import { Wallet, Tree, Calendar, FlyPage } from '../props'
import { at } from './cue'
import { T, Wall, Floor, Lamp, Plant, Frame, WallClock, Tag, Ex, Jar, Coin, City, Road, Garage, MyCar, Quote, Puff, Moth, FEET, GREEN, BLUE, GOLD, TEAL, many } from './sets'

const push = (f: number, a: number, b: number, z0 = 1, z1 = 1.06) => keyed(f, [[a, z0], [b, z1]])
const mid = (h: { l: [number, number]; r: [number, number] }) => ({ x: (h.l[0] + h.r[0]) / 2, y: Math.max(h.l[1], h.r[1]) })

// ---------- country road (s14, s15a): the same drive, so the breakdown lands in the same place
const Drive: React.FC<{ f: number; roll: number; children?: React.ReactNode }> = ({ f, roll, children }) => <g>
  <City f={f} sky="#FFC58F" sky2="#FFF0CC" y={1180} seed={41} />
  <path d="M-300 1190 Q60 1070 460 1150 T1400 1110 V1500 H-300Z" fill="#B5D983" {...ink(4)} /><path d="M-300 1270 Q300 1190 700 1250 T1400 1220 V1560 H-300Z" fill={C.grass} {...ink(4)} />
  {many(7).map((i) => { const x = ((i * 260 - roll * 0.6) % 1820 + 1820) % 1820 - 320; return i % 3 === 2 ? <g key={i} transform={`translate(${x} 1420)`}><path d="M-90 0 V-90 L0 -156 L90 -90 V0Z" fill="#D9604A" {...ink(4)} /><path d="M-108 -82 L0 -164 L108 -82" stroke={INK} strokeWidth={12} fill="none" /><rect x={-28} y={-66} width={56} height={66} fill="#FFFFFF" {...ink(4)} /><path d="M-28 -66 L28 0 M28 -66 L-28 0" stroke={INK} strokeWidth={4} /></g> : <Tree key={i} x={x} y={1430} s={0.62} f={f} /> })}
  {many(12).map((i) => { const x = ((i * 150 - roll) % 1800 + 1800) % 1800 - 320; return <g key={i}><rect x={x} y={1440} width={18} height={86} fill="#FFFFFF" {...ink(4)} /><rect x={x - 66} y={1458} width={152} height={18} fill="#FFFFFF" {...ink(4)} /></g> })}
  <Road f={f} y={1510} roll={roll} />{children}</g>
// s14 — "And it doesn't stop there.": your old car rattles along, smoke trailing
export const S14: InkShot = ({ f }) => { const a = at('s14'), st = at('s14', 'stop'), end = at('s15'), roll = (f - a) * 15, b = Math.sin(f * 1.3) * 5
  return <Cam x={540} y={1090} z={push(f, a, end, 1.03, 1.12)}><Drive f={f} roll={roll}>
    <Puff x={200} y={1630} f={f} c={f < st ? '#E6E9EC' : '#A6A9AF'} s={0.9} />
    <g transform={`translate(0 ${b})`}><MyCar x={560} y={1740} s={1.18} spin={roll * 2} /><clipPath id="px-cab"><path d="M508 1459 H611 L680 1540 H508Z" /></clipPath><g clipPath="url(#px-cab)"><Actor look="hero" pose={POSES.idle} face="worried" x={570} y={1766} s={0.47} f={f} seed={1} lookDir={1} /></g><path d="M536 1466 L520 1532" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} /></g>
    {f >= st && many(3).map((i) => <path key={i} d={`M${330 + i * 40} ${1380 - i * 14} l-26 -34`} stroke={INK} strokeWidth={9} strokeLinecap="round" />)}</Drive></Cam> }
// s15 a — "If your car breaks down": steam, hood up, roadside
export const S15a: InkShot = ({ f }) => { const a = at('s15'), br = at('s15', 'breaks'), b = at('s15', 'and'), r0 = (at('s15') - at('s14')) * 15, roll = r0 + Math.min(f - a, br - a) * 8, h = easeOut((f - br) / 9), sh = shake(f, br, 16)
  return <Cam x={keyed(f, [[a, 540], [br, 600]])} y={1080} z={push(f, a, b, 1.05, 1.15)} sx={sh.x} sy={sh.y}><Drive f={f} roll={roll}>
    <MyCar x={440} y={1740} s={1.12} spin={roll * 2} hood={h} />{f >= br && <Puff x={680} y={1540} f={f - br} n={6} s={1.25} />}
    {f >= br && <Actor look="hero" pose={POSES.shock} face="shock" x={890} y={1770} s={0.98} f={f} seed={1} lookDir={-1} />}<Burst x={360} y={1190} w={330} text="CLUNK!" k={popS(f, br)} size={66} /></Drive></Cam> }
// s15 b — "and you can't afford to fix it properly,": the garage quote, your pockets are empty
export const S15b: InkShot = ({ f }) => { const a = at('s15', 'and'), af = at('s15', 'afford'), b = at('s15', 'you', 2)
  return <Cam x={540} y={keyed(f, [[a, 1000], [b, 1030]])} z={push(f, a, b, 1.0, 1.08)}><Garage f={f}>
    <Actor look="worker" pose={POSES.idle} face="neutral" x={850} y={1650} s={1.02} f={f} seed={5} lookDir={-1} />
    <Quote x={555} y={900} k={popS(f, a)} title="BRAKE PADS" rows={[['Parts', '$90'], ['Labor', '$60']]} total="$150" s={0.92} /><Ex x={555} y={1150} k={popS(f, a + 6)} />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [af, 'hold']])} face="worried" x={250} y={1660} s={1.02} f={f} seed={1} lookDir={1} held={(h) => f >= af ? <Wallet x={mid(h).x} y={mid(h).y + 8} s={0.8} f={f} at={1e9} /> : null} />
  </Garage></Cam> }
// s15 c — "you might delay the repair.": your driveway, tape on the car, pages fly off the calendar
export const S15c: InkShot = ({ f }) => { const a = at('s15', 'you', 2), de = at('s15', 'delay'), end = at('s16')
  return <Cam x={540} y={keyed(f, [[a, 1060], [end, 1090]])} z={push(f, a, end, 1.0, 1.04)}>
    <City f={f} sky="#CFE3F2" sky2="#F7F1DC" seed={52} y={1100} />
    <rect x={-120} y={740} width={860} height={760} fill="#F1D7A6" {...ink(6)} />{many(15).map((i) => <path key={i} d={`M-120 ${790 + i * 48} H740`} stroke="#DCBC82" strokeWidth={4} />)}<path d="M-190 750 L60 560 H620 L800 750Z" fill="#8A6A9E" {...ink(6)} />{[0, 1, 2].map((r) => <path key={r} d={`M${-130 + r * 62} ${704 - r * 46} H${756 - r * 44}`} stroke="#6E5282" strokeWidth={5} />)}
    <rect x={80} y={960} width={560} height={540} fill="#FFFFFF" {...ink(5)} />{many(4).map((r) => many(4).map((c) => <rect key={`${r}${c}`} x={98 + c * 134} y={980 + r * 128} width={120} height={112} fill="#EEF1F3" {...ink(3)} />))}
    <g transform="translate(-20 1130)"><rect x={-52} y={-80} width={104} height={140} fill="#FFE79A" {...ink(4)} /><path d="M0 -80 V60 M-52 -10 H52" stroke={INK} strokeWidth={5} /></g>
    <Tree x={990} y={1500} s={0.95} f={f} /><rect x={-300} y={1490} width={1700} height={40} fill={C.grass} {...ink(4)} /><rect x={-300} y={1524} width={1700} height={800} fill="#CFCBC0" {...ink(4)} />{many(10).map((i) => <path key={i} d={`M${540 + (i - 5) * 170} 1526 L${540 + (i - 5) * 280} 2200`} stroke="#B9B4A6" strokeWidth={5} />)}<rect x={-300} y={1770} width={1700} height={400} {...ht(0.07)} />
    <MyCar x={390} y={1700} s={1.1} hood={0} tape={f >= de} />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [de, 'shrug']])} face={f < de ? 'neutral' : 'smile'} x={850} y={1770} s={0.92} f={f} seed={1} lookDir={-1} />
    <Calendar x={600} y={862} s={0.74} top="FIX CAR" big={f < de ? 'MAY' : f < de + 9 ? 'JUN' : f < de + 18 ? 'JUL' : 'LATER'} />{[0, 9, 18].map((d, i) => { const t = (f - de - d) / 20; return t > 0 && t < 1 ? <FlyPage key={i} x={690 + t * 330} y={820 - Math.sin(t * 3) * 90} r={t * 160} s={0.62 * (1 - t * 0.3)} /> : null })}
  </Cam> }
// s16 a — "Eventually, a small problem": the brake up close: the pad grinds away to nothing and sparks fly
export const S16a: InkShot = ({ f }) => { const a = at('s16'), sm = at('s16', 'small'), b = at('s16', 'can'), w = clamp01((f - a) / (b - a)), pad = lerp(62, 10, w), rot = f * 9
  return <Cam x={keyed(f, [[a, 540], [b, 610]])} y={keyed(f, [[a, 1050], [b, 1010]])} z={push(f, a, b, 1.0, 1.16)}>
    <Wall c="#C6D2DA" c2="#B7C5CF" kind="tile" /><path d="M-300 430 H1400 V820 Q1010 640 540 640 Q70 640 -300 820Z" fill="#E9A23B" {...ink(8)} /><path d="M-300 700 Q80 560 540 560 Q1000 560 1400 700" stroke="#FFFFFF" strokeWidth={12} opacity={0.5} fill="none" />
    <path d="M-300 820 Q70 640 540 640 Q1010 640 1400 820 V940 Q1010 720 540 720 Q70 720 -300 940Z" fill="#3A3D45" {...ink(5)} />
    <circle cx={540} cy={1170} r={430} fill="#2A2D33" {...ink(8)} />{many(28).map((i) => <rect key={i} x={-17} y={-428} width={34} height={36} fill="#454A53" {...ink(3)} transform={`translate(540 1170) rotate(${i * 12.86 + rot})`} />)}
    <circle cx={540} cy={1170} r={352} fill="#59606B" {...ink(5)} /><g transform={`translate(540 1170) rotate(${rot})`}><circle r={292} fill="#C9D0D7" {...ink(6)} />{w > 0.4 && [248, 226, 204].map((r, i) => <circle key={r} r={r} fill="none" stroke={i === 1 ? '#8A5442' : '#8D969F'} strokeWidth={(w - 0.4) * 18} strokeDasharray="220 30 90 24" />)}{many(18).map((i) => <circle key={i} cx={Math.cos(i * 0.349) * 170} cy={Math.sin(i * 0.349) * 170} r={9} fill="#59606B" />)}<circle r={112} fill="#8D969F" {...ink(6)} />{many(5).map((i) => <circle key={i} cx={Math.cos(i * 1.257) * 70} cy={Math.sin(i * 1.257) * 70} r={17} fill={GOLD} {...ink(4)} />)}<circle r={28} fill="#59606B" {...ink(4)} /></g>
    <g><path d="M690 930 Q850 1000 870 1170 Q850 1340 690 1410 L748 1476 Q960 1370 968 1170 Q960 970 748 864Z" fill={RED} {...ink(7)} /><path d="M880 1000 Q930 1080 930 1170 Q930 1270 880 1340" {...ink(4)} fill="none" /><path d={`M${806 - pad} 1070 H806 V1270 H${806 - pad}Z`} fill={w < 0.6 ? GOLD : '#C9622E'} {...ink(5)} /></g>
    {f >= sm && many(9).map((i) => { const t = ((f * 2 + i * 7) % 24) / 24, g = -1.9 - hash(i) * 1.1; return <path key={i} d={`M${742 + Math.cos(g) * t * 150} ${1130 + Math.sin(g) * t * 150} l${Math.cos(g) * 34} ${Math.sin(g) * 34}`} stroke={i % 2 ? GOLD : '#FFF1A8'} strokeWidth={10 * (1 - t) + 2} strokeLinecap="round" /> })}
    <Tag x={345} y={760} k={popS(f, sm)} a="$150" b="SMALL PROBLEM" col={GOLD} s={1.0} />
    <Floor c="#8D949D" c2="#79808A" y={1620} skirt="#5E656E" />
  </Cam> }
// s16 b — "can become a much bigger and more expensive one.": on the lift, the wheel falls off, the quote jumps
export const S16b: InkShot = ({ f }) => { const a = at('s16', 'can'), bi = at('s16', 'bigger'), ex = at('s16', 'expensive'), end = at('s17'), off = easeOut((f - bi) / 12), sh = shake(f, bi + 9, 14), s2 = shake(f, ex, 14)
  return <Cam x={540} y={keyed(f, [[a, 1040], [end, 1000]])} z={push(f, a, end, 1.0, 1.07)} sx={sh.x + s2.x} sy={sh.y + s2.y}>
    <Garage f={f} lift={1} car={<g><MyCar x={500} y={1194} s={0.95} />{off > 0 && <g><circle cx={681} cy={1150} r={60} fill="#59606B" {...ink(5)} /><circle cx={681} cy={1150} r={40} fill="#A9785E" {...ink(4)} /><path d="M656 1132 l50 36 M664 1172 l34 -44" stroke={INK} strokeWidth={5} /></g>}</g>}>
      {off > 0 && <g transform={`translate(${681 + off * 75} ${1150 + off * 440}) rotate(${off * 150})`}><circle r={58} fill="#2A2D33" {...ink(5)} /><circle r={32} fill="#C9CFD6" {...ink(3)} />{[0, 72, 144, 216, 288].map((g) => <path key={g} d="M0 -8 V-28" stroke={INK} strokeWidth={6} transform={`rotate(${g})`} />)}</g>}
      <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [bi, 'shock']])} face={f < bi ? 'worried' : 'shock'} x={290} y={1690} s={0.72} f={f} seed={1} lookDir={1} />
      <Actor look="worker" pose={poseAt(f, [[a, 'idle'], [ex, 'idle']])} face="neutral" x={560} y={1690} s={0.72} f={f} seed={5} />
      <Slam x={540} y={800} text={`$${Math.round(lerp(150, 900, prog(f, bi, Math.max(8, ex - bi))))}`} k={f < bi ? popS(f, a) * 0.6 : keyed(f, [[bi, 0.6], [ex, 1.05]])} size={210} /><Pill x={540} y={880} text="PADS + DISCS" k={popS(f, ex)} cal={false} r={-2} /><Ex x={905} y={960} k={popS(f, ex)} />
    </Garage></Cam> }

// s17 — "This creates a vicious cycle.": a fairground wheel you can only run in
export const S17: InkShot = ({ f }) => { const a = at('s17'), v = at('s17', 'vicious'), end = at('s18'), rot = (f - a) * (f < v ? 2 : 3.2), R = 400, cx = 540, cy = 1130
  const seg = ['LESS MONEY', 'COSTS MORE', 'SAVE LESS']
  return <Cam x={540} y={keyed(f, [[a, 1010], [end, 1040]])} z={push(f, a, end, 0.98, 1.07)}>
    <City f={f} sky="#5B4B9A" sky2="#FFB38A" seed={61} y={1260} /><path d="M-300 1270 H1400 V2200 H-300Z" fill="#7FB765" {...ink(4)} />
    {[[40, RED], [1040, BLUE]].map(([x, c]) => <g key={Number(x)} transform={`translate(${x} 1420)`}><rect x={-120} y={-200} width={240} height={200} fill="#FFF4DC" {...ink(5)} />{many(5).map((i) => <rect key={i} x={-120 + i * 48} y={-200} width={24} height={200} fill={String(c)} />)}<path d="M-150 -196 L0 -350 L150 -196Z" fill={String(c)} {...ink(5)} /><path d="M-60 -196 L0 -350 L60 -196Z" fill="#FFF4DC" {...ink(3)} /><path d={`M0 -350 V-400 L${44 + Math.sin(f / 5) * 5} -384 L0 -368`} fill={GOLD} {...ink(4)} /></g>)}
    {many(17).map((i) => { const x = -60 + i * 75, y = 560 + Math.sin(i / 16 * Math.PI) * 60; return <g key={i}><path d={`M${x} ${y} L${x + 75} ${560 + Math.sin((i + 1) / 16 * Math.PI) * 60}`} stroke={INK} strokeWidth={4} /><circle cx={x} cy={y + 16} r={14} fill={(i + Math.floor(f / 6)) % 2 ? '#FFE79A' : '#FF9E7A'} {...ink(3)} /></g> })}
    <rect x={-300} y={1600} width={1700} height={600} fill="#D9BE8C" {...ink(5)} />{many(24).map((i) => <circle key={i} cx={-60 + (i * 97) % 1240} cy={1660 + (i * 53) % 240} r={5} fill="#B99A66" />)}
    <path d={`M${cx} ${cy} L250 1650 M${cx} ${cy} L830 1650`} stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d={`M${cx} ${cy} L250 1650 M${cx} ${cy} L830 1650`} stroke={BLUE} strokeWidth={32} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={R} fill="#FFF4DC" opacity={0.45} /><g transform={`translate(${cx} ${cy}) rotate(${rot})`}>{many(12).map((i) => <path key={i} d={`M0 0 L${Math.cos(i * 0.5236) * R} ${Math.sin(i * 0.5236) * R}`} stroke={INK} strokeWidth={5} opacity={0.55} />)}</g>
    <circle cx={cx} cy={cy} r={R + 28} fill="none" stroke={INK} strokeWidth={96} /><circle cx={cx} cy={cy} r={R + 28} fill="none" stroke={RED} strokeWidth={84} />
    <defs><path id="px-rim" d={`M${cx} ${cy + R + 14} A${R + 14} ${R + 14} 0 1 1 ${cx + 1} ${cy + R + 14}`} /></defs>
    <g transform={`rotate(${rot} ${cx} ${cy})`}>{seg.map((s, i) => <text key={s} fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: 62, letterSpacing: 3 }}><textPath href="#px-rim" startOffset={`${i * 33.33 + 5}%`}>{s} ➜</textPath></text>)}</g>
    <circle cx={cx} cy={cy - 60} r={0} /><Actor look="hero" pose={walkPose(f * 2)} face="worried" x={cx} y={cy + R - 16} s={0.92} f={f} seed={1} lookDir={1} />
    {[0, 1, 2].map((i) => { const t = ((f + i * 9) % 27) / 27; return <path key={i} d={`M${cx - 120 - t * 60} ${880 + i * 40 - t * 40} q-10 20 0 28 q12 -8 0 -28`} fill="#7CC8F0" {...ink(3)} opacity={1 - t} /> })}
  </Cam> }

// ---------- the fork: s18 = smooth road behind a pay-upfront gate, s19 = the bumpy road with little tolls
export const S18: InkShot = ({ f }) => { const a = at('s18'), mo = at('s18', 'money'), ch = at('s18', 'cheaper'), end = at('s19'), bar = lerp(-62, 0, easeOut((f - mo) / 8)), signs = ['BIG PACK', 'PAY CASH', 'FIX IT NOW']
  return <Cam x={keyed(f, [[a, 520], [ch, 545]])} y={keyed(f, [[a, 1020], [end, 1000]])} z={push(f, a, end, 1.02, 1.09)}>
    <City f={f} sky="#A9DDF0" sky2="#FFF3D2" seed={71} y={1130} /><path d="M-300 1120 H1400 V2200 H-300Z" fill={C.grass} {...ink(4)} />
    <path d="M560 1120 H760 L1400 1900 V2200 H-300 V1760Z" fill="#646C74" {...ink(5)} /><path d="M640 1130 L560 1900" stroke={C.roadLine} strokeWidth={16} strokeDasharray="70 46" /><path d="M560 1120 L-300 1760 M760 1120 L1400 1900" stroke="#FFFFFF" strokeWidth={12} />
    {many(5).map((i) => <Tree key={i} x={i < 2 ? 40 + i * 250 : 830 + (i - 2) * 130} y={1190 + (i % 2) * 20} s={0.46} f={f} />)}
    {signs.map((s, i) => { const x = [225, 540, 855][i], k = popS(f, ch + i * 7); return <g key={s} transform={`translate(${x} 0)`}><rect x={-9} y={760} width={18} height={400} fill="#8D969F" {...ink(4)} /><g transform={`translate(0 740) scale(${0.94 + 0.05 * Math.sin(Math.min(1, k) * Math.PI)})`}><rect x={-158} y={-62} width={316} height={124} rx={14} fill={GREEN} {...ink(5)} /><rect x={-147} y={-51} width={294} height={102} rx={8} fill="none" stroke="#FFFFFF" strokeWidth={4} /><g transform={`scale(${k})`}>{T(0, 20, s, 56, '#FFFFFF')}</g></g></g> })}
    {/* # booth + barrier */}
    <g transform="translate(-52 0)"><rect x={850} y={1220} width={250} height={400} fill="#F4F2EA" {...ink(6)} /><rect x={820} y={1180} width={310} height={52} rx={8} fill={RED} {...ink(5)} /><rect x={876} y={1260} width={198} height={150} fill={C.glass} {...ink(5)} /><path d="M890 1270 h50 l-40 120Z" fill="#FFFFFF" opacity={0.6} /><rect x={866} y={1440} width={220} height={150} rx={8} fill={GOLD} {...ink(4)} />{T(976, 1504, 'PAY', 52)}{T(976, 1564, 'UPFRONT', 46)}</g>
    <g transform={`translate(798 1480) rotate(${-bar})`}><rect x={-600} y={-22} width={620} height={44} rx={10} fill="#FFFFFF" {...ink(5)} />{many(6).map((i) => <path key={i} d={`M${-585 + i * 104} 20 l34 -40 h40 l-34 40Z`} fill={RED} />)}</g>
    <Actor look="hero" pose={poseAt(f, [[a, 'hold'], [ch, 'shrug']])} face={f < mo ? 'neutral' : 'worried'} x={370} y={1800} s={1.0} f={f} seed={1} lookDir={1} held={(h) => f < ch ? <g><Coin x={mid(h).x - 24} y={mid(h).y - 14} /><Coin x={mid(h).x + 30} y={mid(h).y - 14} /></g> : null} />
  </Cam> }
export const S19: InkShot = ({ f }) => { const a = at('s19'), ex = at('s19', 'expensive'), sh2 = at('s19', 'short-term'), ch = at('s19', 'choices'), end = at('s20'), p = clamp01((f - a) / (end - 6 - a)), x = lerp(60, 850, p), y = 1590 + Math.sin(x / 48) * 16, tolls: [string, number, number][] = [['SMALL PACK', 240, ex], ['LOAN', 555, sh2], ['FIX LATER', 870, ch]]
  return <Cam x={keyed(f, [[a, 510], [end, 570]])} y={1010} z={push(f, a, end, 1.0, 1.06)}>
    <City f={f} sky="#C9C2DA" sky2="#F5DDBE" seed={82} y={1120} /><path d="M-300 1150 Q100 1050 540 1120 T1400 1090 V2200 H-300Z" fill="#B7B26C" {...ink(4)} /><path d="M-300 1330 Q300 1260 800 1320 T1400 1290 V2200 H-300Z" fill="#9FA45E" {...ink(4)} />
    {many(8).map((i) => <g key={i} transform={`translate(${-30 + i * 160} ${1310 + (i % 3) * 26})`}><path d="M0 0 V-120 M0 -60 L-38 -104 M0 -84 L34 -128" stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d="M0 0 V-120 M0 -60 L-38 -104 M0 -84 L34 -128" stroke="#8C6A48" strokeWidth={6} strokeLinecap="round" /></g>)}
    <path d={`M-300 1600 ${many(28).map((i) => `Q${-270 + i * 62} ${1570 + (i % 2) * 44} ${-238 + i * 62} 1600`).join(' ')} V2200 H-300Z`} fill="#A87B52" {...ink(6)} />{many(26).map((i) => <ellipse key={i} cx={-60 + (i * 131) % 1260} cy={1680 + (i * 67) % 230} rx={20 + hash(i) * 22} ry={10 + hash(i + 2) * 8} fill={i % 2 ? '#8E6540' : '#C39A70'} {...ink(3)} />)}
    {tolls.map(([s, tx, t]) => <g key={s} transform={`translate(${tx} 1560)`}><rect x={-12} y={-620} width={24} height={620} fill={C.woodD} {...ink(5)} /><g transform="translate(0 -690)"><rect x={-148} y={-104} width={296} height={196} rx={14} fill={RED} {...ink(6)} /><rect x={-134} y={-90} width={268} height={168} rx={8} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.55} /><g transform={`scale(${popS(f, t - 3)})`}>{T(0, -30, s, 54, '#FFFFFF')}<rect x={-120} y={0} width={240} height={68} rx={8} fill="#FFFFFF" {...ink(4)} />{T(0, 53, 'COSTS MORE', 44, RED)}</g></g></g>)}
    <Actor look="hero" pose={walkPose(f)} face="worried" x={x} y={y + 40} s={0.88} f={f} seed={1} lookDir={1} />
    {tolls.map(([s, tx, t]) => { const k = (f - t) / 18; return k > 0 && k < 1 ? <Coin key={s} x={lerp(x, tx, k)} y={lerp(1300, 930, k)} r={32} o={1 - k * 0.3} /> : null })}
  </Cam> }

// s20 — "And those extra costs make it even harder to save money and get ahead.": climbing an escalator that runs down
export const S20: InkShot = ({ f }) => { const a = at('s20'), co = at('s20', 'costs'), ha = at('s20', 'harder'), sv = at('s20', 'save'), ah = at('s20', 'ahead'), end = at('s21')
  const p = keyed(f, [[a, 0.12], [co, 0.3], [ha, 0.2], [sv, 0.4], [ah, 0.24], [end, 0.16]]), X = (t: number) => lerp(60, 860, t), Y = (t: number) => lerp(1660, 960, t), run = ((f - a) * 0.012) % (1 / 13), hx = X(p), hy = Y(p)
  return <Cam x={keyed(f, [[a, 500], [ah, 560]])} y={keyed(f, [[a, 1060], [ah, 1000]])} z={push(f, a, end, 1.0, 1.06)}>
    <Wall c="#DCEBEA" c2="#C6DBDA" kind="tile" /><path d="M-300 470 H1400" stroke={INK} strokeWidth={8} />{[60, 420, 780].map((x) => <g key={x}><rect x={x} y={474} width={250} height={36} rx={8} fill="#FFF7D2" {...ink(4)} /></g>)}
    {[[180, 'BILLS', RED], [440, 'RENT', BLUE]].map(([x, w, c], i) => <g key={i} transform={`translate(${Number(x)} 740)`}><rect x={-100} y={-130} width={200} height={260} fill="#FFFFFF" {...ink(5)} /><rect x={-86} y={-116} width={172} height={232} fill={String(c)} {...ink(3)} />{T(0, 0, String(w), 60, '#FFFFFF')}<path d="M0 26 V76 M-24 54 L0 82 L24 54" stroke="#FFFFFF" strokeWidth={13} fill="none" strokeLinecap="round" /></g>)}
    <rect x={820} y={960} width={580} height={1200} fill="#9FB3B8" {...ink(6)} />{many(9).map((i) => <path key={i} d={`M820 ${1030 + i * 70} H1400`} stroke="#839AA0" strokeWidth={5} />)}<rect x={800} y={934} width={600} height={34} fill={GREEN} {...ink(5)} />
    <g transform="translate(925 650)"><rect x={-112} y={-72} width={224} height={134} rx={14} fill={GREEN} {...ink(6)} />{T(0, 20, 'AHEAD', 74, '#FFFFFF')}</g><Jar x={930} y={932} s={0.86} fill={keyed(f, [[a, 0.5], [end, 0.12]])} />
    <path d="M0 1700 L830 966 V1130 L190 1700Z" fill="#6E7C86" {...ink(6)} />
    {many(14).map((i) => { const t = i / 13 - run; if (t < 0 || t > 0.98) return null; return <g key={i}><path d={`M${X(t) - 32} ${Y(t) + 6} h66 v58 h-66Z`} fill="#B9C4CB" {...ink(4)} /><path d={`M${X(t) - 26} ${Y(t) + 13} h54`} stroke={GOLD} strokeWidth={7} /></g> })}
    <Floor c="#E9E2D2" c2="#C9A98B" y={1700} check />
    <g transform="translate(668 1712)"><rect x={-76} y={-290} width={152} height={290} rx={10} fill={BLUE} {...ink(5)} /><rect x={-56} y={-268} width={112} height={84} rx={6} fill="#BFF0E4" {...ink(4)} />{T(0, -212, 'TICKETS', 28)}{many(6).map((i) => <rect key={i} x={-50 + (i % 3) * 36} y={-168 + Math.floor(i / 3) * 34} width={28} height={24} rx={4} fill="#FFFFFF" {...ink(2)} />)}<rect x={-44} y={-84} width={88} height={22} rx={5} fill={INK} /><rect x={36} y={-288} width={38} height={286} {...ht(0.18)} /></g><Plant x={960} y={1770} s={0.95} c={RED} f={f} />
    <Actor look="hero" pose={walkPose(f * 1.7)} face={f < ha ? 'worried' : 'sad'} x={hx} y={hy + 10} s={0.84} f={f} seed={1} lookDir={1} />
    <path d="M-60 1520 L800 760" stroke={INK} strokeWidth={34} strokeLinecap="round" transform="translate(60 250)" /><path d="M-60 1520 L800 760" stroke="#3C444C" strokeWidth={22} strokeLinecap="round" transform="translate(60 250)" />
    {many(5).map((i) => { const t = ((f - co + i * 11) % 55) / 55; return f >= co ? <Coin key={i} x={hx - 40 - t * 250} y={hy - 250 + t * t * 520 - t * 130} r={25} o={1 - Math.max(0, t - 0.8) * 5} /> : null })}
    <Burst x={330} y={1010} w={0.01} text="" k={0} />
  </Cam> }

// s21 — "Economists sometimes call this the poverty premium.": a lecture hall, two bars on the board, the name slams on
export const S21: InkShot = ({ f }) => { const a = at('s21'), ca = at('s21', 'call'), po = at('s21', 'poverty'), pr = at('s21', 'premium'), end = at('s22'), sh = shake(f, pr, 12), g = prog(f, a + 6, 22)
  return <Cam x={540} y={keyed(f, [[a, 990], [end, 960]])} z={push(f, a, end, 1.0, 1.08)} sx={sh.x} sy={sh.y}>
    <Wall c="#E7D2B0" c2="#CFAE7E" kind="panel" /><rect x={-300} y={1130} width={1700} height={26} fill={C.woodD} {...ink(4)} />
    <rect x={70} y={500} width={940} height={590} rx={10} fill={C.woodD} {...ink(6)} /><rect x={96} y={526} width={888} height={538} fill="#2F5E50" {...ink(4)} /><path d="M140 560 q200 40 380 0 M560 1030 q180 -26 380 6" stroke="#FFFFFF" strokeWidth={22} opacity={0.06} fill="none" />
    <path d="M150 1010 H930" stroke="#F4F2EA" strokeWidth={6} /><rect x={450} y={1010 - 84 * g} width={170} height={84 * g} fill="#8CCB9A" stroke="#F4F2EA" strokeWidth={5} /><rect x={720} y={1010 - 140 * g} width={170} height={140 * g} fill="#F08A84" stroke="#F4F2EA" strokeWidth={5} />{g > 0.9 && <g>{T(535, 980, 'SAVINGS', 38, INK)}{T(805, 932, 'NO', 38, INK)}{T(805, 980, 'SAVINGS', 38, INK)}{T(535, 910, 'PAYS $', 34, '#F4F2EA')}{T(805, 856, 'PAYS $$', 34, '#F4F2EA')}</g>}
    <g transform={`translate(540 648) scale(${slamS(f, po)})`}>{T(0, 0, 'POVERTY', 120, '#FFE27A')}</g><g transform={`translate(540 768) scale(${slamS(f, pr)})`}>{T(0, 0, 'PREMIUM', 120, '#FFE27A')}</g>
    <rect x={390} y={1086} width={300} height={16} fill={C.wood} {...ink(3)} /><rect x={420} y={1074} width={44} height={12} rx={5} fill="#FFFFFF" {...ink(2)} /><rect x={620} y={1068} width={54} height={18} rx={4} fill={BLUE} {...ink(2)} />
    <Floor c="#B98253" c2="#9A683E" y={1480} />
    <Actor look="investorF" pose={poseAt(f, [[a, 'idle'], [ca, 'present'], [po, 'pointUp']])} face="smile" x={210} y={1560} s={0.94} f={f} seed={8} lookDir={1} />
    <g transform="translate(720 1560)"><path d="M-170 -250 H170 L140 0 H-140Z" fill={C.wood} {...ink(6)} /><path d="M80 -246 H166 L137 -4 H72Z" {...ht(0.18)} /><rect x={-190} y={-280} width={380} height={34} rx={8} fill={C.woodD} {...ink(5)} /><circle cy={-128} r={48} fill={GOLD} {...ink(5)} />{T(0, -106, '$', 62, C.goldD)}<g transform="translate(-60 -282)"><path d="M-80 0 Q-40 -26 0 -4 Q40 -26 80 0 V-22 Q40 -48 0 -26 Q-40 -48 -80 -22Z" fill="#FFFFFF" {...ink(4)} /></g><path d="M110 -280 V-350 Q110 -372 86 -372" stroke={INK} strokeWidth={9} fill="none" /><rect x={62} y={-384} width={30} height={22} rx={8} fill="#3C444C" {...ink(3)} /></g>
    {/* # audience: backs of seats + heads in the near rows */}
    {many(6).map((i) => { const x = 10 + i * 212; return <g key={i} transform={`translate(${x} 1880)`}><path d="M-52 -110 Q-60 -196 0 -200 Q60 -196 52 -110Z" fill={['#3B2A22', '#7A4A2A', '#2A2D33', '#A9682E', '#3B2A22', '#54402E'][i]} {...ink(5)} /><path d="M-96 90 V-60 Q-96 -118 -38 -118 H38 Q96 -118 96 -60 V90Z" fill={RED} {...ink(5)} /><path d="M40 -112 Q92 -104 92 -56 V90 H48Z" {...ht(0.16)} /></g> })}
  </Cam> }

// s22 — "So poverty isn't just about having less money.": an evening bus stop: your thin wallet beside a full one
export const S22: InkShot = ({ f }) => { const a = at('s22'), ju = at('s22', 'just'), le = at('s22', 'less'), end = at('s23')
  return <Cam x={keyed(f, [[a, 545], [end, 525]])} y={1010} z={push(f, a, end, 1.02, 1.12)}>
    <City f={f} sky="#3D4486" sky2="#FF9F86" seed={91} /><Road f={f} roll={0} />
    <rect x={120} y={700} width={840} height={30} rx={10} fill="#3C444C" {...ink(5)} /><rect x={150} y={730} width={22} height={800} fill="#3C444C" {...ink(5)} /><rect x={908} y={730} width={22} height={800} fill="#3C444C" {...ink(5)} /><rect x={176} y={760} width={480} height={600} fill="#CFE9EE" opacity={0.72} {...ink(4)} /><path d="M210 780 h90 l-80 300Z M420 780 h50 l-120 440Z" fill="#FFFFFF" opacity={0.5} />
    <rect x={680} y={770} width={214} height={560} rx={10} fill="#2A2342" {...ink(5)} /><rect x={698} y={788} width={178} height={524} fill="#FFE27A" {...ink(4)} />{T(787, 880, 'NIGHT', 58)}{T(787, 946, 'BUS', 76, RED)}<g transform="translate(787 1100)"><rect x={-66} y={-70} width={132} height={120} rx={16} fill={BLUE} {...ink(4)} /><rect x={-52} y={-54} width={104} height={48} fill={C.glass} {...ink(3)} /><circle cx={-36} cy={54} r={18} fill={INK} /><circle cx={36} cy={54} r={18} fill={INK} /></g>{T(787, 1260, '10 MIN', 44)}
    <rect x={210} y={1370} width={430} height={30} rx={8} fill={C.wood} {...ink(5)} />{[250, 590].map((x) => <rect key={x} x={x} y={1400} width={18} height={130} fill="#3C444C" {...ink(4)} />)}
    <Actor look="hero" pose={POSES.hold} face={f < ju ? 'neutral' : 'sad'} x={290} y={1600} s={0.92} f={f} seed={1} held={(h) => <Wallet x={mid(h).x} y={mid(h).y + 8} s={0.74} f={f} at={1e9} />} /><Moth x={350} y={1230} f={f} at={le} />
    <Actor look="saver" pose={POSES.hold} face="smile" x={575} y={1600} s={0.92} f={f} seed={2} lookDir={-1} held={(h) => <g transform={`translate(${mid(h).x} ${mid(h).y + 8}) scale(0.8)`}>{[-40, 0, 40].map((d) => <rect key={d} x={d - 44} y={-112} width={88} height={70} rx={5} fill={C.money} {...ink(4)} transform={`rotate(${d / 5})`} />)}<path d="M-100 -54 H100 V52 Q100 62 90 62 H-90 Q-100 62 -100 52Z" fill="#3F7A55" {...ink(5)} /><rect x={40} y={-14} width={62} height={34} rx={8} fill="#2E5C40" {...ink(4)} /></g>} />
  </Cam> }

// s23 — "It's also about having fewer financial options.": four doors, three slam shut and lock
export const S23: InkShot = ({ f }) => { const a = at('s23'), fe = at('s23', 'fewer'), fi = at('s23', 'financial'), op = at('s23', 'options'), end = at('s24'), D: [string, string, number, string][] = [['PAY', 'CASH', fe, GREEN], ['BUY', 'BULK', fi, BLUE], ['FIX IT', 'NOW', op, '#E59A2B'], ['TAKE', 'A LOAN', 1e9, RED]], hit = [fe, fi, op].map((t) => shake(f, t + 5, 9)).reduce((s, q) => ({ x: s.x + q.x, y: s.y + q.y }), { x: 0, y: 0 })
  return <Cam x={536} y={keyed(f, [[a, 1000], [end, 1020]])} z={push(f, a, end, 0.98, 1.02)} sx={hit.x} sy={hit.y}>
    <Wall c="#E3E8F4" c2="#D3DBEC" /><rect x={-300} y={1200} width={1700} height={360} fill="#A9B8D6" {...ink(5)} />{many(12).map((i) => <rect key={i} x={-290 + i * 140} y={1226} width={112} height={300} rx={6} fill="none" stroke="#8496BC" strokeWidth={5} />)}
    {[140, 540, 940].map((x) => <Lamp key={x} x={x} y={500} c={TEAL} />)}
    {D.map(([l1, l2, t, c], i) => { const x = 28 + i * 262, cl = easeOut((f - t) / 5), lock = popS(f, t + 6); return <g key={i} transform={`translate(${x} 760)`}>
      <rect x={-12} y={-16} width={252} height={796} fill="#FFFFFF" {...ink(5)} /><rect x={6} y={2} width={216} height={776} fill="#FFF0B8" {...ink(4)} /><path d="M6 778 L70 600 H160 L222 778Z" fill="#FFD977" /><circle cx={114} cy={250} r={52} fill="#FFFFFF" opacity={0.8} />
      <g transform={`translate(6 2) scale(${lerp(0.24, 1, cl)} 1)`}><rect x={0} y={0} width={216} height={776} fill={c} {...ink(5)} /><rect x={24} y={210} width={168} height={230} rx={6} fill="none" {...ink(4)} /><rect x={24} y={480} width={168} height={250} rx={6} fill="none" {...ink(4)} /><rect x={152} y={4} width={62} height={768} {...ht(0.14)} /><circle cx={186} cy={458} r={14} fill={GOLD} {...ink(4)} /></g>
      <g transform="translate(114 -92)"><rect x={-112} y={-62} width={224} height={128} rx={12} fill={INK} />{T(0, -4, l1, 48, '#FFFFFF')}{T(0, 48, l2, 48, '#FFE27A')}</g>
      <g transform={`translate(114 330) scale(${lock})`}><path d="M-32 -20 V-58 Q-32 -94 0 -94 Q32 -94 32 -58 V-20" stroke={INK} strokeWidth={26} fill="none" /><path d="M-32 -20 V-58 Q-32 -94 0 -94 Q32 -94 32 -58 V-20" stroke="#AEB8C2" strokeWidth={14} fill="none" /><rect x={-56} y={-26} width={112} height={92} rx={12} fill={GOLD} {...ink(5)} /><circle cy={14} r={12} fill={INK} /><rect x={-5} y={14} width={10} height={28} fill={INK} /></g></g> })}
    <Floor c="#D8C3A2" c2="#BFA57E" /><path d="M400 1552 H700 L900 2200 H200Z" fill="#C2413A" {...ink(5)} /><path d="M424 1552 L236 2200 M676 1552 L864 2200" stroke={GOLD} strokeWidth={9} />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [fe, 'shock'], [op, 'shrug']])} face={f < fe ? 'neutral' : f < op ? 'shock' : 'worried'} x={545} y={1770} s={0.8} f={f} seed={1} lookDir={f < fi ? -1 : 1} />
  </Cam> }

// s24 — "And sometimes, the biggest advantage money gives you isn't luxury.": a glittering showroom, then the NO sign and the lights go out
export const S24: InkShot = ({ f }) => { const a = at('s24'), bg = at('s24', 'biggest'), nt = at('s24', "isn't"), lx = at('s24', 'luxury'), end = at('s25'), dark = prog(f, lx, 8), sh = shake(f, lx, 12)
  return <Cam x={keyed(f, [[a, 480], [nt, 560]])} y={keyed(f, [[a, 1010], [end, 1040]])} z={push(f, a, end, 1.0, 1.1)} sx={sh.x} sy={sh.y}>
    <Wall c="#7C2F4B" c2="#8E3B59" /><rect x={-300} y={470} width={1700} height={36} fill={GOLD} {...ink(5)} />
    {[60, 1020].map((x) => <g key={x}><path d={`M${x - 130} 506 H${x + 130} Q${x + 70} 900 ${x + 110} 1520 H${x - 110} Q${x - 70} 900 ${x - 130} 506Z`} fill="#C2413A" {...ink(5)} />{[-60, 0, 60].map((d) => <path key={d} d={`M${x + d} 520 Q${x + d * 0.6} 900 ${x + d * 0.8} 1510`} stroke={INK} strokeWidth={3} opacity={0.35} fill="none" />)}</g>)}
    <path d="M540 0 V560" stroke={INK} strokeWidth={6} /><g>{many(7).map((i) => { const x = 360 + i * 60, y = 660 - Math.abs(i - 3) * -14; return <g key={i}><path d={`M540 570 Q${x} 590 ${x} ${y}`} stroke={GOLD} strokeWidth={8} fill="none" /><path d={`M${x} ${y} l14 24 l-14 30 l-14 -30Z`} fill="#E8F7FF" {...ink(3)} /><circle cx={x} cy={y - 12} r={11} fill="#FFF1A8" {...ink(3)} /></g> })}<circle cx={540} cy={570} r={28} fill={GOLD} {...ink(4)} /></g>
    <Floor c="#F1E7D6" c2="#D3B98E" check skirt={GOLD} />
    {/* # watch + diamond pedestals */}
    {[[205, 0], [880, 1]].map(([x, k]) => <g key={k} transform={`translate(${x} 1500)`}><path d="M-86 0 L-66 -250 H66 L86 0Z" fill="#F7F3EA" {...ink(5)} /><path d="M24 -246 H64 L84 -4 H30Z" {...ht(0.14)} /><rect x={-88} y={-274} width={176} height={28} fill={GOLD} {...ink(4)} /><rect x={-80} y={-470} width={160} height={196} rx={8} fill="#DDF3FA" opacity={0.55} {...ink(4)} />
      {k === 0 ? <g transform="translate(0 -366)"><rect x={-18} y={-84} width={36} height={168} rx={8} fill={C.goldD} {...ink(4)} /><circle r={44} fill={GOLD} {...ink(5)} /><circle r={31} fill="#FFFFFF" {...ink(3)} /><path d="M0 0 V-20 M0 0 H14" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g> : <g transform="translate(0 -350)"><circle cy={30} r={38} fill="none" stroke={INK} strokeWidth={18} /><circle cy={30} r={38} fill="none" stroke={GOLD} strokeWidth={9} /><path d="M-40 -46 L-20 -72 H20 L40 -46 L0 0Z" fill="#9EE3F7" {...ink(4)} /><path d="M-40 -46 H40 M-14 -46 L0 -2 L14 -46" stroke={INK} strokeWidth={3} /></g>}</g>)}
    {/* # sports car on a turntable */}
    <ellipse cx={540} cy={1700} rx={450} ry={74} fill={GOLD} {...ink(6)} /><ellipse cx={540} cy={1686} rx={428} ry={62} fill="#FFF7E2" {...ink(4)} />
    <g transform="translate(540 1690)"><path d="M-360 -40 V-90 Q-350 -130 -270 -140 L-150 -156 Q-70 -222 30 -222 Q120 -222 190 -152 Q330 -140 366 -86 V-40Z" fill={GOLD} {...ink(7)} /><path d="M-116 -156 Q-50 -204 20 -204 V-152Z M38 -204 Q104 -200 156 -152 H38Z" fill={C.glass} {...ink(4)} /><path d="M-360 -76 H366 V-40 H-360Z" {...ht(0.2)} /><path d="M-300 -112 Q-100 -140 160 -126" stroke="#FFFFFF" strokeWidth={9} opacity={0.75} fill="none" strokeLinecap="round" /><path d="M-360 -150 h70 M-340 -148 v28" stroke={INK} strokeWidth={13} strokeLinecap="round" />{[-220, 230].map((w) => <g key={w} transform={`translate(${w} -36)`}><circle r={56} fill="#24262B" {...ink(5)} /><circle r={35} fill="#E9ECEF" {...ink(3)} />{[0, 72, 144, 216, 288].map((g) => <path key={g} d="M0 0 V-30" stroke={INK} strokeWidth={7} transform={`rotate(${g})`} />)}</g>)}</g>
    <Sparkles x={540} y={1540} f={f} at={bg} spread={330} n={8} />{f < lx && many(3).map((i) => <path key={i} d={`M${[230, 540, 860][i]} ${[1080, 1430, 1060][i]} l${8 + 6 * Math.sin(f / 5 + i)} 24 l-16 0Z`} fill="#FFFFFF" />)}
    {dark > 0 && <rect x={-300} y={0} width={1700} height={2200} fill="#141833" opacity={0.4 * dark} />}
    <NoSign x={540} y={1180} r={250} k={slamS(f, lx)} />
  </Cam> }

// ---------- s25: one little house on a hill, sunny then stormy; you fix the roof BEFORE the rain
const Hill: React.FC<{ f: number; storm: number; patched: boolean; children?: React.ReactNode }> = ({ f, storm, patched, children }) => <g>
  <City f={f} sky={storm > 0.5 ? '#5A6A8E' : '#9FD8F0'} sky2={storm > 0.5 ? '#B7C3D2' : '#FFF3D0'} seed={101} y={1180} />
  <path d="M-300 1300 Q200 1140 640 1220 T1400 1200 V2200 H-300Z" fill={C.grass2} {...ink(5)} /><Tree x={70} y={1440} s={0.8} f={f * (1 + storm * 3)} /><Tree x={1010} y={1420} s={0.72} f={f * (1 + storm * 3)} />
  {/* # house */}
  <g><rect x={250} y={960} width={580} height={560} fill="#F6DFAE" {...ink(6)} />{many(11).map((i) => <path key={i} d={`M250 ${1010 + i * 48} H830`} stroke="#E3C589" strokeWidth={4} />)}<rect x={730} y={964} width={98} height={552} {...ht(0.12)} /><rect x={690} y={690} width={76} height={150} fill={C.brick} {...ink(5)} /><rect x={680} y={676} width={96} height={22} fill={C.brickD} {...ink(4)} />
    <path d="M190 970 L540 690 L890 970Z" fill="#C2523F" {...ink(7)} />{[0, 1, 2, 3, 4].map((r) => { const y = 936 - r * 46, w = 306 - r * 57; return <g key={r}><path d={`M${540 - w} ${y} H${540 + w}`} stroke="#93372A" strokeWidth={5} />{many(Math.floor(w / 26)).map((i) => <path key={i} d={`M${540 - w + 26 + i * 52} ${y} v32`} stroke="#93372A" strokeWidth={4} />)}</g> })}
    {!patched ? <path d="M455 846 l52 -22 l34 30 l-26 34 l-48 -6Z" fill="#2E2320" {...ink(4)} /> : <g transform="translate(58 0) rotate(-2 440 856)"><rect x={376} y={808} width={130} height={92} fill={GOLD} {...ink(5)} />{[[390, 822], [492, 822], [390, 886], [492, 886]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill={INK} />)}<path d="M380 838 H502 M380 868 H502" stroke={C.goldD} strokeWidth={4} /></g>}
    <rect x={484} y={1240} width={130} height={280} fill={BLUE} {...ink(5)} /><rect x={506} y={1264} width={86} height={84} rx={6} fill={storm > 0.5 ? '#FFE79A' : C.glass} {...ink(4)} /><circle cx={594} cy={1396} r={10} fill={GOLD} {...ink(3)} />{[330, 720].map((x) => <g key={x}><rect x={x - 62} y={1070} width={124} height={130} fill={storm > 0.5 ? '#FFE79A' : C.glass} {...ink(5)} /><path d={`M${x} 1070 V1200 M${x - 62} 1135 H${x + 62}`} stroke="#FFFFFF" strokeWidth={9} /><rect x={x - 74} y={1200} width={148} height={32} fill={C.wood} {...ink(4)} />{[-46, -15, 16, 47].map((d, i) => <circle key={d} cx={x + d} cy={1194} r={14} fill={[RED, '#FFFFFF', '#F29AC2', GOLD][i]} {...ink(3)} />)}</g>)}</g>
  <path d="M430 1516 H670 L760 2200 H300Z" fill="#DDD3BD" {...ink(5)} />{many(5).map((i) => <path key={i} d={`M${420 - i * 22} ${1580 + i * 86} H${680 + i * 22}`} stroke="#BFB49B" strokeWidth={5} />)}
  {[-60, 60, 180, 850, 970, 1090].map((x) => <g key={x}><path d={`M${x - 26} 1690 V1580 L${x} 1552 L${x + 26} 1580 V1690Z`} fill="#FFFFFF" {...ink(4)} /><path d={`M${x - 60} 1636 H${x + 60}`} stroke={INK} strokeWidth={5} /></g>)}
  {many(10).map((i) => { const x = i < 5 ? -20 + i * 70 : 800 + (i - 5) * 72; return <g key={i} transform={`translate(${x} ${1790 + (i % 2) * 50})`}><path d="M0 40 V0" stroke={C.grassD} strokeWidth={7} /><circle r={18} fill={[RED, GOLD, '#FFFFFF', '#F29AC2'][i % 4]} {...ink(3)} /><circle r={6} fill={C.goldD} /></g> })}
  {children}
  {storm > 0 && <g><g transform={`translate(${lerp(900, 0, storm)} 0)`}>{[[80, 560], [380, 510], [700, 550], [1000, 520]].map(([x, y], i) => <path key={i} d={`M${x - 190} ${y + 60} Q${x - 210} ${y - 20} ${x - 120} ${y - 24} Q${x - 90} ${y - 100} ${x} ${y - 84} Q${x + 100} ${y - 110} ${x + 124} ${y - 20} Q${x + 214} ${y - 16} ${x + 190} ${y + 60}Z`} fill={i % 2 ? '#7C879A' : '#69748A'} {...ink(5)} />)}</g>
    {storm > 0.85 && many(96).map((i) => { const x = -60 + hash(i) * 1220, y = 620 + ((f * 26 + i * 97) % 1250), roof = 700 + Math.abs(x - 540) * 0.8, hid = x > 200 && x < 880 && y > roof; return hid ? null : <path key={i} d={`M${x} ${y} l-10 40`} stroke="#DDF0FA" strokeWidth={6} strokeLinecap="round" /> })}
    {storm > 0.85 && many(9).map((i) => { const x = 230 + i * 78, t = ((f * 3 + i * 11) % 24) / 24; return <path key={i} d={`M${x - 12 * t} ${692 + Math.abs(x - 540) * 0.8 - t * 34} l-12 -16 M${x + 12 * t} ${692 + Math.abs(x - 540) * 0.8 - t * 34} l12 -16`} stroke="#DDF0FA" strokeWidth={6} strokeLinecap="round" opacity={1 - t} /> })}</g>}
</g>
// s25 a — "It's the ability to avoid expensive problems": up the ladder on a sunny day, one patch on one small hole
export const S25a: InkShot = ({ f }) => { const a = at('s25'), av = at('s25', 'avoid'), b = at('s25', 'before'), hit = Math.abs(Math.sin((f - a) / 3.2))
  return <Cam x={keyed(f, [[a, 500], [b, 480]])} y={keyed(f, [[a, 1030], [b, 990]])} z={push(f, a, b, 1.0, 1.12)}><Hill f={f} storm={0} patched={f >= av}>
    <g transform="translate(-46 0) rotate(7 300 1640)"><path d="M262 1650 V900 M352 1650 V900" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M262 1650 V900 M352 1650 V900" stroke={C.wood} strokeWidth={13} strokeLinecap="round" />{many(11).map((i) => <path key={i} d={`M262 ${1620 - i * 66} H352`} stroke={INK} strokeWidth={14} />)}</g>
    <Actor look="hero" pose={{ ...POSES.idle, ra: [100 + hit * 40, 20], rh: 'hold' }} face="smile" x={300} y={1290} s={0.8} f={f} seed={1} lookDir={1} held={(h) => <g transform={`translate(${h.r[0]} ${h.r[1]}) rotate(${40 - hit * 60})`}><rect x={-9} y={-90} width={18} height={110} rx={8} fill={C.wood} {...ink(4)} /><path d="M-44 -122 H36 V-84 H-44Z" fill="#8D969F" {...ink(4)} /></g>} />
    <Tag x={800} y={600} k={popS(f, av)} a="$150" b="FIXED TODAY" s={0.98} />
  </Hill></Cam> }
// s25 b — "before they happen.": the storm rolls in, the roof holds, you are dry on the path with your jar
export const S25b: InkShot = ({ f }) => { const a = at('s25', 'before'), ha = at('s25', 'happen'), st = clamp01((f - a + 4) / 14)
  return <Cam x={keyed(f, [[a, 500], [ha + 40, 540]])} y={keyed(f, [[a, 1010], [ha + 40, 1040]])} z={push(f, a, ha + 45, 1.04, 1.12)}><Hill f={f} storm={st} patched>
    <Actor look="hero" pose={{ ...POSES.cash, la: [18, -105], lh: 'hold' }} face="grin" x={665} y={1770} s={0.8} f={f} seed={1}
      held={(h) => <g><path d={`M${h.r[0]} ${h.r[1] + 40} V${h.r[1] - 210}`} stroke={INK} strokeWidth={11} strokeLinecap="round" /><g transform={`translate(${h.r[0] - 50} ${h.r[1] - 196}) scale(0.76)`}><path d="M-250 0 Q-220 -170 0 -184 Q220 -170 250 0 Q208 -34 166 0 Q124 -34 83 0 Q42 -34 0 0 Q-42 -34 -83 0 Q-124 -34 -166 0 Q-208 -34 -250 0Z" fill={GREEN} {...ink(6)} /><path d="M0 -184 Q-70 -110 -83 0 M0 -184 Q70 -110 83 0" stroke={INK} strokeWidth={4} fill="none" /></g></g>} />
    <Jar x={425} y={1770} s={0.95} label="JUST IN CASE" fill={0.55} />
  </Hill></Cam> }
void Frame; void WallClock; void Plant; void FEET; void Stamp
