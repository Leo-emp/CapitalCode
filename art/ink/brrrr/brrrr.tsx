// ============================================================
// INK SHORT — "One down payment, five houses" (BRRRR method; owner script 2026-12-17, verbatim) — v2
// Job: temp/jobs/20261217-1602_one-house-into-five   ·   ref5 ink style, our usual cast (hero = "you").
// v2 (owner: "make sure the drawings are fresh, rich, details dense and polished"): every shot is a real,
//   detailed place (Maple Street, your kitchen, Maple Bank, doll-house cutaways) — no plain backdrops;
//   street shots are framed low so the world fills the 9:16 frame; big numbers live on a SCREEN layer
//   (never on top of the subject, centre y ≥ 600 under the paper band).
// Every shot is cued to the frame its words are spoken: at('s8', 11) = 12th word of sentence s8 ("kitchen").
// ============================================================
import React from 'react'
import DATA from './data.json'
import { makeInkReel, Cam, type InkShot } from '../Reel'
import { INK, C, RED, ink, Slam, Pill, Stamp, Burst, Sparkles, SpeedLines, Mark, popS, slamS, shake, keyed, clamp01, lerp, hash } from '../kit'
import { POSES, poseAt, walkPose } from '../you'
// # owner 2026-12-12: our exact usual cast (HD rig)
import { Actor } from '../cast'
import { GROUND, Tree, Calendar, FlyPage, PovHands } from '../props'
import { Phone, AppRow, MoneyRain, Confetti } from '../devices'
import { RHouse, Street, Home, Bank, Cash, Jar, Coin, LoanDoc, YardSign, Hammer, Roller, Ladder, MovingTruck, Box, Snow, LampPost, ParkedCar, Bush,
  H, GREEN, GREEN_D, BANK, HOUSE_COLS } from './sets'

type Wd = { t: string; s: number; e: number; sid: string }
const W = DATA.words as Wd[]
const FIRST: Record<string, number> = {}
W.forEach((w, i) => { if (FIRST[w.sid] === undefined) FIRST[w.sid] = i })
const at = (sid: string, k = 0) => Math.round(W[Math.min(W.length - 1, FIRST[sid] + k)].s * 30)
export const BRRRR_FRAMES = DATA.frames
const FEET = 1585
const HERO_SKIN = '#2B4470', HERO_SLEEVE = '#2AA8F2'
const HY = GROUND.grass + 70              // # house ground line on the lot
const fly = (f: number, t0: number, d: number) => clamp01((f - t0) / d)
const lerp2 = (a: number, b: number, t: number) => a + (b - a) * clamp01(t)

// # a horizontal split bar on the SCREEN layer (price split, rent split, loan split)
type Part = { w: number; col: string; label: string; k: number; txt?: string }
const SplitBar: React.FC<{ x: number; y: number; w: number; h?: number; title?: string; parts: Part[]; k?: number }> = ({ x, y, w, h = 110, title, parts, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-w / 2 - 20} y={-h / 2 - (title ? 70 : 20)} width={w + 40} height={h + (title ? 90 : 40)} rx={24} fill="#FFFFFF" opacity={0.92} {...ink(4)} />
    {title && <text x={-w / 2} y={-h / 2 - 18} fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: 32 }}>{title}</text>}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#F1EFE8" {...ink(4)} />
    {(() => { let cx = -w / 2
      return parts.map((p, i) => { const pw = w * p.w, x0 = cx; cx += pw
        return <g key={i}>
          <rect x={x0} y={-h / 2} width={pw * clamp01(p.k)} height={h} fill={p.col} />
          {p.k > 0.7 && p.txt && <text x={x0 + pw / 2} y={2} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Anton', fontSize: pw > 240 ? 44 : 34 }}>{p.txt}</text>}
          {p.k > 0.7 && <text x={x0 + pw / 2} y={38} textAnchor="middle" fill="#FFFFFF" style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: pw > 200 ? 24 : 18 }}>{p.label}</text>}
          {i > 0 && <path d={`M${x0} ${-h / 2} V${h / 2}`} stroke={INK} strokeWidth={3} />}
        </g> }) })()}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="none" {...ink(4)} />
  </g>
)
// # street camera: framed low so the lot, the road and the front lawns fill the frame (house roof ≈ screen 700)
const SC = { y: 1010, z: 0.92 }

// ============================================================ the shots
// s1 — "One down payment, five houses": you hold one cash bundle; five houses pop up along Maple Street
const S1: InkShot = ({ f }) => {
  const five = at('s1', 3)
  return <g>
    <Cam x={keyed(f, [[0, 900], [five, 940]])} y={keyed(f, [[0, 1080], [five, 1060]])} z={keyed(f, [[0, 0.6], [five, 0.56]])}>
      <Street f={f} w={2000}>
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${60 + i * 420} ${HY}) scale(${popS(f, five + i * 3)})`}>
          <RHouse x={0} y={0} s={0.62} fix={1} roof={1} paint={1} lit={1} f={f} col={HOUSE_COLS[i]} num={String(10 + i * 2)} />
        </g>)}
        {[-140, 1980].map((lx) => <LampPost key={lx} x={lx} y={GROUND.walk + 20} />)}
        <ParkedCar x={1500} y={GROUND.road + 120} col="#E27D5F" s={0.9} />
        <Actor look="hero" pose={POSES.cash} face={f < five ? 'smile' : 'grin'} x={900} y={FEET + 260} s={1.3} f={f} seed={1}
          held={(h) => <Cash x={h.r[0]} y={h.r[1] - 40} s={0.6} band="DOWN PAYMENT" />} />
      </Street>
    </Cam>
    <Slam x={540} y={640} text="5" k={slamS(f, five)} size={230} />
    <Pill x={540} y={770} text="HOUSES" cal={false} k={popS(f, five + 8)} />
  </g>
}
// s2 — "a trick": a magician's hat on the sidewalk pops a house out; "rental business": FOR RENT signs appear on
//      the lawns; "step by step": five numbered stepping stones light up on the path to a front door
const S2: InkShot = ({ f }) => {
  const trick = at('s2', 4), biz = at('s2', 12), steps = at('s2', 18)
  return <g>
    <Cam x={keyed(f, [[at('s2'), 560], [biz, 600], [steps, 620]])} y={keyed(f, [[at('s2'), 1060], [steps, SC.y]])} z={keyed(f, [[at('s2'), 0.98], [biz, 0.9], [steps, 0.92]])}>
      <Street f={f}>
        <RHouse x={-80} y={HY} s={0.9} fix={1} roof={1} paint={1} col={HOUSE_COLS[1]} num="8" mailbox={false} />
        <RHouse x={1200} y={HY} s={0.9} fix={1} roof={1} paint={1} col={HOUSE_COLS[2]} num="12" mailbox={false} />
        <YardSign x={250} y={HY} k={popS(f, biz) * 0.8} top="FOR RENT" />
        <YardSign x={900} y={HY} k={popS(f, biz + 5) * 0.8} top="FOR RENT" />
        {/* # stepping stones up the lawn */}
        {[0, 1, 2, 3, 4].map((i) => { const on = f >= steps + i * 3
          return <g key={i} transform={`translate(${560 + (i - 2) * 40} ${GROUND.walk - 30 - i * 62}) scale(${1 - i * 0.08})`}>
            <ellipse rx={74} ry={24} fill={on ? [C.gold, C.money, '#8FB7E8', '#F29AC2', '#B9A3E8'][i] : '#DCD6C4'} {...ink(3)} />
            {on && <text x={0} y={12} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 36 }}>{i + 1}</text>}
          </g> })}
        <LampPost x={980} y={GROUND.walk + 20} />
        {/* # the top hat */}
        <g transform={`translate(760 ${GROUND.walk + 40}) scale(${popS(f, trick)})`}>
          <ellipse rx={130} ry={28} fill="#2B2B33" {...ink()} />
          <path d="M-84 0 V-180 H84 V0Z" fill="#2B2B33" {...ink()} />
          <rect x={-84} y={-60} width={168} height={32} fill={RED} {...ink(3)} />
          <g transform={`translate(0 ${-180 - 150 * fly(f, trick + 6, 12)}) scale(${0.28 * popS(f, trick + 6)})`}><RHouse x={0} y={0} fix={1} roof={1} paint={1} lit={1} mailbox={false} /></g>
        </g>
        <Actor look="hero" pose={poseAt(f, [[0, 'shrug'], [biz, 'present'], [steps, 'point']])} face={f < biz ? 'smug' : 'grin'} x={330} y={FEET} s={0.9} f={f} seed={2} />
      </Street>
    </Cam>
    <Sparkles x={780} y={880} f={f} at={trick + 6} spread={180} n={6} />
    <Burst x={800} y={640} w={240} text="TRICK?" k={popS(f, trick) * (1 - fly(f, biz, 6))} size={50} />
  </g>
}
// s3 + s4 — step one: you walk up Maple Street to a run-down house; FOR SALE $120,000
const S3: InkShot = ({ f }) => {
  const house = at('s4', 3), price = at('s4', 8)
  const hx = keyed(f, [[at('s3'), -40], [house, 260]])
  return <g>
    <Cam x={keyed(f, [[at('s3'), 440], [house, 600], [price, 640]])} y={keyed(f, [[at('s3'), 1040], [price, SC.y]])} z={keyed(f, [[at('s3'), 0.84], [house, 0.9], [price, SC.z]])}>
      <Street f={f}>
        <Tree x={-40} y={HY} s={1.0} f={f} />
        <RHouse x={620} y={HY} s={1.0} f={f} num="14" />
        <RHouse x={1400} y={HY} s={0.9} fix={1} roof={1} paint={1} col={HOUSE_COLS[3]} num="16" mailbox={false} />
        <YardSign x={1050} y={GROUND.walk - 10} k={popS(f, at('s4', 5))} top="FOR SALE" sub="$120,000" />
        <LampPost x={140} y={GROUND.walk + 20} />
        <ParkedCar x={1180} y={GROUND.road + 120} col="#8FB7E8" s={0.9} flip />
        {/* # crow on the old roof */}
        <g transform={`translate(520 ${HY - 470})`}>
          <ellipse rx={36} ry={24} fill="#2B2B33" {...ink(3)} /><circle cx={30} cy={-20} r={16} fill="#2B2B33" {...ink(3)} />
          <path d={`M44 -20 l18 ${Math.sin(f / 4) > 0 ? 4 : -2} l-18 6Z`} fill={C.gold} {...ink(2)} />
        </g>
        <Actor look="hero" pose={f < house ? walkPose(f) : poseAt(f, [[house, 'idle'], [house + 6, 'point']])} face={f < house ? 'smile' : 'shock'} x={hx} y={FEET} s={0.85} f={f} seed={3} />
      </Street>
    </Cam>
    <Mark x={300} y={900} k={popS(f, house + 4)} ch="!" />
    <Slam x={540} y={640} text="$120,000" k={slamS(f, price)} size={150} />
  </g>
}
// s5 — in your kitchen: you take $24,000 out of the savings jar (the price bar fills the gold "you" part)
// s6 — cut to Maple Bank: the loan officer hands over the mortgage for the other $96,000 (the blue part)
const S5: InkShot = ({ f }) => {
  const you = at('s5', 2), dp = at('s5', 9)
  return <g>
    <Cam x={keyed(f, [[at('s5'), 560], [dp, 600]])} y={keyed(f, [[at('s5'), 1150], [dp, 1120]])} z={keyed(f, [[at('s5'), 1.0], [you, 1.06]])}>
      <Home f={f}>
        <Jar x={500} y={1262} s={0.9} label="SAVINGS" fill={lerp2(0.85, 0.5, fly(f, you, 12))} />
        <Calendar x={150} y={760} s={0.6} top="DEC" big="17" />
        <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [you, 'cash']])} face="grin" x={760} y={FEET} s={0.95} f={f} seed={4} flip
          held={(h) => f >= you ? <Cash x={h.r[0]} y={h.r[1] - 40} s={0.55} band="$24,000" /> : null} />
      </Home>
    </Cam>
    <SplitBar x={540} y={640} w={860} title="HOUSE PRICE  $120,000" k={popS(f, at('s5'))}
      parts={[{ w: 0.2, col: C.goldD, label: 'YOU', txt: '$24K', k: fly(f, you, 10) }, { w: 0.8, col: BANK, label: 'BANK LOAN', txt: '?', k: 0 }]} />
    <Slam x={300} y={860} text="$24,000" k={slamS(f, you)} size={120} col={C.goldD} colD="#8C5E10" />
    <Stamp x={300} y={990} text="DOWN PAYMENT" k={popS(f, dp)} r={-6} size={46} />
  </g>
}
const S6: InkShot = ({ f }) => {
  const lend = at('s6', 2), amt = at('s6', 6), mort = at('s6', 10)
  return <g>
    <Cam x={keyed(f, [[at('s6'), 520], [mort, 580]])} y={1120} z={keyed(f, [[at('s6'), 0.96], [amt, 1.02]])} sx={shake(f, amt, 6).x}>
      <Bank f={f}>
        <Actor look="buyer" pose={poseAt(f, [[0, 'idle'], [lend, 'present']])} face="smile" x={700} y={1430} s={0.85} f={f} seed={5} flip />
        <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [mort, 'hold']])} face={f < mort ? 'neutral' : 'grin'} x={250} y={FEET + 40} s={0.95} f={f} seed={6} />
        <LoanDoc x={lerp2(640, 420, fly(f, lend + 4, 14))} y={1180} s={0.5 * popS(f, lend)} r={-6} title="MORTGAGE" amount="$96,000" />
      </Bank>
    </Cam>
    <SplitBar x={540} y={640} w={860} title="HOUSE PRICE  $120,000" k={1}
      parts={[{ w: 0.2, col: C.goldD, label: 'YOU', txt: '$24K', k: 1 }, { w: 0.8, col: BANK, label: 'BANK LOAN', txt: '$96,000', k: fly(f, amt, 14) }]} />
    <Stamp x={760} y={880} text="MORTGAGE" k={popS(f, mort)} r={5} size={52} col={BANK} />
  </g>
}
// s7 + s8 — step two: fix it up. Boards come off; on "kitchen" the front wall opens (doll-house) and the new kitchen
//           is in; on "roof" the wall closes and the new roof drops on; on "paint" a fresh coat wipes across.
const S7: InkShot = ({ f }) => {
  const spend = at('s8', 3), kit = at('s8', 11), roof = at('s8', 14), paint = at('s8', 17)
  const cut = f < kit ? 0 : f < roof ? fly(f, kit, 6) : 1 - fly(f, roof - 2, 6)
  const kitFix = f >= kit ? 1 : 0
  return <g>
    <Cam x={keyed(f, [[at('s7'), 600], [kit, 560], [roof, 620], [paint, 600]])} y={keyed(f, [[at('s7'), SC.y], [kit, 1060], [roof, 960], [paint + 14, SC.y]])} z={keyed(f, [[at('s7'), 0.88], [kit, 1.08], [roof, 0.98], [paint + 14, 0.9]])}>
      <Street f={f}>
        <RHouse x={1400} y={HY} s={0.9} fix={1} roof={1} paint={1} col={HOUSE_COLS[3]} num="16" mailbox={false} />
        <RHouse x={620} y={HY} s={1.0} fix={Math.max(fly(f, at('s7') + 6, 14), kitFix)} roof={fly(f, roof, 10)} paint={fly(f, paint, 26)} cut={cut} f={f} num="14" />
        <Ladder x={930} y={HY} h={420} />
        <Box x={240} y={HY + 10} label="TOOLS" />
        <Actor look="worker" pose={poseAt(f, [[0, 'hold'], [roof, 'pointUp']])} face="smile" x={1060} y={FEET} s={0.85} f={f + 5} seed={7} flip
          held={(h) => <Hammer x={h.r[0]} y={h.r[1] - 40} s={0.7} r={Math.sin(f / 2) * 30} />} />
        <Actor look="hero" pose={poseAt(f, [[0, 'hold'], [paint, 'cash']])} face="grin" x={150} y={FEET} s={0.85} f={f} seed={8}
          held={(h) => f >= paint ? <Roller x={h.r[0]} y={h.r[1] - 60} s={0.8} r={Math.sin(f / 3) * 20} /> : <Hammer x={h.r[0]} y={h.r[1] - 40} s={0.8} r={Math.sin(f / 2) * 30} />} />
      </Street>
    </Cam>
    <Slam x={300} y={660} text="$25,000" k={slamS(f, spend)} size={130} />
    <Pill x={300} y={770} text="REPAIRS" cal={false} k={popS(f, spend + 8)} />
    <Burst x={800} y={660} w={230} text="NEW KITCHEN" k={popS(f, kit) * (1 - fly(f, roof, 6))} size={38} />
    <Burst x={800} y={660} w={200} text="NEW ROOF" k={popS(f, roof) * (1 - fly(f, paint, 6))} size={42} />
    <Burst x={800} y={660} w={220} text="FRESH PAINT" k={popS(f, paint)} size={38} />
    <Sparkles x={560} y={1000} f={f} at={paint + 24} spread={320} n={8} />
  </g>
}
// s9 — "worth more": a neighbour stops to stare; the sign flips $120,000 → $200,000
const S9: InkShot = ({ f }) => {
  const more = at('s9', 7), now = at('s9', 11)
  return <g>
    <Cam x={keyed(f, [[at('s9'), 600], [now, 640]])} y={SC.y} z={keyed(f, [[at('s9'), 0.88], [more, 0.92], [now, 0.96]])} sx={shake(f, now, 7).x}>
      <Street f={f}>
        <RHouse x={620} y={HY} s={1.0} fix={1} roof={1} paint={1} f={f} num="14" />
        <RHouse x={1400} y={HY} s={0.9} fix={1} roof={1} paint={1} col={HOUSE_COLS[3]} num="16" mailbox={false} />
        <YardSign x={1050} y={GROUND.walk - 10} k={1} top="WORTH" sub={f < now ? '$120,000' : '$200,000'} col={f < now ? '#FFFFFF' : '#DDF3D2'} />
        <Actor look="guest2" pose={poseAt(f, [[0, 'idle'], [more, 'shock']])} face={f < more ? 'neutral' : 'shock'} x={1250} y={FEET} s={0.82} f={f} seed={9} flip />
        <Actor look="hero" pose={poseAt(f, [[0, 'present'], [now, 'cheer']])} face="grin" x={170} y={FEET} s={0.85} f={f} seed={10} />
      </Street>
    </Cam>
    <Mark x={900} y={880} k={popS(f, more)} ch="!" />
    <Slam x={540} y={640} text="$200,000" k={slamS(f, now)} size={150} col={GREEN} colD={GREEN_D} />
    <Sparkles x={560} y={960} f={f} at={more} spread={260} n={6} />
  </g>
}
// s10 — back at your kitchen table: the sum written in your notebook, $24,000 + $25,000 = $49,000
const S10: InkShot = ({ f }) => {
  const sum = at('s10', 5), own = at('s10', 10)
  const line = (k: number, y: number, t: string, col: string) => k > 0 && <text x={0} y={y} textAnchor="end" fill={col} opacity={k} style={{ fontFamily: 'Anton', fontSize: 64 }}>{t}</text>
  return <g>
    <Cam x={540} y={keyed(f, [[at('s10'), 1180], [sum, 1150]])} z={keyed(f, [[at('s10'), 1.0], [sum, 1.08], [own, 1.04]])}>
      <Home f={f}>
        {/* # notebook on the table */}
        <g transform="translate(560 1250) rotate(-4)">
          <rect x={-250} y={-330} width={500} height={330} rx={10} fill="#FFFFFF" {...ink()} />
          {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-230 ${-280 + i * 50} H230`} stroke="#B8D4EE" strokeWidth={3} />)}
          <path d="M-190 -330 V0" stroke="#F29A9A" strokeWidth={3} />
          <g transform="translate(200 0)">
            {line(popS(f, at('s10')), -230, '$24,000', INK)}
            {line(popS(f, at('s10') + 6), -170, '+ $25,000', INK)}
            {f >= sum && <path d="M-330 -140 H0" stroke={INK} strokeWidth={6} />}
            {line(popS(f, sum), -70, '$49,000', RED)}
          </g>
        </g>
        <g transform={`translate(${760 + Math.sin(f / 3) * 10} 1180) rotate(30)`}><rect x={-8} y={-110} width={16} height={130} fill={C.gold} {...ink(2)} /><path d="M-8 20 L0 44 L8 20Z" fill="#F3E9D2" {...ink(2)} /></g>
        <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [own, 'present']])} face={f < sum ? 'neutral' : 'smile'} x={130} y={FEET + 20} s={0.92} f={f} seed={11} />
      </Home>
    </Cam>
    <Slam x={540} y={660} text="$49,000" k={slamS(f, sum)} size={170} col={C.goldD} colD="#8C5E10" />
    <Pill x={540} y={790} text="YOUR MONEY IN" cal={false} k={popS(f, own)} />
  </g>
}
// s11 + s12 — step three: a moving truck, the family carries boxes in; FOR RENT → RENTED; lights on; $1,700 a month
const S11: InkShot = ({ f }) => {
  const fam = at('s12', 1), pay = at('s12', 7)
  const fx = keyed(f, [[fam, 1060], [pay, 820]])
  return <g>
    <Cam x={keyed(f, [[at('s11'), 640], [pay, 680]])} y={SC.y} z={keyed(f, [[at('s11'), 0.86], [pay, 0.92]])}>
      <Street f={f}>
        <RHouse x={560} y={HY} s={1.0} fix={1} roof={1} paint={1} lit={fly(f, pay, 12)} f={f} num="14" />
        <YardSign x={1000} y={GROUND.walk - 10} k={1} top={f < pay ? 'FOR RENT' : 'RENTED'} col={f < pay ? '#FFFFFF' : '#DDF3D2'} />
        <MovingTruck x={1300} y={GROUND.road + 150} s={0.85} />
        <Box x={1150} y={GROUND.walk + 40} s={0.9} label="KITCHEN" />
        <Actor look="roomie" pose={f < pay ? walkPose(f) : POSES.hold} face="smile" x={fx} y={FEET} s={0.85} f={f} seed={12} flip
          held={(h) => <Box x={(h.l[0] + h.r[0]) / 2} y={Math.min(h.l[1], h.r[1]) + 10} s={0.9} />} />
        <Actor look="guest2" pose={f < pay ? walkPose(f + 4) : POSES.wave} face="grin" x={fx + 220} y={FEET} s={0.8} f={f + 4} seed={13} flip />
        <Actor look="hero" pose={poseAt(f, [[0, 'wave'], [pay, 'thumbs']])} face="grin" x={160} y={FEET} s={0.85} f={f} seed={14} />
      </Street>
    </Cam>
    <Slam x={540} y={640} text="$1,700" k={slamS(f, pay)} size={160} col={GREEN} colD={GREEN_D} />
    <Pill x={540} y={760} text="A MONTH" k={popS(f, pay + 10)} />
  </g>
}
// s13 — doll-house view: the family lives inside; the $1,700 rent splits into mortgage, tax, insurance and LEFT OVER
const S13: InkShot = ({ f }) => {
  const m = at('s13', 4), t = at('s13', 7), ins = at('s13', 10), left = at('s13', 15)
  return <g>
    <Cam x={600} y={keyed(f, [[at('s13'), 1100], [left, 1060]])} z={keyed(f, [[at('s13'), 1.06], [left, 1.1]])}>
      <Street f={f}>
        <RHouse x={600} y={HY} s={1.0} fix={1} roof={1} paint={1} lit={1} cut={1} f={f} num="14"
          inside={<g>
            <Actor look="roomie" pose={POSES.relax} face="smile" x={110} y={-30} s={0.34} f={f} seed={15} />
            <Actor look="guest2" pose={POSES.wave} face="grin" x={-160} y={-30} s={0.32} f={f + 6} seed={16} flip />
          </g>} />
        <Jar x={1080} y={GROUND.walk + 10} s={0.75} label="YOU" fill={0.1 + 0.55 * fly(f, left + 4, 20)} />
        <Actor look="hero" pose={poseAt(f, [[0, 'present'], [left, 'cheer']])} face={f < left ? 'smile' : 'grin'} x={1250} y={FEET} s={0.8} f={f} seed={17} flip />
        {f >= left && [0, 1, 2, 3].map((i) => { const k = fly(f, left + i * 4, 14); return k > 0 && k < 1 ? <Coin key={i} x={lerp(760, 1080, k)} y={1060 + 320 * k - Math.sin(k * Math.PI) * 160} r={28} /> : null })}
      </Street>
    </Cam>
    <SplitBar x={540} y={650} w={880} title="RENT  $1,700 A MONTH" k={popS(f, at('s13'))}
      parts={[{ w: 0.41, col: BANK, label: 'MORTGAGE', txt: '$698', k: fly(f, m, 10) }, { w: 0.11, col: '#8A6FC9', label: 'TAX', k: fly(f, t, 8) },
        { w: 0.09, col: '#E07A3C', label: 'INS.', k: fly(f, ins, 8) }, { w: 0.39, col: GREEN, label: 'LEFT OVER', txt: '$669', k: fly(f, left, 10) }]} />
    <text x={540} y={760} textAnchor="middle" fill={INK} opacity={0.55 * popS(f, m)} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 24 }}>example numbers</text>
  </g>
}
// s14 + s15 — step four, refinance: at Maple Bank the officer rips up the OLD LOAN and slides you a NEW one
const S14: InkShot = ({ f }) => {
  const rep = at('s15', 3), nw = at('s15', 9)
  return <g>
    <Cam x={keyed(f, [[at('s14'), 520], [nw, 560]])} y={1120} z={keyed(f, [[at('s14'), 0.94], [rep, 1.02], [nw, 0.98]])} sx={shake(f, rep + 6, 6).x}>
      <Bank f={f}>
        <Actor look="buyer" pose={poseAt(f, [[0, 'present'], [rep, 'hold'], [nw, 'present']])} face="smile" x={720} y={1430} s={0.85} f={f} seed={18} flip />
        <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [nw, 'hold']])} face={f < nw ? 'neutral' : 'grin'} x={240} y={FEET + 40} s={0.95} f={f} seed={19} />
        <LoanDoc x={560} y={1080} s={0.62} r={-4} title="OLD LOAN" amount="$96,000" torn={fly(f, rep + 4, 10)} />
        {f >= nw && <LoanDoc x={lerp2(720, 420, fly(f, nw, 14))} y={1120} s={0.6 * popS(f, nw)} r={5} title="NEW LOAN" amount="?" col="#E9F7E3" />}
      </Bank>
    </Cam>
    <Burst x={560} y={660} w={220} text="RIIIP!" k={popS(f, rep + 6) * (1 - fly(f, nw, 8))} size={54} />
    <Stamp x={540} y={660} text="REFINANCE" k={popS(f, nw)} r={-5} size={70} col={BANK} />
  </g>
}
// s16 — "six months to a year": your kitchen window runs through the seasons while the calendar flips to 12;
//        then outside, the bank's appraiser measures the house: WORTH NOW $200,000
const S16: InkShot = ({ f }) => {
  const yr = at('s16', 4), ask = at('s16', 7), now = at('s16', 20)
  const season = fly(f, at('s16'), yr - at('s16') + 8)
  const outside = f >= ask
  return <g>
    {!outside ? <Cam x={600} y={keyed(f, [[at('s16'), 960], [yr, 980]])} z={keyed(f, [[at('s16'), 0.98], [yr, 1.02]])}>
      <Home f={f} season={season}>
        <Jar x={520} y={1262} s={0.75} label="SAVINGS" fill={0.35} />
        <g transform="translate(720 1262)"><rect x={-36} y={-80} width={72} height={80} rx={10} fill="#FFFFFF" {...ink(4)} /><path d="M36 -60 q34 4 0 40" stroke={INK} strokeWidth={6} fill="none" />{[0, 1].map((k) => <path key={k} d={`M${-12 + k * 20} -96 q-10 -20 0 -40`} stroke={INK} strokeWidth={3} fill="none" opacity={0.5} />)}</g>
        <Calendar x={330} y={820} s={0.9} top="MONTHS" big={String(Math.max(6, Math.round(lerp(6, 12, season))))} />
        {Array.from({ length: 6 }, (_, i) => { const k = fly(f, at('s16') + i * 4, 22); return k > 0 && k < 1 ? <FlyPage key={i} x={380 + (hash(i) - 0.5) * 700 * k} y={700 - 400 * k} r={k * 200 * (hash(i + 2) - 0.5)} s={0.6} /> : null })}
      </Home>
    </Cam> : <Cam x={keyed(f, [[ask, 640], [now, 680]])} y={SC.y} z={keyed(f, [[ask, 0.88], [now, 0.94]])}>
      <Street f={f}>
        <RHouse x={560} y={HY} s={1.0} fix={1} roof={1} paint={1} lit={1} f={f} num="14" />
        <ParkedCar x={1300} y={GROUND.road + 120} col={BANK} s={0.85} flip />
        <Actor look="buyer" pose={poseAt(f, [[ask, 'hold'], [now, 'point']])} face="neutral" x={1010} y={FEET} s={0.85} f={f} seed={20} flip
          held={(h) => <g><rect x={(h.l[0] + h.r[0]) / 2 - 50} y={Math.min(h.l[1], h.r[1]) - 80} width={100} height={130} rx={8} fill="#FFFFFF" {...ink(4)} /><rect x={(h.l[0] + h.r[0]) / 2 - 30} y={Math.min(h.l[1], h.r[1]) - 92} width={60} height={22} rx={6} fill={C.grey} {...ink(3)} /></g>} />
        <Actor look="hero" pose={POSES.idle} face="smile" x={170} y={FEET} s={0.85} f={f} seed={21} />
      </Street>
    </Cam>}
    {!outside && <Pill x={540} y={660} text="6–12 MONTHS" k={popS(f, yr)} />}
    {outside && <Stamp x={540} y={660} text="WORTH NOW: $200,000" k={popS(f, now)} r={-4} size={56} col={GREEN} />}
  </g>
}
// s17 + s18 — the bank lends up to 75% of the value: on the officer's screen the value bar shades 75% → $150,000
const S17: InkShot = ({ f }) => {
  const pct = at('s17', 6), calc = at('s18'), res = at('s18', 7)
  return <g>
    <Cam x={560} y={1140} z={keyed(f, [[at('s17'), 0.96], [pct, 1.0], [res, 0.98]])} sx={shake(f, res, 7).x}>
      <Bank f={f}>
        <Actor look="buyer" pose={poseAt(f, [[0, 'idle'], [pct, 'point']])} face="smile" x={720} y={1430} s={0.85} f={f} seed={22} flip />
        <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [res, 'cheer']])} face={f < res ? 'neutral' : 'grin'} x={240} y={FEET + 40} s={0.95} f={f} seed={23} />
      </Bank>
    </Cam>
    <SplitBar x={540} y={650} w={860} title="HOUSE VALUE  $200,000" k={popS(f, at('s17', 9))}
      parts={[{ w: 0.75, col: BANK, label: 'BANK LENDS 75%', txt: f < res ? '75%' : '$150,000', k: fly(f, pct, 16) }, { w: 0.25, col: '#C9CFD6', label: '', k: 1 }]} />
    <g opacity={popS(f, calc)}>
      <rect x={130} y={790} width={820} height={100} rx={20} fill="#FFFFFF" {...ink()} />
      <text x={540} y={862} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 58 }}>75% × $200,000 = <tspan fill={RED}>{f < res ? '?' : '$150,000'}</tspan></text>
    </g>
    <Stamp x={540} y={980} text="NEW LOAN" k={popS(f, res + 6)} r={-4} size={56} col={GREEN} />
  </g>
}
// s19 — $96,000 of the new loan goes to the old loan: three cash bundles slide across the desk; PAID OFF
const S19: InkShot = ({ f }) => {
  const go = at('s19'), paid = at('s19', 5)
  return <g>
    <Cam x={560} y={1140} z={keyed(f, [[go, 1.0], [paid, 1.06]])} sx={shake(f, paid, 7).x}>
      <Bank f={f}>
        <Actor look="buyer" pose={POSES.present} face="smile" x={720} y={1430} s={0.85} f={f} seed={24} flip />
        <LoanDoc x={760} y={1110} s={0.55} r={4} title="OLD LOAN" amount="$96,000" />
        {[0, 1, 2].map((i) => { const k = fly(f, go + 6 + i * 4, 16); return k > 0 ? <Cash key={i} x={lerp(300, 720, k)} y={1180 - Math.sin(k * Math.PI) * 120 - i * 14} s={0.4} r={k * 20} /> : null })}
        <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [paid, 'thumbs']])} face="grin" x={240} y={FEET + 40} s={0.95} f={f} seed={25} />
      </Bank>
    </Cam>
    <SplitBar x={540} y={650} w={860} title="NEW LOAN  $150,000" k={1}
      parts={[{ w: 0.64, col: BANK, label: 'PAYS OLD LOAN', txt: '$96,000', k: fly(f, go, 10) }, { w: 0.36, col: GREEN, label: 'THE REST', k: 0.35 }]} />
    <Stamp x={760} y={900} text="PAID OFF" k={popS(f, paid)} r={-10} size={64} col={GREEN} />
  </g>
}
// s20 — the rest lands in your bank account: POV, your hands hold the phone at your kitchen table
const S20: InkShot = ({ f }) => {
  const rest = at('s20', 3), fees = at('s20', 6), acct = at('s20', 10)
  return <g>
    <Cam x={600} y={1000} z={keyed(f, [[at('s20'), 1.16], [acct, 1.1], [acct + 3, 1.2]], (t) => t)} sx={shake(f, acct, 6).x}>
      <Home f={f}>
        <Jar x={300} y={1262} s={0.8} label="SAVINGS" fill={lerp2(0.4, 0.85, fly(f, acct + 4, 20))} />
      </Home>
    </Cam>
    <PovHands hx={540} hy={1390} spread={300} sleeve={HERO_SLEEVE} skin={HERO_SKIN}>
      <Phone x={540} y={1200} s={1.35} title="My Bank">
        <AppRow y={-170} label="Refinance" value="+$54,000" k={popS(f, rest)} col={GREEN} />
        <AppRow y={-90} label="Fees" value="−$4,000" k={popS(f, fees)} col={RED} />
        <g transform={`translate(0 40) scale(${popS(f, acct)})`}>
          <text x={0} y={-10} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 700, fontSize: 24 }}>BACK TO YOU</text>
          <text x={0} y={60} textAnchor="middle" fill={GREEN} style={{ fontFamily: 'Anton', fontSize: 72 }}>≈ $50,000</text>
        </g>
      </Phone>
    </PovHands>
    <MoneyRain f={f} at={acct + 4} x={540} w={1000} top={520} bottom={1300} n={10} s={0.55} />
    <Slam x={540} y={640} text="$50,000" k={slamS(f, acct)} size={150} col={GREEN} colD={GREEN_D} />
  </g>
}
// s21 — on your kitchen table a balance scale: PUT IN $49,000 vs BACK $50,000 — level
const S21: InkShot = ({ f }) => {
  const same = at('s21', 3), put = at('s21', 6)
  const tilt = keyed(f, [[at('s21'), 10], [same, 0]])
  return <g>
    <Cam x={560} y={1060} z={keyed(f, [[at('s21'), 0.94], [same, 0.98], [put, 0.96]])}>
      <Home f={f}>
        <g transform="translate(450 1262)">
          <path d="M0 0 V-300 M-80 0 H80" stroke={INK} strokeWidth={16} strokeLinecap="round" />
          <path d="M0 0 V-300" stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
          <g transform={`rotate(${tilt} 0 -300)`}>
            <path d="M-300 -300 H300" stroke={INK} strokeWidth={14} strokeLinecap="round" />
            {[[-300, 'PUT IN', '$49,000', C.goldD, at('s21')], [300, 'BACK', '$50,000', GREEN, put]].map(([px, lab, val, col, t0], i) => <g key={i} transform={`translate(${px} -300) rotate(${-tilt})`}>
              <path d="M-100 170 L0 0 L100 170" fill="none" stroke={INK} strokeWidth={4} />
              <path d="M-130 170 H130 Q110 220 0 220 Q-110 220 -130 170Z" fill="#C9D2DE" {...ink(4)} />
              <g transform={`scale(${popS(f, t0 as number)})`}><Cash x={0} y={124} s={0.55} /></g>
              <text x={0} y={-30} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 40 }}>{lab as string}</text>
              <text x={0} y={-80} textAnchor="middle" fill={col as string} style={{ fontFamily: 'Anton', fontSize: 54 }}>{val as string}</text>
            </g>)}
          </g>
        </g>
        <Actor look="hero" pose={poseAt(f, [[0, 'idle'], [same, 'thumbs']])} face="grin" x={980} y={FEET} s={0.85} f={f} seed={26} flip />
      </Home>
    </Cam>
    <Burst x={540} y={660} w={220} text="SAME!" k={popS(f, same)} size={56} />
  </g>
}
// s22 — you still own it: keys on your finger, the family waves from the window; rent still beats the bigger loan
const S22: InkShot = ({ f }) => {
  const own = at('s22', 2), cov = at('s22', 9)
  return <g>
    <Cam x={keyed(f, [[at('s22'), 580], [cov, 620]])} y={SC.y} z={keyed(f, [[at('s22'), 0.9], [cov, 0.94]])}>
      <Street f={f}>
        <RHouse x={620} y={HY} s={1.0} fix={1} roof={1} paint={1} lit={1} f={f} num="14" />
        <Actor look="guest2" pose={POSES.wave} face="grin" x={1000} y={FEET} s={0.78} f={f} seed={27} flip />
        <Actor look="hero" pose={POSES.cash} face="cool" x={170} y={FEET} s={0.85} f={f} seed={28}
          held={(h) => <g transform={`translate(${h.r[0]} ${h.r[1] - 30}) rotate(${Math.sin(f / 5) * 25})`}><circle r={26} fill="none" stroke={C.gold} strokeWidth={10} /><rect x={-8} y={20} width={16} height={60} fill={C.gold} {...ink(3)} /><rect x={8} y={60} width={20} height={10} fill={C.gold} /></g>} />
      </Street>
    </Cam>
    <Stamp x={540} y={980} text="STILL YOURS" k={popS(f, own)} r={-6} size={56} col={GREEN} />
    <SplitBar x={540} y={650} w={820} title="RENT  $1,700 A MONTH" k={popS(f, cov)}
      parts={[{ w: 0.84, col: BANK, label: 'NEW LOAN + TAX + INSURANCE', txt: '$1,423', k: fly(f, cov, 12) }, { w: 0.16, col: GREEN, label: 'LEFT', k: fly(f, cov + 10, 8) }]} />
  </g>
}
// s23 + s24 — step five: repeat. The same cash hops down Maple Street; each run-down house turns into a rental
const S23: InkShot = ({ f }) => {
  const take = at('s24', 1), again = at('s24', 9), two = at('s24', 10), three = at('s24', 12), five = at('s24', 13)
  const camX = keyed(f, [[at('s23'), 600], [take, 640], [two, 1200], [three, 1760], [five, 2360], [five + 34, 1500]], (t) => 1 - (1 - t) ** 2)
  const camZ = keyed(f, [[at('s23'), 0.9], [two, 0.86], [five, 0.8], [five + 34, 0.44]])
  const lots = [{ x: 600, at: -999 }, { x: 1200, at: two }, { x: 1760, at: three - 4 }, { x: 2300, at: three + 4 }, { x: 2860, at: five }]
  return <g>
    <Cam x={camX} y={keyed(f, [[at('s23'), SC.y], [five + 34, 1100]])} z={camZ}>
      <Street f={f} w={3300}>
        {lots.map((h, i) => { const k = i === 0 ? 1 : fly(f, h.at, 14)
          return <RHouse key={i} x={h.x} y={HY} s={0.86} fix={k} roof={k} paint={k} lit={k} f={f} col={HOUSE_COLS[i]} num={String(14 + i * 2)} mailbox={i % 2 === 0} /> })}
        {[900, 2030, 2580].map((lx) => <LampPost key={lx} x={lx} y={GROUND.walk + 20} />)}
        {f >= take && (() => { const tx = keyed(f, [[take, 600], [two, 1200], [three - 4, 1760], [three + 4, 2300], [five, 2860]])
          return <g transform={`translate(${tx} ${HY - 640 - Math.abs(Math.sin(f / 6)) * 80})`}><Cash x={0} y={0} s={0.55} band="SAME CASH" /></g> })()}
        <Actor look="hero" pose={f < again ? POSES.cash : walkPose(f)} face="grin" x={keyed(f, [[take, 320], [five, 2600]])} y={FEET} s={0.8} f={f} seed={29} />
      </Street>
    </Cam>
    {lots.slice(1).map((h, i) => { const sx = 540 + (h.x - camX) * camZ; return <Pill key={i} x={sx} y={700} text={`#${i + 2}`} cal={false} k={popS(f, h.at + 10) * (sx > 60 && sx < 1020 ? 1 : 0)} /> })}
    <SpeedLines x={980} y={1100} h={320} o={f > again && f < five ? 1 : 0} dir={1} f={f} />
    <Slam x={540} y={640} text="5 HOUSES" k={slamS(f, five + 6)} size={150} />
  </g>
}
// s25 + s26 — B·R·R·R·R: the letters pop as signs over five houses on each word; "rehab" = the hammer;
//              "burr" → it starts to snow and you shiver (the pun), THE BRRRR METHOD stamp
const LETTERS = [['B', 'BUY'], ['R', 'REHAB'], ['R', 'RENT'], ['R', 'REFINANCE'], ['R', 'REPEAT']]
const S25: InkShot = ({ f }) => {
  const rehabDef = at('s25', 5), burr = at('s26', 5)
  return <g>
    <Cam x={1000} y={1080} z={keyed(f, [[at('s25'), 0.56], [burr, 0.58], [burr + 3, 0.64]], (t) => t)} sx={shake(f, burr, 8).x}>
      <Street f={f} w={2100} night={f < burr ? 0 : 0.25}>
        {[0, 1, 2, 3, 4].map((i) => <RHouse key={i} x={120 + i * 440} y={HY} s={0.66} fix={1} roof={1} paint={1} lit={1} f={f} col={HOUSE_COLS[i]} num={String(14 + i * 2)} mailbox={false} />)}
        <Actor look="hero" pose={f < burr ? poseAt(f, [[0, 'present'], [rehabDef, 'point']]) : POSES.shock} face={f < burr ? 'smile' : 'shock'} x={1000} y={FEET + 200} s={1.2} f={f} seed={30}
          held={(h) => f >= rehabDef && f < burr ? <Hammer x={h.r[0]} y={h.r[1] - 40} s={0.9} r={Math.sin(f / 3) * 30} /> : null} />
        <Snow f={f} k={fly(f, burr, 8)} />
      </Street>
    </Cam>
    {LETTERS.map(([l, word], i) => { const on = at('s25', i), hl = i === 1 && f >= rehabDef && f < burr
      return <g key={i} transform={`translate(${140 + i * 200} ${hl ? 690 : 720}) scale(${popS(f, on) * (hl ? 1.12 : 1)})`}>
        <rect x={-82} y={-100} width={164} height={196} rx={18} fill={hl ? C.gold : '#FFFFFF'} {...ink()} />
        <text x={0} y={26} textAnchor="middle" fill={i === 0 ? RED : INK} style={{ fontFamily: 'Anton', fontSize: 110 }}>{l}</text>
        <text x={0} y={78} textAnchor="middle" fill={INK} style={{ fontFamily: 'Manrope', fontWeight: 800, fontSize: word.length > 6 ? 20 : 26 }}>{word}</text>
      </g> })}
    <Burst x={820} y={980} w={190} text="BRRR!" k={popS(f, burr)} size={46} />
    <Stamp x={540} y={900} text="THE BRRRR METHOD" k={popS(f, burr)} r={-5} size={60} />
  </g>
}
// s27 — the catch: late night at the kitchen table, you check the numbers on a calculator, bills spread out
const S27: InkShot = ({ f }) => {
  const num = at('s27', 6)
  return <g>
    <Cam x={560} y={keyed(f, [[at('s27'), 1120], [num, 1150]])} z={keyed(f, [[at('s27'), 1.04], [num, 1.0], [num + 3, 1.1]], (t) => t)}>
      <Home f={f} night>
        {[[420, 1250, -12], [520, 1240, 8], [640, 1252, -4]].map(([bx, by, r], i) => <g key={i} transform={`translate(${bx} ${by}) rotate(${r})`}><rect x={-60} y={-14} width={120} height={20} fill="#FFFFFF" {...ink(2)} /></g>)}
        <Actor look="hero" pose={POSES.hold} face="worried" x={760} y={FEET} s={0.95} f={f} seed={31} flip
          held={(h) => <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.min(h.l[1], h.r[1]) - 70})`}>
            <rect x={-80} y={-110} width={160} height={200} rx={14} fill="#E4E8EE" {...ink()} />
            <rect x={-62} y={-94} width={124} height={56} rx={6} fill="#BFF5EE" {...ink(3)} />
            <text x={0} y={-50} textAnchor="middle" fill={INK} style={{ fontFamily: 'Anton', fontSize: 40 }}>{f < num ? '0' : '???'}</text>
            {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-56 + (i % 3) * 40} y={-20 + Math.floor(i / 3) * 44} width={32} height={34} rx={5} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />)}
          </g>} />
      </Home>
    </Cam>
    <Burst x={330} y={680} w={280} text="THE CATCH" k={popS(f, at('s27'))} size={50} />
    <Mark x={620} y={820} k={popS(f, num)} ch="?" />
  </g>
}
// s28 — the risks, each in its own place on Maple Street:
//   "repairs" → the contractor unrolls a receipt that hits the ground; "nobody rents" → the doll-house is empty, FOR RENT,
//   a tumbleweed rolls; "rates go up" → the bank's rate board ticks up; "stuck" → your cash chained to the front door.
const S28: InkShot = ({ f }) => {
  const rep = at('s28', 2), nob = at('s28', 8), rates = at('s28', 15), stuck = at('s28', 21)
  return <g>
    {f < nob ? <Cam x={600} y={SC.y} z={0.94}>
      <Street f={f}>
        <RHouse x={620} y={HY} s={1.0} fix={1} roof={1} paint={1} f={f} num="14" />
        <Actor look="worker" pose={POSES.holdUp} face="smug" x={1060} y={FEET} s={0.85} f={f} seed={32} flip
          held={(h) => <g transform={`translate(${(h.l[0] + h.r[0]) / 2} ${Math.min(h.l[1], h.r[1]) - 40})`}>
            <rect x={-80} y={-10} width={160} height={40 + 520 * fly(f, rep + 4, 22)} fill="#FFFFFF" {...ink(3)} />
            {Array.from({ length: Math.round(12 * fly(f, rep + 4, 22)) }, (_, i) => <g key={i}><rect x={-64} y={20 + i * 42} width={70} height={9} rx={4} fill="#D9D6CC" /><text x={64} y={32 + i * 42} textAnchor="end" fill={RED} style={{ fontFamily: 'Anton', fontSize: 28 }}>$$$</text></g>)}
          </g>} />
        <Actor look="hero" pose={POSES.shock} face="shock" x={180} y={FEET} s={0.85} f={f} seed={33} />
      </Street>
    </Cam> : f < rates ? <Cam x={600} y={keyed(f, [[nob, 1060], [rates, 1080]])} z={1.04}>
      <Street f={f}>
        <RHouse x={600} y={HY} s={1.0} fix={1} roof={1} paint={1} cut={1} empty f={f} num="14" />
        <YardSign x={1060} y={GROUND.walk - 10} k={1} top="FOR RENT" />
        <g transform={`translate(${-100 + ((f - nob) * 10) % 1300} ${GROUND.walk + 10 - Math.abs(Math.sin(f / 4)) * 50}) rotate(${f * 12})`}>
          <circle r={44} fill="none" stroke="#A07850" strokeWidth={8} /><circle r={24} fill="none" stroke="#A07850" strokeWidth={6} /><path d="M-40 0 H40 M0 -40 V40" stroke="#A07850" strokeWidth={5} /></g>
      </Street>
    </Cam> : f < stuck ? <Cam x={0} y={1080} z={1.3}>
      <Bank f={f} rate={f < rates + 8 ? '7.9%' : f < rates + 16 ? '8.6%' : '9.4%'} rateUp={fly(f, rates + 4, 14)} />
    </Cam> : <Cam x={620} y={SC.y} z={keyed(f, [[stuck, 0.96], [stuck + 3, 1.08]], (t) => t)} sx={shake(f, stuck, 8).x}>
      <Street f={f}>
        <RHouse x={620} y={HY} s={1.0} fix={1} roof={1} paint={1} lit={0.3} f={f} num="14" />
        <g transform={`translate(620 ${HY - 130}) scale(${popS(f, stuck)})`}>
          <Cash x={0} y={0} s={0.8} band="YOUR MONEY" />
          <path d="M-210 -70 L210 70 M-210 70 L210 -70" stroke="#8A8F98" strokeWidth={22} strokeLinecap="round" strokeDasharray="34 12" />
          <rect x={-40} y={-30} width={80} height={70} rx={10} fill={C.gold} {...ink(4)} />
          <path d="M-24 -30 V-60 Q0 -86 24 -60 V-30" fill="none" stroke={INK} strokeWidth={8} />
        </g>
        <Actor look="hero" pose={POSES.sad} face="sad" x={170} y={FEET} s={0.85} f={f} seed={34} />
      </Street>
    </Cam>}
    {f < nob && <Stamp x={540} y={660} text="REPAIRS: $$$" k={popS(f, rep)} r={-5} size={60} />}
    {f >= nob && f < rates && <Stamp x={540} y={660} text="NO TENANT" k={popS(f, nob)} r={-5} size={64} />}
    {f >= rates && f < stuck && <Stamp x={540} y={660} text="RATES UP" k={popS(f, rates)} r={-5} size={64} />}
    {f >= stuck && <Stamp x={540} y={660} text="STUCK" k={popS(f, stuck)} r={-6} size={90} />}
  </g>
}
// s29 — the first house is the hardest: the steep side of a hill with house #1 on top; the next four sit down an
//        easy slope; you roll a big cash ball up the steep side
const S29: InkShot = ({ f }) => {
  const first = at('s29', 2), hard = at('s29', 7)
  const climb = fly(f, at('s29'), hard - at('s29') + 10)
  return <g>
    <Cam x={keyed(f, [[at('s29'), 460], [hard, 540]])} y={keyed(f, [[at('s29'), 1120], [hard, 1080]])} z={keyed(f, [[at('s29'), 0.9], [hard, 0.96]])}>
      <rect x={-400} y={0} width={2000} height={2400} fill={C.sky} />
      {[[100, 520], [900, 460], [1300, 600]].map(([cx, cy], i) => <g key={i} transform={`translate(${(cx + f * 0.5) % 1600 - 200} ${cy})`}><path d="M-110 20 Q-120 -20 -76 -22 Q-70 -62 -24 -58 Q0 -92 44 -66 Q90 -70 92 -26 Q130 -20 120 20Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>)}
      <path d="M-400 1300 Q200 1200 700 1260 T1600 1240 V2400 H-400Z" fill={C.hill} stroke={INK} strokeWidth={4} />
      <path d="M-400 1760 L420 840 L1600 1460 V2400 H-400Z" fill={C.grass} {...ink()} />
      <path d="M-400 1760 L420 840 L1600 1460 V2400 H-400Z" {...H(0.06)} />
      {Array.from({ length: 14 }, (_, i) => { const x = -300 + i * 130, y = x < 420 ? 1760 - (x + 400) * 1.12 + 80 : 840 + (x - 420) * 0.52 + 80
        return <path key={i} d={`M${x - 10} ${y} L${x - 4} ${y - 16} L${x} ${y} L${x + 5} ${y - 20} L${x + 10} ${y}`} stroke={C.grassD} strokeWidth={4} fill="none" /> })}
      <path d="M420 860 L560 940 L700 1012 L860 1096 L1040 1190" stroke="#DCD6C4" strokeWidth={30} fill="none" strokeLinecap="round" />
      <g transform={`translate(420 850) scale(${popS(f, first)})`}><RHouse x={0} y={0} s={0.42} fix={1} roof={1} paint={1} lit={1} f={f} mailbox={false} /></g>
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${650 + i * 230} ${980 + i * 120})`}><RHouse x={0} y={0} s={0.32} fix={1} roof={1} paint={1} lit={1} f={f} col={HOUSE_COLS[i + 1]} mailbox={false} /></g>)}
      {[[-120, 1700], [1300, 1500]].map(([tx, ty], i) => <Tree key={i} x={tx} y={ty} s={0.9} f={f} />)}
      {(() => { const px = lerp(-60, 250, climb), py = lerp(1700, 1080, climb)
        return <g>
          <Actor look="hero" pose={POSES.hold} face="worried" x={px - 130} y={py + 140} s={0.6} f={f} seed={35} />
          <g transform={`translate(${px} ${py}) rotate(${climb * 220})`}><circle r={84} fill={C.money} {...ink()} /><circle r={60} fill="none" stroke={C.moneyD} strokeWidth={5} /><text x={0} y={24} textAnchor="middle" fill={C.moneyD} style={{ fontFamily: 'Anton', fontSize: 74 }}>$</text></g>
        </g> })()}
    </Cam>
    <Pill x={420} y={700} text="HOUSE #1" cal={false} k={popS(f, first)} />
    <Stamp x={760} y={820} text="HARDEST" k={popS(f, hard)} r={-6} size={70} />
  </g>
}
// s30 — CTA: dusk on Maple Street, all five houses lit, street lamps on, you wave
const S30: InkShot = ({ f }) => (
  <g>
    <Cam x={keyed(f, [[at('s30'), 920], [at('s30', 3) + 30, 960]])} y={1080} z={keyed(f, [[at('s30'), 0.6], [at('s30', 3) + 30, 0.58]])}>
      <Street f={f} w={2000} night={0.65}>
        {[0, 1, 2, 3, 4].map((i) => <RHouse key={i} x={60 + i * 420} y={HY} s={0.62} fix={1} roof={1} paint={1} lit={1} f={f} col={HOUSE_COLS[i]} num={String(14 + i * 2)} mailbox={false} />)}
        {[-150, 270, 690, 1110, 1530, 1950].map((lx) => <LampPost key={lx} x={lx} y={GROUND.walk + 20} lit={1} />)}
        <Actor look="hero" pose={POSES.wave} face="grin" x={920} y={FEET + 260} s={1.3} f={f} seed={36} />
      </Street>
    </Cam>
    <Sparkles x={540} y={900} f={f} at={at('s30')} spread={420} n={8} />
  </g>
)

// ============================================================ the cut list + sound
const SHOTS: [number, InkShot][] = [
  [0, S1], [at('s2'), S2], [at('s3'), S3], [at('s5'), S5], [at('s6'), S6], [at('s7'), S7], [at('s9'), S9], [at('s10'), S10],
  [at('s11'), S11], [at('s13'), S13], [at('s14'), S14], [at('s16'), S16], [at('s17'), S17], [at('s19'), S19],
  [at('s20'), S20], [at('s21'), S21], [at('s22'), S22], [at('s23'), S23], [at('s25'), S25], [at('s27'), S27],
  [at('s28'), S28], [at('s29'), S29], [at('s30'), S30],
]
type Sfx = [number, string, number]
export const SFX: Sfx[] = [
  [0, 'whoosh', 0.3], ...[0, 1, 2, 3, 4].map((i): Sfx => [at('s1', 3) + i * 3, 'pop', 0.25]), [at('s1', 3), 'impact', 0.5],
  [at('s2'), 'swish', 0.3], [at('s2', 4), 'pop', 0.35], [at('s2', 4) + 6, 'chime', 0.35], [at('s2', 12), 'pop', 0.3], [at('s2', 12) + 5, 'pop', 0.3], ...[0, 1, 2, 3, 4].map((i): Sfx => [at('s2', 18) + i * 3, 'thump', 0.22]),
  [at('s3'), 'whoosh', 0.35], [at('s4', 3), 'thud', 0.4], [at('s4', 5), 'pop', 0.35], [at('s4', 8), 'impact', 0.5],
  [at('s5'), 'swish', 0.3], [at('s5', 2), 'cash', 0.45], [at('s5', 9), 'thud', 0.4],
  [at('s6'), 'whoosh', 0.3], [at('s6', 2), 'pop', 0.3], [at('s6', 6), 'impact', 0.45], [at('s6', 10), 'thud', 0.4],
  [at('s7'), 'whoosh', 0.35], [at('s7') + 8, 'crack', 0.35], [at('s8', 3), 'impact', 0.45], [at('s8', 11), 'swish', 0.35], [at('s8', 11) + 4, 'pop', 0.35], [at('s8', 14), 'thud', 0.45], [at('s8', 17), 'swish', 0.4], [at('s8', 17) + 24, 'chime', 0.35],
  [at('s9'), 'swish', 0.3], [at('s9', 7), 'ding', 0.4], [at('s9', 11), 'impact', 0.5],
  [at('s10'), 'pop', 0.3], [at('s10') + 6, 'pop', 0.3], [at('s10', 5), 'impact', 0.5], [at('s10', 10), 'softpop', 0.35],
  [at('s11'), 'whoosh', 0.35], [at('s12', 1), 'pop', 0.3], [at('s12', 7), 'cash', 0.45], [at('s12', 7) + 2, 'thud', 0.4], [at('s12', 7) + 10, 'pop', 0.3],
  [at('s13'), 'swish', 0.3], [at('s13', 4), 'click', 0.35], [at('s13', 7), 'click', 0.35], [at('s13', 10), 'click', 0.35], ...[0, 1, 2, 3].map((i): Sfx => [at('s13', 15) + 14 + i * 4, 'coin', 0.3]),
  [at('s14'), 'whoosh', 0.35], [at('s15', 3) + 6, 'crack', 0.45], [at('s15', 9), 'swish', 0.35], [at('s15', 9) + 4, 'thud', 0.35],
  [at('s16'), 'swish', 0.3], ...Array.from({ length: 6 }, (_, i): Sfx => [at('s16') + i * 4, 'flutter', 0.22]), [at('s16', 7), 'whoosh', 0.35], [at('s16', 20), 'thud', 0.45],
  [at('s17'), 'swish', 0.3], [at('s17', 6), 'riser', 0.3], [at('s18'), 'pop', 0.3], [at('s18', 7), 'impact', 0.5], [at('s18', 7) + 6, 'pop', 0.3],
  [at('s19'), 'swish', 0.3], ...[0, 1, 2].map((i): Sfx => [at('s19') + 6 + i * 4, 'flutter', 0.25]), [at('s19', 5), 'thud', 0.5],
  [at('s20'), 'swish', 0.3], [at('s20', 3), 'pop', 0.3], [at('s20', 6), 'pop', 0.3], [at('s20', 10), 'cash', 0.5], [at('s20', 10) + 4, 'impact', 0.45],
  [at('s21'), 'pop', 0.3], [at('s21', 3), 'ding', 0.45], [at('s21', 6), 'pop', 0.3],
  [at('s22'), 'whoosh', 0.35], [at('s22', 2), 'thud', 0.4], [at('s22', 9), 'click', 0.35],
  [at('s23'), 'swish', 0.3], [at('s24', 1), 'cash', 0.35], [at('s24', 9), 'whoosh', 0.4], [at('s24', 10), 'pop', 0.4], [at('s24', 12) - 4, 'pop', 0.4], [at('s24', 12) + 4, 'pop', 0.4], [at('s24', 13), 'pop', 0.4], [at('s24', 13) + 6, 'impact', 0.5],
  ...[0, 1, 2, 3, 4].map((i): Sfx => [at('s25', i), 'thump', 0.3]), [at('s25', 5), 'ding', 0.35], [at('s26', 5), 'impact', 0.45], [at('s26', 5) + 3, 'glitch', 0.25],
  [at('s27'), 'whoosh', 0.35], [at('s27', 6), 'pop', 0.35],
  [at('s28', 2), 'pop', 0.35], [at('s28', 2) + 4, 'flutter', 0.3], [at('s28', 8), 'whoosh', 0.35], [at('s28', 8) + 2, 'thud', 0.35], [at('s28', 15), 'whoosh', 0.3], [at('s28', 15) + 8, 'tick', 0.3], [at('s28', 15) + 16, 'tick', 0.3], [at('s28', 21), 'impact', 0.55], [at('s28', 21) + 3, 'crack', 0.35],
  [at('s29'), 'swish', 0.3], [at('s29', 2), 'pop', 0.35], [at('s29', 7), 'thud', 0.45],
  [at('s30'), 'chime', 0.4], [at('s30', 2), 'softpop', 0.3],
]

export const InkBrrrr = makeInkReel({
  frames: DATA.frames, voice: DATA.voice, words: W, sentences: DATA.sentences,
  shots: SHOTS, sfx: SFX, halftone: [at('s23')],
})
void Confetti; void Bush; void H
