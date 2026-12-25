// "The Stinky Bin Cheat Code" — shots s1–s17 (the offer, the first job, the idea, the kit, the doors)
import React from 'react'
import { Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, ht, Slam, Stamp, Burst, Sparkles, Mark, popS, slamS, shake, keyed, hash, easeOut, prog } from '../kit'
import { POSES, walkPose, poseAt } from '../you'
import { Actor } from '../cast'
import { at } from './cue'
import { T, many, lerp, clamp01, GREEN, BLUE, GOLD, MINT, SLIME, SLIME_D, BIN_G, BIN_B, Flies, Stink, Spray, Bubbles, Puddle, Shine, Bin, Home, Dog, Street, Avenue, Washer, Tank, Reel, Trailer, Pickup, Washing, Twenty, Say, Den, SkyB, Lawn } from './sets'

const z = (f: number, a: number, b: number, z0 = 1, z1 = 1.07) => keyed(f, [[a, z0], [b, z1]])

// s1 — "Your neighbor just offered you twenty bucks to do the most disgusting job on the street.": he holds out a twenty, the camera slides over to the worst bin alive
export const S1: InkShot = ({ f }) => { const tw = at('s1', 'twenty'), mo = at('s1', 'most'), di = at('s1', 'disgusting'), end = at('s2'), sh = shake(f, di, 13)
  return <Cam x={keyed(f, [[0, 440], [mo - 4, 460], [di, 660], [end, 670]])} y={keyed(f, [[0, 1080], [di, 1130]])} z={keyed(f, [[0, 1.02], [mo - 4, 1.08], [di, 1.2], [end, 1.26]])} sx={sh.x} sy={sh.y}>
    <Street f={f} bins={0.6}>
      <Actor look="sam" pose={poseAt(f, [[0, 'idle'], [Math.max(3, tw - 5), 'cash']])} face="grin" x={170} y={1650} s={1.0} f={f} seed={3} lookDir={1} held={(h) => f >= tw - 5 ? <Twenty x={h.r[0] + 34} y={h.r[1] - 34} s={0.95 * popS(f, tw - 5)} r={8 + Math.sin(f / 5) * 5} /> : null} />
      <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [tw, 'relax'], [di, 'shock']])} face={f < mo ? 'neutral' : f < di ? 'worried' : 'shock'} x={510} y={1660} s={1.0} f={f} seed={1} lookDir={f < mo ? -1 : 1} />
      <Stink x={860} y={1290} f={f} h={lerp(170, 280, prog(f, mo, 12))} n={4} w={190} /><Bin x={860} y={1670} s={1.12} dirty={1} open={prog(f, di - 3, 8) * 0.55} full={1} f={f} /><Puddle x={850} y={1704} w={150} f={f} dirty /><Flies x={860} y={1270} f={f} n={8} r={190} s={1.35} />
    </Street></Cam> }

// s2 — "And you're about to say yes.": the green lid gapes, you give the thumbs up anyway
export const S2: InkShot = ({ f }) => { const a = at('s2'), y = at('s2', 'yes'), end = at('s3')
  return <Cam x={keyed(f, [[a, 520], [end, 540]])} y={1190} z={z(f, a, end, 1.32, 1.45)}>
    <Street f={f} bins={0.6}><Actor look="hero" pose={poseAt(f, [[a, 'shrug'], [y - 2, 'thumbs']])} face={f < y ? 'worried' : 'smug'} x={330} y={1660} s={1.06} f={f} seed={1} lookDir={f < y ? 1 : 0} />
      <Stink x={800} y={1330} f={f} n={3} h={180} /><Bin x={800} y={1670} s={1.02} dirty={1} open={0.5} full={1} f={f} /><Flies x={830} y={1290} f={f} n={6} r={120} s={1.2} />
      <Say x={600} y={1010} t={['YES.']} k={popS(f, y)} tail={-1} size={84} /></Street></Cam> }

// s3 — "It's Saturday morning, and you're washing out your trash bin.": your driveway, hose, foam, the dog, the car
export const S3: InkShot = ({ f }) => { const a = at('s3'), w = at('s3', 'washing'), end = at('s4')
  return <Cam x={keyed(f, [[a, 470], [end, 590]])} y={keyed(f, [[a, 1060], [end, 1120]])} z={z(f, a, end, 1.0, 1.13)}>
    <Street f={f} mood="gold" bins={0.45} off={1}><g transform="translate(0 0)"><Bubbles x={760} y={1560} f={f} n={12} w={420} h={560} />
      <Puddle x={740} y={1702} w={250} f={f} /><Bin x={790} y={1670} s={1.05} dirty={lerp(0.9, 0.5, prog(f, w, end - w))} open={1} f={f} />
      <Washing look="hero" pose={POSES.present} face={f < w ? 'neutral' : 'smile'} x={330} y={1660} s={1.02} f={f} seed={1} lookDir={1} tx={716} ty={1500} on={f >= a + 5} />
      <g transform="translate(110 1690)"><path d="M-54 0 L-64 -92 H64 L54 0Z" fill={BLUE} {...ink(5)} /><path d="M-62 -92 Q-60 -200 0 -196 Q60 -200 62 -92" stroke={INK} strokeWidth={6} fill="none" />{many(5).map((i) => <circle key={i} cx={-46 + i * 23} cy={-98 - (i % 2) * 12} r={21} fill="#FFFFFF" {...ink(3)} />)}</g>
      <Dog x={950 + Math.sin(f / 16) * 18} y={1780} f={f} s={0.95} flip /></g></Street></Cam> }

// s4 — "There's something green at the bottom, and it's moving.": looking straight down INTO the bin
export const S4: InkShot = ({ f }) => { const a = at('s4'), g = at('s4', 'green'), m = at('s4', 'moving'), end = at('s5'), wob = f >= m ? 1 : 0.25, sh = shake(f, m, 14)
  return <Cam x={540} y={1060} z={keyed(f, [[a, 0.94], [g, 1.04], [m, 1.12], [end, 1.3]])} sx={sh.x} sy={sh.y}><rect x={-600} y={0} width={2300} height={2300} fill="#E4DFD0" />{many(9).map((i) => <path key={i} d={`M-600 ${200 + i * 230} H1700 M${-300 + i * 230} 0 V2300`} stroke={C.walk2} strokeWidth={6} />)}{many(9).map((i) => <circle key={i} cx={[40, 1020, 90, 980, 30, 1060, 520, 760, 300][i]} cy={[560, 620, 1660, 1720, 1100, 1240, 1840, 1880, 1850][i]} r={16 + hash(i) * 14} fill="#C6E9F6" {...ink(3)} />)}
    <rect x={110} y={580} width={860} height={1010} rx={90} fill={BIN_G} {...ink(9)} /><rect x={160} y={630} width={760} height={910} rx={66} fill="#2F5B3D" {...ink(6)} />{[[160, 630, 300, 800], [920, 630, 780, 800], [160, 1540, 300, 1380], [920, 1540, 780, 1380]].map(([x, y, u, v], i) => <path key={i} d={`M${x + (i % 2 ? -18 : 18)} ${y + (i < 2 ? 18 : -18)} L${u} ${v}`} stroke={INK} strokeWidth={5} />)}<path d="M160 630 h760 l-140 170 h-480Z" fill="#244832" opacity={0.7} /><rect x={300} y={800} width={480} height={580} rx={50} fill="#1D3626" {...ink(6)} />
    <path d={`M${322} ${1000 + Math.sin(f / 6) * 12 * wob} Q380 ${930 + Math.sin(f / 4) * 26 * wob} 460 ${980 + Math.cos(f / 5) * 20 * wob} T620 ${960 + Math.sin(f / 4 + 2) * 26 * wob} T760 ${1000 + Math.cos(f / 6) * 14 * wob} V1330 Q760 1364 720 1364 H360 Q322 1364 322 1330Z`} fill={SLIME} {...ink(6)} />
    {many(8).map((i) => { const r = (15 + hash(i) * 24) * (1 + Math.sin(f / 5 + i * 2) * 0.22 * wob); return <g key={i}><circle cx={380 + hash(i + 2) * 320} cy={1090 + hash(i + 5) * 220} r={r} fill="#B9DE55" {...ink(4)} /><circle cx={380 + hash(i + 2) * 320 - r * 0.3} cy={1090 + hash(i + 5) * 220 - r * 0.3} r={r * 0.24} fill="#FFFFFF" /></g> })}
    {/* # it blinks: two eyes on stalks rise out of the slime */}
    {[450, 610].map((x, i) => { const k = prog(f, m - 2 + i * 3, 8), y = 1040 - 130 * k + Math.sin(f / 5 + i) * 10; return k > 0 && <g key={x}><path d={`M${x} 1100 Q${x + 20 * Math.sin(f / 6 + i)} 1040 ${x} ${y}`} stroke={INK} strokeWidth={42} strokeLinecap="round" fill="none" /><path d={`M${x} 1100 Q${x + 20 * Math.sin(f / 6 + i)} 1040 ${x} ${y}`} stroke={SLIME_D} strokeWidth={31} strokeLinecap="round" fill="none" /><circle cx={x} cy={y - 24} r={46} fill="#FFFFFF" {...ink(6)} /><circle cx={x + Math.sin(f / 7) * 14} cy={y - 18} r={19} fill={INK} /></g> })}
    <g transform="rotate(14 690 1290)"><path d="M640 1300 q40 -70 110 -30 q-10 70 -70 60 q-40 0 -40 -30Z" fill={GOLD} {...ink(5)} /><path d="M640 1300 l-18 -22" stroke={INK} strokeWidth={9} strokeLinecap="round" /></g><path d="M352 1240 l60 -26 l22 48 l-60 30Z" fill="#F4F2EA" {...ink(5)} />
    <path d="M520 840 V930" stroke={INK} strokeWidth={0} /><Flies x={830} y={735} f={f} n={5} r={100} s={2} /></Cam> }

// s5 a — "He watches you from across the road": his porch side, coffee in hand
export const S5a: InkShot = ({ f }) => { const a = at('s5'), b = at('s5', 'yells')
  return <Cam x={keyed(f, [[a, 300], [b, 380]])} y={1130} z={z(f, a, b, 1.12, 1.24)}><Street f={f} mood="gold" bins={0.7} near="lawn" off={2}>
    <Actor look="sam" pose={POSES.hold} face="neutral" x={330} y={1720} s={1.12} f={f} seed={3} lookDir={1} held={(h) => <g transform={`translate(${h.r[0] - 30} ${h.r[1] - 10})`}><rect x={-26} y={-34} width={52} height={58} rx={8} fill="#FFFFFF" {...ink(4)} /><path d="M26 -20 q26 4 0 32" stroke={INK} strokeWidth={6} fill="none" /><path d={`M-10 -46 q-10 -16 0 -30 t0 -28`} stroke="#B9BDB5" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(f / 6)} /></g>} />
    <Bin x={690} y={1740} s={1.0} dirty={1} f={f} /><Bin x={920} y={1740} s={1.0} c={BIN_B} dirty={0.85} f={f + 40} /><Stink x={800} y={1400} f={f} n={3} w={260} /></Street></Cam> }
// s5 b — "and yells, hey, can you do mine too?": he waves, and shows two awful bins
export const S5b: InkShot = ({ f }) => { const a = at('s5', 'yells'), h1 = at('s5', 'hey'), m = at('s5', 'mine'), end = at('s6'), sh = shake(f, h1, 9)
  return <Cam x={keyed(f, [[a, 480], [m, 580], [end, 590]])} y={1140} z={keyed(f, [[a, 1.1], [h1, 1.16], [end, 1.2]])} sx={sh.x} sy={sh.y}><Street f={f} mood="gold" bins={0.7} near="lawn" off={2}>
    <Actor look="sam" pose={poseAt(f, [[a, 'idle'], [h1, 'wave'], [m, 'present']])} face="grin" x={330} y={1720} s={1.12} f={f} seed={3} lookDir={1} />
    <Bin x={700} y={1740} s={1.0 + 0.06 * Math.max(0, popS(f, m) - 0.9)} dirty={1} open={prog(f, m, 8) * 0.6} full={1} f={f} /><Bin x={930} y={1740} s={1.0} c={BIN_B} dirty={0.85} f={f + 40} open={prog(f, m + 5, 8) * 0.5} full={0.9} /><Stink x={810} y={1380} f={f} n={4} w={300} h={230} />
    <Say x={610} y={940} t={f < m ? ['HEY!'] : ['MINE TOO?']} k={popS(f, f < m ? h1 : m)} tail={-1} size={78} /></Street></Cam> }

// s6 — "You're already wet, and you already smell.": dripping, with your own personal stink cloud
export const S6: InkShot = ({ f }) => { const a = at('s6'), w = at('s6', 'wet'), s = at('s6', 'smell'), end = at('s7')
  return <Cam x={540} y={keyed(f, [[a, 1150], [end, 1120]])} z={z(f, a, end, 1.26, 1.38)}><Street f={f} mood="gold" bins={0.45} off={1}>
    <Puddle x={540} y={1690} w={260} f={f} /><Stink x={540} y={1010} f={f} n={4} w={330} h={240} k={prog(f, s - 3, 10)} />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [w, 'shrug'], [s, 'sad']])} face={f < s ? 'neutral' : 'worried'} x={540} y={1670} s={1.12} f={f} seed={1} />
    {f >= w - 4 && many(18).map((i) => { const t = ((f + i * 7) % 24) / 24, x = 400 + hash(i) * 280; return <path key={i} d={`M${x} ${1080 + hash(i + 3) * 340 + t * 170} q-11 18 0 26 q11 -8 0 -26Z`} fill="#8FD3F4" {...ink(3)} opacity={1 - t * 0.6} /> })}
    <path d="M438 950 q30 -46 86 -34 q62 -30 104 26" stroke={SLIME} strokeWidth={0} fill="none" />{f >= s - 3 && <Flies x={540} y={960} f={f} n={5} r={210} s={1.3} />}
    <Dog x={860} y={1740} f={f} s={1.0} flip /><Bin x={190} y={1680} s={0.95} dirty={0.3} open={1} f={f} /></Street></Cam> }

// s7 — "So you figure, why not.": you march across the road, hose over the shoulder
export const S7: InkShot = ({ f }) => { const a = at('s7'), end = at('s8'), x = lerp(120, 660, (f - a) / Math.max(1, end - a))
  return <Cam x={keyed(f, [[a, 420], [end, 600]])} y={1100} z={z(f, a, end, 1.12, 1.2)}><Street f={f} mood="gold" bins={0.75} near="lawn" off={3}>
    <Actor look="hero" pose={walkPose(f)} face="smile" x={x} y={1690} s={1.05} f={f} seed={1} lookDir={1} /><g transform={`translate(${x - 86} 1400)`}>{[54, 40, 26].map((r) => <g key={r}><circle r={r} fill="none" stroke={INK} strokeWidth={15} /><circle r={r} fill="none" stroke={GOLD} strokeWidth={8} /></g>)}</g>
    <Bin x={960} y={1700} s={0.95} dirty={1} f={f} /><Dog x={x - 260} y={1760} f={f} s={0.85} /></Street></Cam> }

// s8 a — "Ten minutes later, you've got twenty dollars in your hand,": his bins gleam, the twenty changes hands
export const S8a: InkShot = ({ f }) => { const a = at('s8'), g = at('s8', 'got'), tw = at('s8', 'twenty'), b = at('s8', 'and')
  return <Cam x={keyed(f, [[a, 640], [tw, 570], [b, 560]])} y={1120} z={keyed(f, [[a, 1.1], [tw, 1.1], [b, 1.14]])}><Street f={f} mood="gold" bins={0.75} near="lawn" off={2}>
    <Bin x={760} y={1700} s={0.98} f={f} /><Bin x={980} y={1700} s={0.98} c={BIN_B} f={f} /><Shine x={870} y={1690} f={f} w={440} h={330} n={8} /><Puddle x={860} y={1740} w={220} f={f} />
    <Actor look="sam" pose={poseAt(f, [[a, 'cheer'], [g, 'idle']])} face="grin" x={140} y={1700} s={1.06} f={f} seed={3} lookDir={1} />
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [tw - 5, 'cash']])} face={f < tw ? 'smile' : 'grin'} x={500} y={1710} s={1.06} f={f} seed={1} lookDir={f < tw ? -1 : 1} held={(h) => f >= tw - 5 ? <Twenty x={h.r[0] + 30} y={h.r[1] - 36} s={1.1 * popS(f, tw - 5)} r={-7 + Math.sin(f / 6) * 5} /> : null} /><Sparkles x={620} y={1080} f={f} at={tw} spread={140} n={6} /></Street></Cam> }
// s8 b – s11 — the look down the street: forty houses, eighty bins pop in, then the flies find them
const Down: React.FC<{ f: number; pop: number; children?: React.ReactNode; cam: [number, number]; x?: number }> = ({ f, pop, children, cam, x = 540 }) => <Cam x={x} y={cam[0]} z={cam[1]}><Avenue f={f} bins={1} pop={pop} />{children}</Cam>
export const S8b: InkShot = ({ f }) => { const a = at('s8', 'and'), end = at('s9'); return <Down f={f} pop={0} cam={[keyed(f, [[a, 1090], [end, 1060]]), z(f, a, end, 1.25, 1.1)]}><Actor look="hero" pose={poseAt(f, [[a, 'idle'], [a + 8, 'relax']])} face="neutral" x={540} y={1800} s={0.95} f={f} seed={1} /><Mark x={690} y={1130} k={popS(f, at('s8', 'street'))} ch="!" /></Down> }
export const S9: InkShot = ({ f }) => { const a = at('s9'), end = at('s10'); return <Down f={f} pop={0} cam={[1050, z(f, a, end, 1.04, 1.1)]}><Slam x={540} y={870} text="40" k={slamS(f, a)} size={250} />{f >= a + 5 && <g transform={`translate(540 960) scale(${popS(f, a + 5)})`}><rect x={-150} y={-44} width={300} height={84} rx={42} fill={INK} />{T(0, 16, 'HOUSES', 52, '#FFFFFF')}</g>}</Down> }
export const S10: InkShot = ({ f }) => { const a = at('s10'), end = at('s11'), p = clamp01((f - a + 2) / 20); return <Down f={f} pop={p} cam={[1070, z(f, a, end, 1.06, 1.14)]}><Slam x={540} y={885} text="80" k={slamS(f, a)} size={250} />{f >= a + 5 && <g transform={`translate(540 975) scale(${popS(f, a + 5)})`}><rect x={-130} y={-44} width={260} height={84} rx={42} fill={INK} />{T(0, 16, 'BINS', 52, '#FFFFFF')}</g>}</Down> }
export const S11: InkShot = ({ f }) => { const a = at('s11'), n = at('s11', 'nobody'), end = at('s12'); return <Down f={f} pop={1} cam={[keyed(f, [[a, 1070], [end, 1180]]), keyed(f, [[a, 1.18], [end, 1.48]])]} x={keyed(f, [[a, 540], [end, 400]])}><Stink x={250} y={1340} f={f} n={3} w={260} h={210} k={prog(f, n, 10)} /><Stink x={850} y={1340} f={f} n={3} w={260} h={210} k={prog(f, n + 4, 10)} /><Flies x={300} y={1250} f={f} n={8} r={200} s={1.4} /><Flies x={800} y={1250} f={f + 20} n={8} r={200} s={1.4} /></Down> }

// s12 — "So you buy a pressure washer, a small trailer, and a tank to catch the dirty water.": the kit lands in the garage, piece by piece
export const S12: InkShot = ({ f }) => { const a = at('s12'), w = at('s12', 'pressure'), tr = at('s12', 'trailer'), tk = at('s12', 'tank'), d = at('s12', 'dirty'), end = at('s13'), drop = (t: number) => -(1 - easeOut((f - t + 7) / 8)) * 900, sh = shake(f, f >= tk ? tk + 1 : f >= tr ? tr + 1 : w + 1, 9)
  return <Cam x={keyed(f, [[a, 460], [tr, 560], [end, 580]])} y={keyed(f, [[a, 1080], [end, 1130]])} z={z(f, a, end, 1.02, 1.12)} sx={sh.x} sy={sh.y}><Den f={f}>
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [w, 'present'], [tr, 'cheer'], [tk, 'present']])} face={f < w ? 'smile' : 'grin'} x={170} y={1700} s={1.02} f={f} seed={1} lookDir={1} />
    {f >= tr - 7 && <g transform={`translate(0 ${drop(tr)})`}><Trailer x={700} y={1720} s={1.12} f={f} load={false} /></g>}
    {f >= w - 7 && <g transform={`translate(0 ${drop(w)})`}><Washer x={keyed(f, [[tr - 6, 620], [tr + 8, 840]])} y={keyed(f, [[tr - 6, 1720], [tr + 8, 1612]])} s={1.12} f={f} on={f > w + 4 && f < tr} /></g>}
    {f >= tk - 7 && <g transform={`translate(0 ${drop(tk)})`}><Tank x={556} y={1612} s={1.16} fill={0.62 * prog(f, d - 4, 20)} f={f} /></g>}
    {[w, tr, tk].map((t, i) => <Sparkles key={i} x={[620, 700, 556][i]} y={[1560, 1640, 1480][i]} f={f} at={t} spread={200} n={7} />)}</Den></Cam> }

// s13 — "It costs you five thousand dollars, which is almost everything you've saved.": the savings jar empties to the last coins
export const S13: InkShot = ({ f }) => { const a = at('s13'), five = at('s13', 'five'), al = at('s13', 'almost'), ev = at('s13', 'everything'), end = at('s14'), lv = keyed(f, [[five, 0.92], [ev, 0.07]]), sh = shake(f, five, 13)
  return <Cam x={keyed(f, [[a, 560], [al, 580], [end, 590]])} y={keyed(f, [[a, 1070], [end, 1120]])} z={keyed(f, [[a, 1.04], [al, 1.08], [end, 1.13]])} sx={sh.x} sy={sh.y}><Den f={f} bare>
    <rect x={430} y={1390} width={640} height={36} rx={8} fill={C.wood} {...ink(5)} />{[470, 1000].map((x) => <rect key={x} x={x} y={1426} width={34} height={270} fill={C.woodD} {...ink(5)} />)}<rect x={504} y={1540} width={496} height={18} fill={C.woodD} {...ink(4)} /><g transform="translate(560 1390)"><rect x={-70} y={-14} width={150} height={14} fill="#FFFFFF" {...ink(3)} /><path d="M-50 -20 h110" stroke={RED} strokeWidth={6} /></g>
    <g transform="translate(800 1388)"><path d="M-128 -330 H128 Q150 -306 150 -270 V-30 Q150 0 122 0 H-122 Q-150 0 -150 -30 V-270 Q-150 -306 -128 -330Z" fill="#E4F4FA" {...ink(6)} /><rect x={-140} y={-10 - 270 * lv} width={280} height={270 * lv + 4} rx={10} fill={C.money} {...ink(4)} />{many(Math.floor(lv * 9)).map((i) => <path key={i} d={`M-134 ${-38 - i * 29} H134`} stroke={C.moneyD} strokeWidth={5} />)}<rect x={-104} y={-206} width={208} height={76} rx={10} fill="#FFFFFF" {...ink(5)} />{T(0, -148, 'SAVINGS', 52)}<path d="M-122 -290 V-50" stroke="#FFFFFF" strokeWidth={13} opacity={0.85} strokeLinecap="round" /><rect x={-138} y={-366} width={276} height={42} rx={10} fill={GOLD} {...ink(5)} /></g>
    {f > five && f < ev + 8 && many(9).map((i) => { const t = ((f - five + i * 5) % 34) / 34; return <g key={i} transform={`translate(${800 + (hash(i) - 0.5) * 160 + t * 170} ${1010 - Math.sin(t * Math.PI) * 210 - t * 120}) rotate(${t * 240 + i * 50})`} opacity={1 - t * 0.7}><rect x={-44} y={-23} width={88} height={46} rx={5} fill={C.money} {...ink(4)} /><circle r={14} fill="#E4F6D6" {...ink(3)} /></g> })}
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [five, 'shock'], [al, 'shrug'], [ev, 'sad']])} face={f < five ? 'neutral' : f < al ? 'shock' : 'worried'} x={220} y={1700} s={1.05} f={f} seed={1} lookDir={1} />
    <Slam x={640} y={890} text="$5,000" k={slamS(f, five)} size={190} /></Den></Cam> }

// s14 — "You knock on every door, and most people tell you the same thing.": the camera runs along four front doors; each one opens a crack
const Door: React.FC<{ x: number; c: string; w: string; who: string; k: number; f: number; no: number }> = ({ x, c, w, who, k, f, no }) => <g transform={`translate(${x} 0)`}><rect x={-330} y={300} width={660} height={1260} fill={w} {...ink(5)} />{many(24).map((i) => <path key={i} d={`M-328 ${350 + i * 50} H328`} stroke={INK} strokeWidth={2.5} opacity={0.18} />)}<path d="M-250 720 H250 L200 600 H-200Z" fill={c} {...ink(5)} />{[-214, 190].map((q) => <rect key={q} x={q} y={720} width={26} height={820} fill="#FFFFFF" {...ink(4)} />)}
  <rect x={-134} y={820} width={268} height={720} fill="#4B3A33" {...ink(6)} /><rect x={-134} y={820} width={268} height={720} {...ht(0.2)} />{k > 0.05 && <g><clipPath id={`dr${no}`}><rect x={-134} y={820} width={268} height={722} /></clipPath><g clipPath={`url(#dr${no})`}><Actor look={who as 'sam'} pose={k > 0.8 ? POSES.wave : POSES.idle} face="neutral" x={6} y={1546} s={0.96} f={f} seed={no} /></g></g>}
  <g transform={`translate(-134 0) scale(${1 - 0.8 * k} 1)`}><rect x={0} y={820} width={268} height={720} fill={c} {...ink(6)} /><rect x={36} y={860} width={196} height={180} rx={8} fill={C.glass} {...ink(4)} /><path d="M134 860 v180 M36 950 h196" stroke={INK} strokeWidth={4} /><rect x={36} y={1090} width={196} height={390} rx={8} fill="none" stroke={INK} strokeWidth={5} opacity={0.5} /><circle cx={234} cy={1220} r={13} fill={GOLD} {...ink(4)} /></g>
  <rect x={160} y={1010} width={30} height={48} rx={8} fill="#FFFFFF" {...ink(3)} /><circle cx={175} cy={1034} r={7} fill={RED} />{T(-236, 1000, String(no), 0)}<rect x={-120} y={1546} width={240} height={34} rx={8} fill="#B9844F" {...ink(4)} />{T(0, 1573, 'WELCOME', 25)}{[-280, 280].map((q) => <g key={q}><path d={`M${q - 34} 1540 l-6 -76 h80 l-6 76Z`} fill={C.brick} {...ink(4)} />{[-24, 0, 24].map((d, i) => <circle key={d} cx={q + d} cy={1446 - (i % 2) * 22} r={24} fill={[RED, GOLD, '#F29AC2'][i]} {...ink(3)} />)}</g>)}</g>
const PorchFloor = <g><rect x={-900} y={1540} width={4200} height={800} fill="#D8B48A" {...ink(5)} />{many(34).map((i) => <path key={i} d={`M${-900 + i * 125} 1542 l-90 760`} stroke="#B98D5E" strokeWidth={5} />)}</g>
const DOORS: [string, string, string][] = [['#D9534A', '#F6E2B8', 'guest2'], ['#3E8E6E', '#DCE8F2', 'worker'], ['#4F6FB6', '#F6D3C4', 'saver'], ['#E0A030', '#DFEBD0', 'guest']]
export const S14: InkShot = ({ f }) => { const a = at('s14'), end = at('s15'), D = (end - a) / 4, i = Math.min(3, Math.floor((f - a) / D)), l = f - a - i * D, x = 330 + i * 660 - (i ? 660 * (1 - easeOut(l / 9)) : 0), kn = l > 5 && l < 17 ? Math.sin(l * 1.5) * 9 : 0
  return <Cam x={x - 20} y={1140} z={1.13}>{DOORS.map(([c, w, who], k) => <Door key={k} x={330 + k * 660} c={c} w={w} who={who} no={k + 5} f={f} k={prog(f, a + k * D + D * 0.52, 7)} />)}{PorchFloor}
    <Actor look="hero" pose={l < 7 ? walkPose(f) : l < D * 0.55 ? POSES.point : POSES.sad} face={l < D * 0.55 ? 'smile' : 'worried'} x={x - 262 + kn} y={1700} s={1.02} f={f} seed={1} lookDir={1} />{l > 6 && l < D * 0.5 && <Burst x={x + 90} y={760} w={270} text="KNOCK" k={popS(l, 6, 6)} />}</Cam> }
// s15 — "No thanks, I'll do it myself.": the last door, a firm hand
export const S15: InkShot = ({ f }) => { const a = at('s15'), m = at('s15', 'myself'), end = at('s16'), k = f < end - 8 ? 1 : 1 - prog(f, end - 8, 6), sh = shake(f, end - 3, 14)
  return <Cam x={keyed(f, [[a, 360], [end, 400]])} y={1075} z={z(f, a, end, 1.14, 1.22)} sx={sh.x} sy={sh.y}><Door x={330} c="#7A5AA6" w="#F3E3C2" who="saver" no={22} f={f} k={k} />{PorchFloor}<Say x={440} y={790} t={f < m - 6 ? ['NO THANKS'] : ["I'LL DO IT", 'MYSELF']} k={popS(f, f < m - 6 ? a : m - 6)} tail={-1} size={62} />
    <Bin x={620} y={1680} s={0.86} dirty={1} f={f} /><Stink x={620} y={1390} f={f} n={3} h={150} /></Cam> }

// s16 — "By the end of the week, you have three customers.": the wall plan of forty houses, only three ticks
export const S16: InkShot = ({ f }) => { const a = at('s16'), th = at('s16', 'three'), end = at('s17'), hit = [7, 18, 32]
  return <Cam x={keyed(f, [[a, 540], [end, 545]])} y={keyed(f, [[a, 1060], [end, 1050]])} z={z(f, a, end, 1.0, 1.06)}><rect x={-300} y={0} width={1700} height={1600} fill="#DCE8D8" />{many(17).map((i) => <rect key={i} x={-300 + i * 104} y={0} width={46} height={1600} fill="#CFE0CB" />)}<rect x={-300} y={1520} width={1700} height={700} fill={C.wood} {...ink(5)} />{many(12).map((i) => <path key={i} d={`M${540 + (i - 6) * 170} 1522 L${540 + (i - 6) * 300} 2200`} stroke={C.woodD} strokeWidth={5} />)}
    <rect x={240} y={560} width={790} height={730} rx={12} fill={C.woodD} {...ink(6)} /><rect x={266} y={586} width={738} height={678} fill="#FFFDF4" {...ink(4)} />{T(635, 660, 'MY STREET', 58)}{many(40).map((i) => { const x = 326 + (i % 8) * 88, y = 740 + Math.floor(i / 8) * 106, n = hit.indexOf(i); return <g key={i} transform={`translate(${x} ${y})`}><path d="M-30 -8 L0 -36 L30 -8 V34 H-30Z" fill={n >= 0 && f >= th + n * 5 ? MINT : '#E6E1D2'} {...ink(4)} /><rect x={-9} y={8} width={18} height={26} fill={INK} opacity={0.35} />{n >= 0 ? <g transform={`scale(${slamS(f, th + n * 5)})`}><circle r={33} fill={GREEN} {...ink(4)} /><path d="M-15 0 l11 13 l20 -25" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : <path d="M-15 -8 L15 24 M15 -8 L-15 24" stroke={RED} strokeWidth={6} strokeLinecap="round" opacity={0.75} />}</g> })}
    <g transform="translate(60 640)"><circle r={74} fill="#FFFFFF" {...ink(6)} />{many(12).map((i) => <rect key={i} x={-3} y={-64} width={6} height={12} fill={INK} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-46" stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${f * 9})`} /><path d="M0 0 V-32" stroke={RED} strokeWidth={7} strokeLinecap="round" transform={`rotate(${f * 1.5})`} /></g>
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [th, 'present'], [th + 22, 'sad']])} face={f < th ? 'neutral' : 'worried'} x={130} y={1690} s={1.02} f={f} seed={1} lookDir={1} /><g transform="translate(860 1690)"><rect x={-170} y={-250} width={340} height={30} rx={8} fill={C.wood} {...ink(5)} />{[-150, 122].map((x) => <rect key={x} x={x} y={-220} width={28} height={220} fill={C.woodD} {...ink(4)} />)}<path d="M-70 -250 l-10 -70 h84 l-10 70Z" fill="#FFFFFF" {...ink(4)} /><path d="M4 -300 q34 4 0 34" stroke={INK} strokeWidth={6} fill="none" /><rect x={40} y={-268} width={96} height={18} fill={BLUE} {...ink(3)} /></g></Cam> }

// s17 — "You start to think you've made a big mistake.": dusk, sitting it out beside a rig nobody wants
export const S17: InkShot = ({ f }) => { const a = at('s17'), b = at('s17', 'big'), end = at('s18')
  return <Cam x={keyed(f, [[a, 540], [end, 470]])} y={keyed(f, [[a, 1090], [end, 1150]])} z={z(f, a, end, 1.02, 1.2)}><Street f={f} mood="dusk" bins={0.8} off={1}><Trailer x={700} y={1720} s={1.05} f={0} fill={0.04} /><g opacity={0.9}>{many(3).map((i) => <path key={i} d={`M${960 - i * 90} ${1386} l${44} -20 l44 20`} stroke={INK} strokeWidth={0} fill="none" />)}</g>
    <Actor look="hero" pose={poseAt(f, [[a, 'idle'], [b - 4, 'sad']])} face="sad" x={220} y={1700} s={1.05} f={f} seed={1} lookDir={-1} /><Say x={400} y={930} t={['?']} k={popS(f, b)} tail={-1} size={92} /><rect x={-600} y={0} width={2300} height={2300} fill="#2B2A5E" opacity={0.2} /></Street></Cam> }
export { Spray, Reel, Pickup, Home, SkyB, Lawn, Stamp }
