// ============================================================
// AWX part b — AI water redraw, s25–s47.
// awr-tap (s25–s28): step 2: you might picture seawater or dirty river water — mostly (at Google) not; 2024: 78% of the
//   water Google's data centers took in was potable (clean enough to drink); often bought from the local city water
//   system, just like the houses around them; key: your answer can come from anywhere, but the water is always taken
//   from one exact place.
// awr-dalles (s29–s36): The Dalles, a small city on the Columbia River in Oregon, where Google runs data centers; for
//   years the city kept Google's water use secret; a local newspaper asked, the city sued the newspaper, Google paid
//   >$100,000 toward the case; late 2022 case dropped, numbers came out; 2021: 355M gallons = 29% of the whole city's
//   water, nearly 3× five years earlier; Google agreed to pay for a $28.5M upgrade of the city's water system and handed
//   some water rights to the city; not the planet running dry — one town's pipes and wells shared between homes and one
//   giant customer.
// awr-lena (s37–s41): how much does one question use? shrink to your screen; step 3: Lena (made-up example) asks 20
//   questions a day; 2025 Google: typical Gemini text question 0.26 mL ≈ 5 drops; OpenAI's boss: ChatGPT ≈ 1/15 of a
//   teaspoon; Lena's 20 → ~100 drops a day ≈ 1 teaspoon.
// awr-hidden (s42–s47): only the data-center water; a second hidden part: electricity from power plants that cool
//   themselves with water; Berkeley Lab: where US data centers sit, 1 kWh uses up ~4.5 L; one Gemini question 0.24 Wh →
//   ~1 more mL at the plant; both parts ≈ 1.3 mL ≈ 25 drops; Lena's 20 ≈ 27 mL a day, just under 2 tablespoons.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { Drop, Puff, DC, CoolTower, WAT, WAT2 } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # a measuring spoon with a fill level 0..1
const Spoon: React.FC<{ x: number; y: number; s?: number; fill: number; label?: string }> = ({ x, y, s = 1, fill, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={60} y={-14} width={300} height={28} rx={14} fill="#B8C0CC" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={90} ry={60} fill="#E8ECF2" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={6} rx={78 * Math.sqrt(clamp01(fill))} ry={48 * Math.sqrt(clamp01(fill))} fill={WAT} opacity={0.85} />
    {label && <text x={0} y={110} textAnchor="middle" style={BB(40)} fill={INK}>{label}</text>}
  </g>
)

// ------------------------------------------------------------ awr-tap (s25–s28)
const KT = {
  s25: 's25', step: 's25:step', two: 's25:two', picture: 's25:picture', seawater: 's25:seawater', dirty: 's25:dirty', river: 's25:river', mostly: 's25:mostly', google: 's25:google', don: "s25:don't",
  s26: 's26', percent: 's26:percent', water: 's26:water', potable: 's26:potable', means: 's26:means', clean: 's26:clean', drink: 's26:drink',
  s27: 's27', often: 's27:often', buy: 's27:buy', local: 's27:local', city: 's27:city', system: 's27:system', houses: 's27:houses', around: 's27:around',
  s28: 's28', key: 's28:key', part: 's28:part', answer: 's28:answer', anywhere: 's28:anywhere', water28: 's28:water', always: 's28:always', taken: 's28:taken', exact: 's28:exact', place: 's28:place',
}
const Tap: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KT)
  const shot = cut(f, [[0, 'guess'], [q.s26 - 4, 'potable'], [q.s27 - 4, 'street'], [q.s28 - 4, 'map']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'guess' && (() => {
        // # STEP 2: thought bubbles SEAWATER and DIRTY RIVER both get a red ✗ — "AT GOOGLE, MOSTLY NOT"
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8D8" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 2 · WHERE IT COMES FROM</text></Board>
          <Cast who="hero" pose={act(f, [[q.s25, 'think', 'neutral'], [q.don, 'shock', 'neutral']])} at={P(960, FL + 80, 0.8)} f={f} />
          {[['SEAWATER', q.seawater, '#1E7AC0'], ['DIRTY RIVER WATER', q.dirty, '#8A7A4A']].map(([t, at, col], k) => <g key={t as string} transform={`translate(${460 + k * 1000} 420) scale(${0.85 + 0.15 * pop(f, at as number)})`} opacity={0.3 + 0.7 * on(f, at as number, 8)}><ellipse rx={260} ry={150} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><path d="M-180 30 Q-90 -30 0 30 T180 30 V80 H-180 Z" fill={col as string} /><text y={-50} textAnchor="middle" style={BB(40)} fill={INK}>{t as string}</text>{f >= q.don && <path d="M-200 -120 L200 120 M200 -120 L-200 120" stroke={C.red} strokeWidth={14} />}</g>)}
          <Tag x={960} y={280} t="AT GOOGLE AT LEAST — MOSTLY, THEY DON'T" s={0.6} fill={C.paper} o={on(f, q.mostly, 8)} />
        </g>
      })()}
      {shot === 'potable' && (() => {
        // # 100 glasses: 78 filled crystal blue (potable), 22 grey; DRINKING-WATER stamp
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <Calendar x={200} y={180} top="IN" big="2024" c={C.red} s={0.7} />
          <g transform="translate(860 560)">{Array.from({ length: 100 }, (_, k) => { const pot = k < Math.round(78 * on(f, q.percent, 24)); return <g key={k} transform={`translate(${(k % 20) * 56 - 532} ${Math.floor(k / 20) * 90 - 180})`}><path d="M-18 -30 L-14 30 H14 L18 -30 Z" fill={pot ? WAT : '#D8DCE2'} opacity={0.85} stroke={INK} strokeWidth={2} /></g> })}</g>
          <g transform={`translate(1620 300) rotate(-10) scale(${pop(f, q.potable)})`}><rect x={-200} y={-70} width={400} height={140} rx={14} fill="none" stroke={WAT2} strokeWidth={10} /><text y={-6} textAnchor="middle" style={BB(56)} fill={WAT2}>78% POTABLE</text><text y={44} textAnchor="middle" style={BB(28)} fill={WAT2}>CLEAN ENOUGH TO DRINK</text></g>
          <Tag x={860} y={930} t="OF THE WATER GOOGLE'S DATA CENTERS TOOK IN" s={0.6} fill={C.paper} o={on(f, q.water, 8)} />
        </g>
      })()}
      {shot === 'street' && (() => {
        // # a street: houses and a data center all plugged into the same city water main with meters
        return <g>
          <Grad id="awts-sky" top="#BDE0F8" bottom="#F4FAFF" />
          <rect x={0} y={820} width={W} height={260} fill="#9AB880" />
          <path d="M0 980 H1920" stroke="#5A6A7A" strokeWidth={40} /><text x={120} y={1050} style={BB(30)} fill={INK}>CITY WATER SYSTEM</text>
          {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${160 + k * 200} 820)`} opacity={0.4 + 0.6 * on(f, q.houses + k * 3, 6)}><rect x={-70} y={-140} width={140} height={140} fill={['#F4E0C8', '#E8D0B0', '#F0E8D8'][k % 3]} stroke={INK} strokeWidth={4} /><path d="M-84 -140 L0 -210 L84 -140 Z" fill="#C86A4A" stroke={INK} strokeWidth={4} /><path d="M0 0 V160" stroke="#5A6A7A" strokeWidth={10} /><circle cy={100} r={16} fill="#FFFFFF" stroke={INK} strokeWidth={3} /></g>)}
          <DC x={1500} y={820} s={0.75} f={f} />
          <path d="M1500 820 V980" stroke="#5A6A7A" strokeWidth={30} /><circle cx={1500} cy={900} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 8 }, (_, k) => { const t = ((f / 40) + k / 8) % 1; return <circle key={k} cx={lerp(0, 1500, t)} cy={980} r={10} fill={WAT} /> })}
          <Tag x={960} y={100} t="OFTEN BOUGHT FROM THE LOCAL CITY WATER SYSTEM" s={0.6} fill={C.paper} o={on(f, q.buy, 8)} />
          <Tag x={600} y={420} t="JUST LIKE THE HOUSES AROUND THEM" s={0.55} fill="#BDE6FF" o={on(f, q.houses, 8)} />
        </g>
      })()}
      {shot === 'map' && (() => {
        // # a world map with answers beaming out everywhere from a pin — but the water arrow points to ONE exact spot
        return <g>
          <rect width={W} height={H} fill="#1E2A3A" />
          {[[300, 400, 260, 160], [700, 360, 220, 200], [1100, 420, 300, 220], [1500, 380, 240, 180], [900, 700, 160, 120]].map(([x, y, rx, ry], k) => <ellipse key={k} cx={x} cy={y} rx={rx} ry={ry} fill="#2E4A3A" />)}
          {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; const t = ((f / 40) + k / 12) % 1; return <circle key={k} cx={1100 + Math.cos(a) * 700 * t} cy={420 + Math.sin(a) * 420 * t} r={12} fill="#BDE6FF" opacity={on(f, q.anywhere, 8) * (1 - t)} /> })}
          <g transform={`translate(1100 420) scale(${pop(f, q.exact)})`}><path d="M0 0 C-40 -60 -40 -100 0 -120 C40 -100 40 -60 0 0 Z" fill={C.red} stroke="#FFFFFF" strokeWidth={5} /><Drop x={0} y={-70} s={0.6} /></g>
          <Tag x={480} y={860} t="YOUR ANSWER CAN COME FROM ANYWHERE" s={0.6} fill="#BDE6FF" o={on(f, q.anywhere, 8)} />
          <Tag x={1300} y={860} t="THE WATER: ALWAYS ONE EXACT PLACE" s={0.6} fill="#FFD0C8" o={on(f, q.always, 8)} />
          <Tag x={960} y={90} t="HERE IS THE KEY PART" s={0.7} fill={C.paper} o={on(f, q.key, 8)} />
        </g>
      })()}
      <WGrade id="awtp" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s26 - 4} /><Flash f={f} at={q.s27 - 4} /><Flash f={f} at={q.s28 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-dalles (s29–s36)
const KD = {
  s29: 's29', places: 's29:places', dalles: 's29:dalles', small: 's29:small', columbia: 's29:columbia', river: 's29:river', oregon: 's29:oregon', google: 's29:google', runs: 's29:runs', centers: 's29:centers',
  s30: 's30', years: 's30:years', city: 's30:city', kept: 's30:kept', water: 's30:water', secret: 's30:secret',
  s31: 's31', local: 's31:local', newspaper: 's31:newspaper', asked: 's31:asked', numbers: 's31:numbers', sued: 's31:sued', newspaper2: 's31:newspaper#2', google31: 's31:google', paid: 's31:paid', more: 's31:more', dollars: 's31:dollars', case: 's31:case',
  s32: 's32', late: 's32:late', dropped: 's32:dropped', numbers32: 's32:numbers', finally: 's32:finally', out: 's32:out',
  s33: 's33', google33: "s33:google's", used: 's33:used', million: 's33:million', gallons: 's33:gallons', water33: 's33:water',
  s34: 's34', percent: 's34:percent', whole: 's34:whole', nearly: 's34:nearly', three: 's34:three', times: 's34:times', five: 's34:five', earlier: 's34:earlier',
  s35: 's35', agreed: 's35:agreed', pay: 's35:pay', upgrade: 's35:upgrade', system: 's35:system', handed: 's35:handed', rights: 's35:rights', city35: 's35:city',
  s36: 's36', story: 's36:story', planet: 's36:planet', dry: 's36:dry', town: "s36:town's", pipes: 's36:pipes', wells: 's36:wells', shared: 's36:shared', homes: 's36:homes', giant: 's36:giant', customer: 's36:customer',
}
const Dalles: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KD)
  const shot = cut(f, [[0, 'river'], [q.s30 - 4, 'secret'], [q.s31 - 4, 'court'], [q.s32 - 4, 'out'], [q.s33 - 4, 'nums'], [q.s35 - 4, 'deal'], [q.s36 - 4, 'town']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'river' && (() => {
        // # a wide river gorge with brown hills; a small town on the bank and Google's data centers at the edge
        return <g>
          <Grad id="awd-sky" top="#9AC8E8" bottom="#F0F4E8" />
          <path d="M0 520 L300 360 L620 500 L980 340 L1360 480 L1700 360 L1920 440 V700 H0 Z" fill="#B89A6A" stroke={INK} strokeWidth={4} />
          <path d="M0 700 Q480 650 960 690 T1920 670 V820 H0 Z" fill={WAT2} />
          {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${(k * 340 + f * 2) % 2100 - 100} ${730 + (k % 2) * 40} q40 -14 80 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} />)}
          <rect x={0} y={820} width={W} height={260} fill="#A8B880" />
          {Array.from({ length: 7 }, (_, k) => <g key={k} transform={`translate(${160 + k * 110} 900)`}><rect x={-40} y={-70} width={80} height={70} fill={['#F4E0C8', '#E8D0B0', '#F0E8D8'][k % 3]} stroke={INK} strokeWidth={3} /><path d="M-48 -70 L0 -110 L48 -70 Z" fill="#C86A4A" stroke={INK} strokeWidth={3} /></g>)}
          <DC x={1460} y={920} s={0.6} f={f} label="GOOGLE" />
          <Tag x={960} y={90} t="THE DALLES · ON THE COLUMBIA RIVER · OREGON" s={0.6} fill={C.paper} o={on(f, q.dalles, 8)} />
        </g>
      })()}
      {shot === 'secret' && (() => {
        // # a filing cabinet drawer stamped SECRET slams shut over a WATER USE folder; years flip on a calendar
        return <g>
          <rect width={W} height={H} fill="#3A3A44" />
          <g transform="translate(960 600)"><rect x={-300} y={-360} width={600} height={720} fill="#7A8090" stroke={INK} strokeWidth={8} />{[0, 1, 2].map((k) => <rect key={k} x={-260} y={-320 + k * 230} width={520} height={200} fill="#8A90A0" stroke={INK} strokeWidth={5} />)}<g transform={`translate(0 ${-220 + (1 - on(f, q.secret, 12)) * -120})`}><rect x={-200} y={-80} width={400} height={120} fill="#F4E0A8" stroke={INK} strokeWidth={4} /><text y={-10} textAnchor="middle" style={BB(40)} fill={INK}>GOOGLE · WATER USE</text></g>
            <g transform={`translate(0 -200) rotate(-12) scale(${pop(f, q.secret)})`}><rect x={-200} y={-60} width={400} height={120} rx={10} fill="none" stroke={C.red} strokeWidth={10} /><text y={26} textAnchor="middle" style={BB(80)} fill={C.red}>SECRET</text></g></g>
          <Tag x={960} y={100} t="FOR YEARS, THE CITY KEPT IT SECRET" s={0.7} fill={C.paper} o={on(f, q.years, 8)} />
        </g>
      })()}
      {shot === 'court' && (() => {
        // # a reporter asks; the city hands the newspaper a lawsuit; Google drops $100,000+ toward the case
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <Cast who="bbSara" pose={act(f, [[q.s31, 'talk', 'neutral'], [q.sued, 'shock', 'worried']])} at={P(420, FL + 80, 0.72)} f={f} seed={3} />
          <g transform="translate(420 360)" opacity={on(f, q.newspaper, 8)}><rect x={-150} y={-90} width={300} height={180} fill="#F8F4EA" stroke={INK} strokeWidth={5} /><text y={-40} textAnchor="middle" style={BB(28)} fill={INK}>LOCAL NEWSPAPER</text><text y={30} textAnchor="middle" style={BB(40)} fill={INK}>HOW MUCH WATER?</text></g>
          <g transform={`translate(${lerp(1300, 700, on(f, q.sued, 18))} 560) rotate(6)`} opacity={on(f, q.sued, 8)}><rect x={-160} y={-100} width={320} height={200} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-30} textAnchor="middle" style={BB(46)} fill={INK}>LAWSUIT</text><text y={30} textAnchor="middle" style={BB(26)} fill={C.red}>CITY v. NEWSPAPER</text></g>
          <g transform="translate(1500 940)"><rect x={-100} y={-300} width={200} height={300} fill="#F4EEE4" stroke={INK} strokeWidth={5} /><path d="M-130 -300 L0 -380 L130 -300 Z" fill="#D8D0C0" stroke={INK} strokeWidth={5} /><text y={-330} textAnchor="middle" style={BB(28)} fill={INK}>CITY</text></g>
          <g transform="translate(1500 300)" opacity={on(f, q.paid, 8)}><path d="M-110 0 Q-140 -140 -60 -190 L-40 -220 H40 L60 -190 Q140 -140 110 0 Z" fill="#C8A060" stroke={INK} strokeWidth={6} transform={`translate(0 ${200 - 200 * on(f, q.paid, 14)})`} /><Tag x={0} y={70} t="GOOGLE PAID $100,000+" s={0.55} fill={C.gold} /></g>
        </g>
      })()}
      {shot === 'out' && (() => {
        // # late 2022: the drawer flies open, papers burst out, CASE DROPPED stamp
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <Calendar x={200} y={180} top="LATE" big="2022" c={C.red} s={0.7} />
          {Array.from({ length: 10 }, (_, k) => { const t = on(f, q.numbers32 + k * 2, 20); return <g key={k} transform={`translate(${960 + Math.cos(k * 0.63) * 600 * t} ${560 + Math.sin(k * 0.63) * 360 * t}) rotate(${k * 30 * t})`}><rect x={-80} y={-50} width={160} height={100} fill="#F8F4EA" stroke={INK} strokeWidth={3} /><text y={10} textAnchor="middle" style={BB(28)} fill={WAT2}>GALLONS</text></g> })}
          <g transform={`translate(960 560) rotate(-8) scale(${pop(f, q.dropped)})`}><rect x={-280} y={-70} width={560} height={140} rx={12} fill="#FFFFFF" stroke="#2A8A4A" strokeWidth={10} /><text y={26} textAnchor="middle" style={BB(72)} fill="#2A8A4A">CASE DROPPED</text></g>
          <Tag x={960} y={980} t="…AND THE NUMBERS FINALLY CAME OUT" s={0.7} fill={C.paper} o={on(f, q.finally, 8)} />
        </g>
      })()}
      {shot === 'nums' && (() => {
        // # 2021: a gauge of the city's water — a 29% wedge to Google; then bars 2016 vs 2021 showing nearly 3×
        const s34 = f >= q.s34
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <Calendar x={200} y={180} top="IN" big="2021" c={C.red} s={0.7} />
          <g transform="translate(700 560)"><circle r={300} fill="#E8F4FF" stroke={INK} strokeWidth={6} /><path d={`M0 0 L0 -300 A300 300 0 0 1 ${300 * Math.sin(0.29 * Math.PI * 2 * (0.3 + 0.7 * on(f, q.percent, 20)))} ${-300 * Math.cos(0.29 * Math.PI * 2 * (0.3 + 0.7 * on(f, q.percent, 20)))} Z`} fill={WAT2} stroke={INK} strokeWidth={5} /><text x={130} y={-90} textAnchor="middle" style={BB(70)} fill="#FFFFFF" opacity={on(f, q.percent, 8)}>29%</text><text y={360} textAnchor="middle" style={BB(40)} fill={INK}>ALL THE WATER THE CITY USED</text></g>
          <Board x={1440} y={260} w={620} h={200} c="#0A1E2A"><text x={0} y={-40} textAnchor="middle" style={BB(36)} fill="#9AF0E0">GOOGLE'S DATA CENTERS</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={C.gold}>{Math.round(lerp(120, 355, span(f, q.used, q.gallons + 10)))}M GALLONS</text></Board>
          {s34 && <g transform="translate(1440 900)"><path d="M-260 0 H260" stroke={INK} strokeWidth={6} /><rect x={-200} y={-120} width={140} height={120} fill="#9AC8E8" stroke={INK} strokeWidth={5} /><text x={-130} y={50} textAnchor="middle" style={BB(32)} fill={INK}>5 YRS EARLIER</text><rect x={60} y={-340 * (0.3 + 0.7 * on(f, q.times, 20))} width={140} height={340 * (0.3 + 0.7 * on(f, q.times, 20))} fill={WAT2} stroke={INK} strokeWidth={5} /><text x={130} y={50} textAnchor="middle" style={BB(32)} fill={INK}>2021</text><Tag x={130} y={-400} t="NEARLY 3×" s={0.6} fill={C.gold} o={on(f, q.three, 8)} /></g>}
        </g>
      })()}
      {shot === 'deal' && (() => {
        // # a handshake deal: Google pays for a $28.5M water-system upgrade (new pipes laid) and hands over WATER RIGHTS deeds
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <path d={`M0 1000 H${1920 * on(f, q.upgrade, 30)}`} stroke="#5A6A7A" strokeWidth={50} />
          {Array.from({ length: Math.round(on(f, q.upgrade, 30) * 8) }, (_, k) => <rect key={k} x={k * 240 + 100} y={975} width={30} height={50} fill="#3A4A5A" />)}
          <g transform="translate(560 460)"><rect x={-280} y={-140} width={560} height={280} rx={20} fill="#0A1E2A" stroke={INK} strokeWidth={6} /><text y={-50} textAnchor="middle" style={BB(36)} fill="#9AF0E0">CITY WATER-SYSTEM UPGRADE</text><text y={60} textAnchor="middle" style={BB(100)} fill={C.gold} opacity={0.35 + 0.65 * on(f, q.pay, 8)}>$28.5M</text></g>
          <g transform={`translate(${lerp(1700, 1360, on(f, q.handed, 18))} 460) rotate(4)`} opacity={0.35 + 0.65 * on(f, q.handed, 8)}><rect x={-200} y={-140} width={400} height={280} fill="#FFF8E4" stroke={INK} strokeWidth={6} /><text y={-60} textAnchor="middle" style={BB(46)} fill={INK}>WATER RIGHTS</text><Drop x={0} y={40} s={1.6} /><text y={120} textAnchor="middle" style={BB(28)} fill={C.grey}>→ TO THE CITY</text></g>
          <Tag x={960} y={90} t="TO GET MORE WATER, GOOGLE AGREED TO PAY" s={0.65} fill={C.paper} o={on(f, q.agreed, 8)} />
        </g>
      })()}
      {shot === 'town' && (() => {
        // # NOT the whole planet running dry (globe crossed) — a town's single water main splitting between homes and one giant customer
        const s = on(f, q.town, 12)
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          <g transform={`translate(360 360) scale(${1 - s * 0.4})`} opacity={1 - s * 0.5}><circle r={180} fill="#5AA8E8" stroke={INK} strokeWidth={6} /><path d="M-120 -40 Q-60 -100 0 -60 T120 -20 L80 60 Q0 100 -60 60 Z" fill="#9ACF8A" /><path d="M-200 -200 L200 200" stroke={C.red} strokeWidth={14} opacity={on(f, q.planet, 8)} /></g>
          <g opacity={s}><path d="M900 300 V600 M900 600 Q900 700 700 760 M900 600 Q900 700 1400 760" stroke="#5A6A7A" strokeWidth={40} fill="none" />
            <g transform="translate(900 260)"><rect x={-90} y={-60} width={180} height={120} rx={20} fill="#E8F4FF" stroke={INK} strokeWidth={5} /><text y={14} textAnchor="middle" style={BB(32)} fill={INK}>WELLS</text></g>
            {Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${460 + k * 90} 900)`}><rect x={-36} y={-70} width={72} height={70} fill="#F4E0C8" stroke={INK} strokeWidth={3} /><path d="M-44 -70 L0 -110 L44 -70 Z" fill="#C86A4A" stroke={INK} strokeWidth={3} /></g>)}
            <DC x={1460} y={960} s={0.55} f={f} label="ONE GIANT CUSTOMER" /></g>
          <Tag x={1200} y={100} t="ONE TOWN'S PIPES AND WELLS — SHARED" s={0.65} fill={C.paper} o={on(f, q.pipes, 8)} />
        </g>
      })()}
      <WGrade id="awd" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s30 - 4} /><Flash f={f} at={q.s31 - 4} /><Flash f={f} at={q.s32 - 4} /><Flash f={f} at={q.s33 - 4} /><Flash f={f} at={q.s35 - 4} /><Flash f={f} at={q.s36 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-lena (s37–s41)
const KL = {
  s37: 's37', much: 's37:much', question: 's37:question', actually: 's37:actually', shrink: 's37:shrink', way: 's37:way', screen: 's37:screen',
  s38: 's38', step: 's38:step', three: 's38:three', meet: 's38:meet', lena: 's38:lena', madeup: 's38:madeup', example: 's38:example', asks: 's38:asks', chatbot: 's38:chatbot', questions: 's38:questions', day: 's38:day',
  s39: 's39', used39: 's39:used', google: 's39:google', estimated: 's39:estimated', typical: 's39:typical', gemini: 's39:gemini', text: 's39:text', milliliters: 's39:milliliters', water: 's39:water', five: 's39:five', drops: 's39:drops',
  s40: 's40', boss: 's40:boss', similar: 's40:similar', chatgpt: 's40:chatgpt', fifteenth: 's40:fifteenth', teaspoon: 's40:teaspoon',
  s41: 's41', questions41: 's41:questions', drops41: 's41:drops', roughly: 's41:roughly', teaspoon41: 's41:teaspoon',
}
const Lena: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'shrink'], [q.s38 - 4, 'lena'], [q.s39 - 4, 'drops'], [q.s40 - 4, 'spoon'], [q.s41 - 4, 'day']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'shrink' && (() => {
        // # the town shrinks into a phone screen — down to one question
        const t = span(f, q.shrink, q.screen + 10)
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          <g transform={`translate(960 540) scale(${lerp(1, 0.25, t)})`}><rect x={-960} y={-540} width={1920} height={1080} fill="#9AB880" /><DC x={300} y={300} f={f} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-800 + k * 150} y={100} width={100} height={100} fill="#F4E0C8" stroke={INK} strokeWidth={4} />)}</g>
          <g opacity={t}><rect x={720} y={240} width={480} height={600} rx={50} fill="none" stroke="#2A2E3A" strokeWidth={40} /></g>
          <Tag x={960} y={90} t="HOW MUCH DOES ONE QUESTION ACTUALLY USE?" s={0.7} fill={C.paper} o={on(f, q.much, 8)} />
        </g>
      })()}
      {shot === 'lena' && (() => {
        // # STEP 3: meet Lena (made-up) at a café with her phone; a tally of 20 questions a day fills
        const n = Math.round((0.25 + 0.75 * on(f, q.questions, 30)) * 20)
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <Window id="awl-w" x={1400} y={140} w={380} h={320} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 3 · ONE PERSON'S DAY</text></Board>
          <Cast who="bbSara" pose={act(f, [[q.s38, 'phone', 'smiling'], [q.asks, 'phone', 'smiling']])} at={P(560, FL + 80, 0.85)} f={f} seed={3} />
          <Tag x={560} y={260} t="LENA · A MADE-UP EXAMPLE" s={0.6} fill="#FFE8D8" o={on(f, q.lena, 8)} />
          <g transform="translate(1260 620)"><rect x={-300} y={-200} width={600} height={400} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} />{Array.from({ length: 20 }, (_, k) => <rect key={k} x={-260 + (k % 10) * 54} y={-150 + Math.floor(k / 10) * 110} width={40} height={80} rx={10} fill={k < n ? '#BDE6FF' : '#F0F0F4'} stroke={INK} strokeWidth={3} />)}<text y={160} textAnchor="middle" style={BB(56)} fill={INK}>{n} QUESTIONS A DAY</text></g>
        </g>
      })()}
      {shot === 'drops' && (() => {
        // # 2025 Google estimate: one Gemini text question = 0.26 mL ≈ 5 drops falling into a tiny measuring cup
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <Calendar x={200} y={180} top="IN" big="2025" c={C.red} s={0.7} />
          <g transform="translate(700 520)"><rect x={-200} y={-260} width={400} height={520} rx={40} fill="#2A2E3A" stroke={INK} strokeWidth={6} /><rect x={-176} y={-220} width={352} height={440} fill="#FFFFFF" /><rect x={-150} y={-180} width={300} height={80} rx={16} fill="#BDE6FF" /><text y={-130} textAnchor="middle" style={BB(30)} fill={INK}>ONE TEXT QUESTION</text></g>
          {Array.from({ length: 5 }, (_, k) => { const t = clamp01((f - q.five - k * 6) / 20); return <Drop key={k} x={1300 + (k - 2) * 50} y={lerp(200, 640, t)} s={1} o={t > 0 ? 1 - Math.max(0, t - 0.9) * 10 : 0.3} /> })}
          <g transform="translate(1300 760)"><path d="M-120 -80 L-90 120 H90 L120 -80 Z" fill="#E8F4FF" opacity={0.7} stroke={INK} strokeWidth={5} /><rect x={-92} y={120 - 40 * on(f, q.drops, 20)} width={184} height={40 * on(f, q.drops, 20)} fill={WAT} /></g>
          <Board x={1300} y={240} w={560} h={180} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(34)} fill="#9AF0E0">GOOGLE'S ESTIMATE</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={C.gold}>0.26 mL</text></Board>
          <Tag x={1300} y={980} t="ABOUT FIVE DROPS" s={0.7} fill="#BDE6FF" o={on(f, q.five, 8)} />
        </g>
      })()}
      {shot === 'spoon' && (() => {
        // # a teaspoon cut into 15 slices; one slice glows: CHATGPT ≈ 1/15 OF A TEASPOON
        return <g>
          <rect width={W} height={H} fill="#FFF8F0" />
          <g transform="translate(860 560)"><circle r={300} fill="#E8ECF2" stroke={INK} strokeWidth={8} />{Array.from({ length: 15 }, (_, k) => <path key={k} d={`M0 0 L${300 * Math.cos((k / 15) * Math.PI * 2)} ${300 * Math.sin((k / 15) * Math.PI * 2)}`} stroke="#B8C0CC" strokeWidth={4} />)}<path d={`M0 0 L300 0 A300 300 0 0 1 ${300 * Math.cos(Math.PI * 2 / 15)} ${300 * Math.sin(Math.PI * 2 / 15)} Z`} fill={WAT} stroke={INK} strokeWidth={4} transform={`translate(${on(f, q.fifteenth, 14) * 60} ${on(f, q.fifteenth, 14) * 20})`} /></g>
          <rect x={1160} y={540} width={500} height={40} rx={20} fill="#B8C0CC" stroke={INK} strokeWidth={5} />
          <Tag x={960} y={100} t="OPENAI'S BOSS: CHATGPT ≈ 1/15 OF A TEASPOON" s={0.6} fill={C.paper} o={on(f, q.boss, 8)} />
          <Tag x={1400} y={760} t="A SIMILAR NUMBER" s={0.55} fill="#BDE6FF" o={on(f, q.similar, 8)} />
        </g>
      })()}
      {shot === 'day' && (() => {
        // # Lena's 20 questions × 5 drops = 100 drops pour into one teaspoon, which fills to the brim
        const t = span(f, q.questions41, q.teaspoon41 + 10)
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <g transform="translate(560 540)">{Array.from({ length: 100 }, (_, k) => <circle key={k} cx={(k % 10) * 40 - 180} cy={Math.floor(k / 10) * 40 - 180} r={14} fill={k < Math.round(t * 100) ? WAT : '#E0E4EA'} />)}<text y={280} textAnchor="middle" style={BB(56)} fill={INK}>{Math.round(t * 100)} DROPS</text></g>
          <Spoon x={1300} y={560} s={1.8} fill={t} label="≈ 1 TEASPOON" />
          <Tag x={960} y={100} t="LENA'S 20 QUESTIONS ≈ 100 DROPS A DAY" s={0.7} fill={C.paper} o={on(f, q.s41, 8)} />
        </g>
      })()}
      <WGrade id="awl" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s38 - 4} /><Flash f={f} at={q.s39 - 4} /><Flash f={f} at={q.s40 - 4} /><Flash f={f} at={q.s41 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-hidden (s42–s47)
const KHI = {
  s42: 's42', only: 's42:only', water: 's42:water', center: 's42:center', second: 's42:second', hidden: 's42:hidden', part: 's42:part',
  s43: 's43', electricity: 's43:electricity', comes: 's43:comes', power: 's43:power', plants: 's43:plants', many: 's43:many', cool: 's43:cool', water43: 's43:water', too: 's43:too',
  s44: 's44', berkeley: 's44:berkeley', lab: 's44:lab', worked: 's44:worked', places: 's44:places', american: 's44:american', sit: 's44:sit', kilowatt: 's44:kilowatt', uses: 's44:uses', liters: 's44:liters',
  s45: 's45', kilowatt45: 's45:kilowatt', power45: 's45:power', gemini: 's45:gemini', question: 's45:question', watt: 's45:watt', tiny: 's45:tiny', slice: 's45:slice', adds: 's45:adds', milliliter: 's45:milliliter', plant: 's45:plant',
  s46: 's46', uses46: 's46:uses', about46: 's46:about', add: 's46:add', both: 's46:both', together: 's46:together', milliliters: 's46:milliliters', roughly: 's46:roughly', drops: 's46:drops',
  s47: 's47', lena: "s47:lena's", questions: 's47:questions', milliliters47: 's47:milliliters', under: 's47:under', two: 's47:two', tablespoons: 's47:tablespoons',
}
const Hidden: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KHI)
  const shot = cut(f, [[0, 'iceberg'], [q.s43 - 4, 'plant'], [q.s44 - 4, 'kwh'], [q.s45 - 4, 'slice'], [q.s46 - 4, 'sum'], [q.s47 - 4, 'tbsp']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'iceberg' && (() => {
        // # an iceberg: DATA CENTER WATER above the line, a big HIDDEN PART below
        return <g>
          <Grad id="awi-sky" top="#BDE0F8" bottom="#E8F4FF" />
          <rect x={0} y={460} width={W} height={620} fill={WAT2} />
          <path d="M860 460 L960 280 L1060 460 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
          <path d={`M780 460 L600 ${lerp(600, 900, on(f, q.hidden, 20))} L960 ${lerp(640, 1000, on(f, q.hidden, 20))} L1340 ${lerp(600, 880, on(f, q.hidden, 20))} L1140 460 Z`} fill="#D8ECFA" opacity={0.85} stroke={INK} strokeWidth={6} />
          <Tag x={960} y={220} t="WATER AT THE DATA CENTER" s={0.6} fill={C.paper} o={on(f, q.only, 8)} />
          <Tag x={960} y={760} t="A SECOND, HIDDEN PART" s={0.7} fill="#FFE8A8" o={on(f, q.hidden, 8)} />
        </g>
      })()}
      {shot === 'plant' && (() => {
        // # a power plant with its own steaming cooling towers sends power lines to the data center
        return <g>
          <Grad id="awp-sky" top="#9AB8D8" bottom="#E8EEF4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B0A0" />
          <CoolTower x={300} y={FL} s={0.6} f={f} steam={on(f, q.cool, 8)} /><CoolTower x={560} y={FL} s={0.7} f={f + 20} steam={on(f, q.cool, 8)} />
          <rect x={700} y={FL - 220} width={260} height={220} fill="#B8B0A0" stroke={INK} strokeWidth={6} /><text x={830} y={FL - 100} textAnchor="middle" style={BB(32)} fill={INK}>POWER PLANT</text>
          {[0, 1].map((k) => <path key={k} d={`M960 ${FL - 200 + k * 40} Q1200 ${FL - 400 + k * 40} 1420 ${FL - 260 + k * 40}`} stroke={INK} strokeWidth={4} fill="none" />)}
          {Array.from({ length: 4 }, (_, k) => { const t = ((f / 30) + k / 4) % 1; return <path key={k} d={`M${lerp(960, 1420, t)} ${FL - 260 - Math.sin(t * Math.PI) * 120} l-16 30 h20 l-16 30`} stroke="#FFE14A" strokeWidth={6} fill="none" opacity={on(f, q.electricity, 8)} /> })}
          <DC x={1560} y={FL} s={0.45} f={f} />
          <Tag x={960} y={100} t="MANY POWER PLANTS COOL THEMSELVES WITH WATER TOO" s={0.6} fill={C.paper} o={on(f, q.many, 8)} />
        </g>
      })()}
      {shot === 'kwh' && (() => {
        // # Berkeley Lab: one kWh (a lit bulb block) costs ~4.5 litres of water (four big bottles + half)
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D0D8" />
          <g transform={`translate(440 560) scale(${pop(f, q.kilowatt)})`}><rect x={-200} y={-140} width={400} height={280} rx={20} fill="#FFE88A" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(80)} fill={INK}>1 kWh</text><text y={60} textAnchor="middle" style={BB(30)} fill={INK}>OF ELECTRICITY</text></g>
          <text x={760} y={590} style={BB(120)} fill={INK} opacity={on(f, q.uses, 8)}>=</text>
          {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${1000 + k * 160} ${FL})`} opacity={on(f, q.uses + k * 4, 6)}><path d="M-50 0 V-260 Q-50 -300 -20 -310 V-350 H20 V-310 Q50 -300 50 -260 V0 Z" fill="#E8F4FF" stroke={INK} strokeWidth={5} /><rect x={-46} y={-(k === 4 ? 130 : 260)} width={92} height={k === 4 ? 130 : 260} fill={WAT} opacity={0.8} /><text y={-370} textAnchor="middle" style={BB(28)} fill={INK}>{k === 4 ? '½ L' : '1 L'}</text></g>)}
          <Tag x={1320} y={300} t="≈ 4.5 LITRES USED UP" s={0.7} fill="#BDE6FF" o={on(f, q.liters, 8)} />
          <Tag x={960} y={100} t="BERKELEY LAB · WHERE U.S. DATA CENTERS SIT" s={0.6} fill={C.paper} o={on(f, q.berkeley, 8)} />
        </g>
      })()}
      {shot === 'slice' && (() => {
        // # one Gemini question = 0.24 Wh — a sliver of the kWh block; at the plant that sliver costs ~1 more mL (one drop pile)
        return <g>
          <rect width={W} height={H} fill="#FFF8F0" />
          <g transform="translate(700 560)"><rect x={-400} y={-140} width={800} height={280} rx={20} fill="#FFF4C8" stroke={INK} strokeWidth={6} /><rect x={-400} y={-140} width={Math.max(6, 800 * 0.00024 * 40)} height={280} fill="#FFE14A" stroke={INK} strokeWidth={3} /><text y={20} textAnchor="middle" style={BB(56)} fill={C.grey}>1 kWh</text><g transform={`translate(-380 -200) scale(${pop(f, q.watt)})`}><Tag x={0} y={0} t="0.24 Wh — ONE QUESTION" s={0.55} fill="#FFE88A" /></g></g>
          <g transform="translate(1500 560)" opacity={on(f, q.adds, 8)}>{Array.from({ length: 20 }, (_, k) => <Drop key={k} x={(k % 5) * 40 - 80} y={-Math.floor(k / 5) * 40} s={0.45} />)}<Tag x={0} y={140} t="+ ≈ 1 mL AT THE POWER PLANT" s={0.55} fill="#BDE6FF" /></g>
          <Tag x={960} y={100} t="A TINY SLICE OF A KILOWATT HOUR" s={0.7} fill={C.paper} o={on(f, q.tiny, 8)} />
        </g>
      })()}
      {shot === 'sum' && (() => {
        // # two cups pour into one: 0.26 mL + ~1 mL ≈ 1.3 mL ≈ 25 drops
        const t = on(f, q.together, 20)
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          {[['DATA CENTER', 0.26, 560], ['POWER PLANT', 1, 1360]].map(([n, v, x], k) => <g key={n as string} transform={`translate(${lerp(x as number, 960, t)} ${lerp(420, 380, t)}) rotate(${t * (k ? -40 : 40)})`} opacity={1 - t * 0.5}><path d="M-80 -100 L-60 100 H60 L80 -100 Z" fill="#E8F4FF" stroke={INK} strokeWidth={5} /><rect x={-60} y={100 - 140 * (v as number) * 0.6} width={120} height={140 * (v as number) * 0.6} fill={WAT} /><text y={160} textAnchor="middle" style={BB(32)} fill={INK}>{n as string}</text></g>)}
          <g transform="translate(960 800)" opacity={t}><path d="M-140 -160 L-110 160 H110 L140 -160 Z" fill="#E8F4FF" stroke={INK} strokeWidth={6} /><rect x={-112} y={160 - 200 * on(f, q.milliliters, 20)} width={224} height={200 * on(f, q.milliliters, 20)} fill={WAT} /></g>
          <Board x={1500} y={760} w={540} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(70)} fill={C.gold}>≈ 1.3 mL</text><text x={0} y={50} textAnchor="middle" style={BB(40)} fill="#9AF0E0" opacity={on(f, q.drops, 8)}>ROUGHLY 25 DROPS</text></Board>
          <Tag x={960} y={90} t="ADD BOTH PARTS TOGETHER" s={0.7} fill={C.paper} o={on(f, q.add, 8)} />
        </g>
      })()}
      {shot === 'tbsp' && (() => {
        // # Lena's day: two tablespoons side by side, the second not quite full — ≈ 27 mL
        const t = span(f, q.questions, q.tablespoons + 10)
        return <g>
          <rect width={W} height={H} fill="#FFF8F0" />
          <Cast who="bbSara" pose={act(f, [[q.s47, 'phone', 'smiling']])} at={P(360, FL + 80, 0.75)} f={f} seed={3} />
          <Spoon x={900} y={500} s={1.6} fill={clamp01(t * 2)} label="1 TBSP" />
          <Spoon x={900} y={820} s={1.6} fill={clamp01(t * 2 - 1) * 0.8} label="…ALMOST 2" />
          <Board x={1500} y={300} w={520} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(34)} fill="#9AF0E0">LENA'S 20 QUESTIONS</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={C.gold}>≈ {Math.round(t * 27)} mL</text></Board>
          <Tag x={1500} y={520} t="JUST UNDER TWO TABLESPOONS A DAY" s={0.55} fill="#BDE6FF" o={on(f, q.under, 8)} />
        </g>
      })()}
      <WGrade id="awhi" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s43 - 4} /><Flash f={f} at={q.s44 - 4} /><Flash f={f} at={q.s45 - 4} /><Flash f={f} at={q.s46 - 4} /><Flash f={f} at={q.s47 - 4} />
    </g>
  )
}

export const AWX_B = [
  makePiece('awr-tap', 'Alive redraw, s25–s28: STEP 2 · WHERE IT COMES FROM — you think of SEAWATER and DIRTY RIVER WATER bubbles that both get a red ✗, AT GOOGLE AT LEAST — MOSTLY, THEY DON\'T; IN 2024 a grid of 100 glasses where 78 fill blue under a stamp 78% POTABLE · CLEAN ENOUGH TO DRINK; a street where five houses and a data center all hang off the same CITY WATER SYSTEM main with meters, JUST LIKE THE HOUSES AROUND THEM; a dark world map with answers beaming everywhere from one red pin holding a drop, YOUR ANSWER CAN COME FROM ANYWHERE / THE WATER: ALWAYS ONE EXACT PLACE', {
    mood: 'light', Component: Tap, beats: Object.values(KT), sfx: [['s26:potable', 'pop', 0.05], ['s28:exact', 'pop', 0.05]] }),
  makePiece('awr-dalles', 'Alive redraw, s29–s36: THE DALLES on the Columbia River — brown hills, a blue river, a row of small houses and a GOOGLE data center; a filing cabinet slams over a GOOGLE · WATER USE folder with a red SECRET stamp; a reporter\'s LOCAL NEWSPAPER card HOW MUCH WATER? meets a LAWSUIT CITY v. NEWSPAPER as a GOOGLE PAID $100,000+ sack drops; LATE 2022 papers marked GALLONS burst out around CASE DROPPED; IN 2021 a city water pie with a 29% blue wedge and a board counting to 355M GALLONS, plus bars NEARLY 3× vs 5 YRS EARLIER; new pipe laid under a $28.5M water-system board while a WATER RIGHTS deed slides to the city; a crossed-out globe shrinks beside one town\'s WELLS main splitting to homes and ONE GIANT CUSTOMER', {
    mood: 'light', Component: Dalles, beats: Object.values(KD), sfx: [['s30:secret', 'tick', 0.05], ['s34:percent', 'pop', 0.05]] }),
  makePiece('awr-lena', 'Alive redraw, s37–s41: a whole river town shrinks into a phone outline, HOW MUCH DOES ONE QUESTION ACTUALLY USE?; STEP 3 · ONE PERSON\'S DAY — Lena (LENA · A MADE-UP EXAMPLE) at a café with her phone while a card fills 20 QUESTIONS A DAY; IN 2025 one text question on a phone as five drops fall into a tiny cup, GOOGLE\'S ESTIMATE 0.26 mL, ABOUT FIVE DROPS; a round teaspoon cut into 15 slices with one blue slice pulled out, CHATGPT ≈ 1/15 OF A TEASPOON; a 10×10 grid of 100 drops filling beside a teaspoon that fills to ≈ 1 TEASPOON', {
    mood: 'light', Component: Lena, beats: Object.values(KL), sfx: [['s39:drops', 'pop', 0.04], ['s41:teaspoon', 'pop', 0.05]] }),
  makePiece('awr-hidden', 'Alive redraw, s42–s47: an iceberg — WATER AT THE DATA CENTER above the line, A SECOND, HIDDEN PART swelling below; a POWER PLANT with steaming cooling towers sending sparks down power lines to a data center; BERKELEY LAB: a yellow 1 kWh block = five bottles 1 L 1 L 1 L 1 L ½ L, ≈ 4.5 LITRES USED UP; a long 1 kWh bar with a hairline 0.24 Wh — ONE QUESTION slice and a little drop pile + ≈ 1 mL AT THE POWER PLANT; two cups pour together into ≈ 1.3 mL — ROUGHLY 25 DROPS; Lena beside two tablespoons, the second almost full, ≈ 27 mL, JUST UNDER TWO TABLESPOONS A DAY', {
    mood: 'light', Component: Hidden, beats: Object.values(KHI), sfx: [['s44:liters', 'pop', 0.05], ['s46:drops', 'pop', 0.05]] }),
]
