// ============================================================
// AWX part c — AI water redraw, s48–s65.
// awr-compare (s48–s52): Lena's home: average American uses ~82 gallons a day at home (>300 L); her whole AI habit is
//   less than 1/100 of 1% of her own water use; "one AI email = a whole bottle" claim: a 2024 estimate that assumed each
//   email took nearly 600× more electricity than Google now reports per question; so for one person it's tiny — then why
//   do towns like The Dalles worry?
// awr-scale (s53–s56): step 4: not one question — billions landing in the same few buildings; ChatGPT ~2.5B a day ×
//   1/15 tsp ≈ 212,000 gallons a day just at data centers ≈ what ~2,600 Americans use at home daily — for one chatbot's
//   text answers; AI is only part: data centers also run email, photos, streaming, searches.
// awr-national (s57–s60): 2023 all US data centers used up ~17B gallons on site, 3× 2014; ≈ home water of ~580,000
//   people every day; count power-plant water → Berkeley Lab ~12× as much; growing: by 2028 the biggest data centers alone
//   could use almost twice what every data center used in 2023.
// awr-local (s61–s65): the national total hides: water isn't spread evenly; each building draws from one local supply,
//   like a giant household that never turns off the tap; rainy place — may not matter; dry place in drought — competes
//   with homes and farms; Google 2024: 72% of its fresh water from low-risk places, 14% from high-risk; real question =
//   whose water those drops come from.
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

// ------------------------------------------------------------ awr-compare (s48–s52)
const KC = {
  s48: 's48', compare: 's48:compare', home: 's48:home', average: 's48:average', american: 's48:american', uses: 's48:uses', gallons: 's48:gallons', water: 's48:water', day: 's48:day', more: 's48:more', liters: 's48:liters',
  s49: 's49', whole: 's49:whole', habit: 's49:habit', less: 's49:less', hundredth: 's49:hundredth', percent: 's49:percent', own: 's49:own', use: 's49:use',
  s50: 's50', heard: 's50:heard', writing: 's50:writing', email: 's50:email', costs: 's50:costs', bottle: 's50:bottle', water50: 's50:water',
  s51: 's51', estimate: 's51:estimate', assumed: 's51:assumed', each: 's51:each', nearly: 's51:nearly', times: 's51:times', electricity: 's51:electricity', google: 's51:google', reports: 's51:reports', question: 's51:question',
  s52: 's52', person: 's52:person', really: 's52:really', tiny: 's52:tiny', why: 's52:why', towns: 's52:towns', dalles: 's52:dalles', worry: 's52:worry',
}
const Compare: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'home'], [q.s49 - 4, 'dot'], [q.s50 - 4, 'bottle'], [q.s52 - 4, 'why']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'home' && (() => {
        // # cutaway of Lena's home: shower, sink, toilet, washing machine each pouring into a giant tub — 82 GALLONS (300+ L) A DAY;
        //   her AI spoon sits tiny beside it
        const t = 0.25 + 0.75 * span(f, q.uses, q.liters + 10)
        return <g>
          <rect width={W} height={H} fill="#F4ECE0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B88A5A" />
          <path d="M200 940 V300 L700 120 L1200 300 V940 Z" fill="#FFF8EC" stroke={INK} strokeWidth={8} />
          {[['SHOWER', 320, 440], ['SINK', 640, 440], ['TOILET', 960, 440], ['WASHING', 320, 720], ['GARDEN', 640, 720], ['KITCHEN', 960, 720]].map(([t2, x, y], k) => <g key={t2 as string} transform={`translate(${x} ${y})`} opacity={0.35 + 0.65 * on(f, q.average + k * 4, 6)}><rect x={-110} y={-90} width={220} height={180} rx={14} fill="#E8F4FF" stroke={INK} strokeWidth={4} /><Drop x={0} y={-10} s={1.1} /><text y={70} textAnchor="middle" style={BB(28)} fill={INK}>{t2 as string}</text></g>)}
          <g transform="translate(1560 940)"><path d="M-220 -480 H220 L190 0 H-190 Z" fill="#E8F4FF" opacity={0.7} stroke={INK} strokeWidth={6} /><rect x={-188} y={-460 * t} width={376} height={460 * t} fill={WAT} opacity={0.85} /></g>
          <Board x={1560} y={200} w={600} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(34)} fill="#9AF0E0">AVERAGE AMERICAN · AT HOME</text><text x={0} y={60} textAnchor="middle" style={BB(70)} fill={C.gold}>≈ {Math.round(t * 82)} GALLONS/DAY</text></Board>
          <Tag x={1560} y={360} t="MORE THAN 300 LITRES" s={0.55} fill="#BDE6FF" o={on(f, q.liters, 8)} />
          <Tag x={700} y={70} t="NOW COMPARE THAT WITH HER HOME" s={0.6} fill={C.paper} o={on(f, q.compare, 8)} />
        </g>
      })()}
      {shot === 'dot' && (() => {
        // # a huge 100×100 grid of tiles (her water); one single tile glows: AI — less than 1/100 of 1%
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <g transform="translate(560 540)">{Array.from({ length: 50 }, (_, r) => <rect key={r} x={-400} y={-400 + r * 16} width={800} height={12} fill="#BDE6FF" opacity={0.5 + (r % 2) * 0.2} />)}<rect x={-400} y={-400} width={8} height={12} fill={C.red} opacity={on(f, q.less, 6)} /><g transform={`translate(-396 -394) scale(${pop(f, q.hundredth)})`}><circle r={40} fill="none" stroke={C.red} strokeWidth={8} /></g></g>
          <Tag x={1460} y={400} t="HER WHOLE AI HABIT" s={0.65} fill="#FFD0C8" o={on(f, q.habit, 8)} />
          <Tag x={1460} y={540} t="< 1/100 OF 1%" s={1} fill={C.gold} o={on(f, q.hundredth, 8)} />
          <Tag x={1460} y={680} t="OF HER OWN WATER USE" s={0.6} fill={C.paper} o={on(f, q.own, 8)} />
        </g>
      })()}
      {shot === 'bottle' && (() => {
        // # the myth: an EMAIL = a whole water bottle — then a meter shows the 2024 estimate's electricity at ~600× today's
        //   reported per-question figure; the bottle deflates
        const s51 = f >= q.s51
        return <g>
          <rect width={W} height={H} fill="#FFF8F0" />
          <g transform="translate(520 560)"><rect x={-220} y={-150} width={440} height={300} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M-220 -150 L0 20 L220 -150" stroke={INK} strokeWidth={6} fill="none" /><text y={210} textAnchor="middle" style={BB(46)} fill={INK}>ONE AI EMAIL</text></g>
          <text x={860} y={600} style={BB(120)} fill={INK} opacity={on(f, q.costs, 8)}>=</text>
          <g transform={`translate(1300 ${FL - 100}) scale(${s51 ? lerp(1, 0.4, on(f, q.reports, 20)) : 1})`} opacity={0.4 + 0.6 * on(f, q.bottle, 8)}><path d="M-90 100 V-260 Q-90 -320 -40 -340 V-400 H40 V-340 Q90 -320 90 -260 V100 Z" fill="#E8F4FF" stroke={INK} strokeWidth={6} /><rect x={-86} y={-240} width={172} height={336} fill={WAT} opacity={0.8} /></g>
          {s51 && <g><Board x={1300} y={200} w={720} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(34)} fill="#9AF0E0">THAT 2024 ESTIMATE ASSUMED</text><text x={0} y={60} textAnchor="middle" style={BB(70)} fill={C.gold}>≈ 600× THE ELECTRICITY</text></Board><Tag x={1300} y={380} t="…OF WHAT GOOGLE NOW REPORTS PER QUESTION" s={0.5} fill={C.paper} o={on(f, q.reports, 8)} /></g>}
          {!s51 && <Tag x={960} y={100} t="YOU MAY HAVE HEARD…" s={0.75} fill={C.paper} o={on(f, q.heard, 8)} />}
        </g>
      })()}
      {shot === 'why' && (() => {
        // # Lena shrugs over her tiny spoon — then a worried small town under a big WHY? sky
        const s = on(f, q.why, 10)
        return <g>
          <Grad id="awcw-sky" top={s > 0.5 ? '#C89A6A' : '#BDE0F8'} bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill={s > 0.5 ? '#B89A6A' : '#9AB880'} />
          {s < 0.5 && <g><Cast who="bbSara" pose={act(f, [[q.s52, 'shrug', 'smiling']])} at={P(800, FL + 80, 0.85)} f={f} seed={3} /><Tag x={1300} y={400} t="FOR ONE PERSON — REALLY TINY" s={0.7} fill="#B8F0A0" o={on(f, q.tiny, 8)} /></g>}
          {s >= 0.5 && <g>{Array.from({ length: 7 }, (_, k) => <g key={k} transform={`translate(${200 + k * 200} ${FL})`}><rect x={-60} y={-110} width={120} height={110} fill={['#F4E0C8', '#E8D0B0', '#F0E8D8'][k % 3]} stroke={INK} strokeWidth={4} /><path d="M-70 -110 L0 -170 L70 -110 Z" fill="#C86A4A" stroke={INK} strokeWidth={4} /></g>)}<DC x={1640} y={FL} s={0.45} f={f} /><g transform={`translate(960 340) scale(${pop(f, q.why)})`}><text textAnchor="middle" style={BB(200)} fill={INK}>WHY</text><text y={160} textAnchor="middle" style={BB(80)} fill={INK}>DO TOWNS WORRY?</text></g></g>}
        </g>
      })()}
      <WGrade id="awcc" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s49 - 4} /><Flash f={f} at={q.s50 - 4} /><Flash f={f} at={q.s51} /><Flash f={f} at={q.why} />
    </g>
  )
}

// ------------------------------------------------------------ awr-scale (s53–s56)
const KS = {
  s53: 's53', step: 's53:step', four: 's53:four', problem: 's53:problem', question: 's53:question', billions: 's53:billions', landing: 's53:landing', same: 's53:same', buildings: 's53:buildings',
  s54: 's54', that54: 's54:that', each54: 's54:each', about54: 's54:about', chatgpt: 's54:chatgpt', billion: 's54:billion', questions: 's54:questions', fifteenth: 's54:fifteenth', teaspoon: 's54:teaspoon', gallons: 's54:gallons', water: 's54:water', every: 's54:every', just: 's54:just',
  s55: 's55', much: 's55:much', americans: 's55:americans', home: 's55:home', chatbot: "s55:chatbot's", answers: 's55:answers',
  s56: 's56', centers56: 's56:centers', run56: 's56:run', part: 's56:part', email: 's56:email', photos: 's56:photos', streaming: 's56:streaming', searches: 's56:searches',
}
const Scale: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'funnel'], [q.s54 - 4, 'pool'], [q.s55 - 4, 'people'], [q.s56 - 4, 'services']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'funnel' && (() => {
        // # STEP 4: a giant funnel — billions of tiny drops from every phone land in the SAME FEW BUILDINGS
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          <Board x={960} y={80} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 4 · HOW IT ADDS UP</text></Board>
          <path d="M260 200 H1660 L1060 700 V820 H860 V700 Z" fill="#2E3A50" stroke="#5A6A8A" strokeWidth={6} />
          {Array.from({ length: 70 }, (_, k) => { const t = ((f / 70) + k / 70) % 1; const x0 = 300 + (k * 97) % 1320; return <Drop key={k} x={lerp(x0, 960, t * t)} y={lerp(220, 800, t)} s={0.35} o={on(f, q.billions, 8)} /> })}
          {[0, 1, 2].map((k) => <DC key={k} x={560 + k * 400} y={1060} s={0.4} f={f + k * 10} label="" />)}
          <Tag x={960} y={980} t="BILLIONS — LANDING IN THE SAME FEW BUILDINGS" s={0.55} fill={C.paper} o={on(f, q.landing, 8)} />
        </g>
      })()}
      {shot === 'pool' && (() => {
        // # 2.5B questions × 1/15 tsp: a swimming pool fills; counter 212,000 GALLONS EVERY DAY
        const t = 0.25 + 0.75 * span(f, q.teaspoon, q.gallons + 20)
        return <g>
          <Grad id="awsp-sky" top="#BDE0F8" bottom="#F4FAFF" />
          <rect x={0} y={FL - 100} width={W} height={H - FL + 100} fill="#D8D0C0" />
          <g transform="translate(760 780)"><path d="M-560 -40 H560 V200 H-560 Z" fill="#C8E8F8" stroke={INK} strokeWidth={8} /><rect x={-552} y={200 - 236 * t} width={1104} height={236 * t} fill={WAT} opacity={0.85} />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-480 + k * 180 + (f % 60)} ${200 - 236 * t + 20} q30 -10 60 0`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={t} />)}</g>
          <Board x={1500} y={260} w={640} h={220} c="#0A1E2A"><text x={0} y={-50} textAnchor="middle" style={BB(32)} fill="#9AF0E0">CHATGPT · 2.5B QUESTIONS × 1/15 TSP</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={C.gold}>≈ {Math.round(t * 212).toLocaleString('en-US')},000 GAL</text></Board>
          <Tag x={1500} y={460} t="EVERY DAY — JUST AT THE DATA CENTERS" s={0.55} fill={C.paper} o={on(f, q.every, 8)} />
        </g>
      })()}
      {shot === 'people' && (() => {
        // # a crowd of ~2,600 people (dots) fills a field — the home water of that many Americans, for one chatbot's answers
        const t = 0.25 + 0.75 * span(f, q.much, q.americans + 20)
        return <g>
          <Grad id="awpe-sky" top="#FFD4A8" bottom="#FFF4E0" />
          <rect x={0} y={420} width={W} height={660} fill="#B8D890" />
          {Array.from({ length: 260 }, (_, k) => k < Math.round(t * 260) ? <circle key={k} cx={100 + (k % 26) * 66 + (Math.floor(k / 26) % 2) * 33} cy={470 + Math.floor(k / 26) * 58} r={14} fill={MINI_C[k % 8]} stroke={INK} strokeWidth={2} /> : null)}
          <Tag x={960} y={120} t="≈ AS MUCH AS 2,600 AMERICANS USE AT HOME — EVERY DAY" s={0.55} fill={C.paper} o={on(f, q.americans, 8)} />
          <Tag x={960} y={250} t="FOR ONE CHATBOT'S TEXT ANSWERS" s={0.6} fill="#FFE8A8" o={on(f, q.chatbot, 8)} />
        </g>
      })()}
      {shot === 'services' && (() => {
        // # the data center pie: AI is one slice; email, photos, streaming, search slices pop in around it
        const sl = [['AI', q.s56, C.red], ['EMAIL', q.email, '#5AA8E8'], ['PHOTOS', q.photos, '#9ACF8A'], ['STREAMING', q.streaming, '#C8A8E8'], ['SEARCHES', q.searches, '#E8C84A']] as [string, number, string][]
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <g transform="translate(760 560)">{sl.map(([t, at, col], k) => { const a0 = (k / 5) * Math.PI * 2 - Math.PI / 2, a1 = ((k + 1) / 5) * Math.PI * 2 - Math.PI / 2; const s = 0.4 + 0.6 * on(f, at, 10); return <g key={t} transform={`scale(${s})`}><path d={`M0 0 L${340 * Math.cos(a0)} ${340 * Math.sin(a0)} A340 340 0 0 1 ${340 * Math.cos(a1)} ${340 * Math.sin(a1)} Z`} fill={col} stroke={INK} strokeWidth={5} /><text x={200 * Math.cos((a0 + a1) / 2)} y={200 * Math.sin((a0 + a1) / 2) + 14} textAnchor="middle" style={BB(40)} fill={INK}>{t}</text></g> })}</g>
          <Tag x={1460} y={400} t="AI IS ONLY PART OF WHAT DATA CENTERS DO" s={0.55} fill={C.paper} o={on(f, q.part, 8)} />
        </g>
      })()}
      <WGrade id="awsc" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s54 - 4} /><Flash f={f} at={q.s55 - 4} /><Flash f={f} at={q.s56 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-national (s57–s60)
const KN = {
  s57: 's57', all: 's57:all', american: 's57:american', centers: 's57:centers', used: 's57:used', billion: 's57:billion', gallons: 's57:gallons', site: 's57:site', three: 's57:three', times: 's57:times', much: 's57:much',
  s58: 's58', water58: 's58:water', about58: 's58:about', like: 's58:like', home: 's58:home', people: 's58:people', every: 's58:every', single: 's58:single', day: 's58:day',
  s59: 's59', count: 's59:count', power: 's59:power', plants: 's59:plants', berkeley: 's59:berkeley', lab: 's59:lab', puts: 's59:puts', part: 's59:part', times59: 's59:times', much59: 's59:much',
  s60: 's60', center60: 's60:center', growing: 's60:growing', biggest: 's60:biggest', alone: 's60:alone', could: 's60:could', almost: 's60:almost', twice: 's60:twice', every60: 's60:every',
}
const National: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KN)
  const shot = cut(f, [[0, 'bars'], [q.s58 - 4, 'city'], [q.s59 - 4, 'plants'], [q.s60 - 4, 'future']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'bars' && (() => {
        // # US map silhouette with data-center dots; bars 2014 vs 2023 (3×) — 17B GALLONS ON SITE
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          <path d="M140 360 L420 300 L760 320 L1000 280 L1100 360 L1060 520 L900 640 L700 700 L420 660 L220 560 Z" fill="#D8E4D0" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 22 }, (_, k) => <circle key={k} cx={220 + ((k * 137) % 820)} cy={360 + ((k * 71) % 280)} r={12} fill={C.red} opacity={on(f, q.centers + k, 4)} />)}
          <Calendar x={200} y={180} top="IN" big="2023" c={C.red} s={0.7} />
          <g transform="translate(1500 900)"><path d="M-260 0 H260" stroke={INK} strokeWidth={6} /><rect x={-200} y={-160} width={140} height={160} fill="#9AC8E8" stroke={INK} strokeWidth={5} /><text x={-130} y={50} textAnchor="middle" style={BB(36)} fill={INK}>2014</text><rect x={60} y={-480 * (0.3 + 0.7 * on(f, q.times, 20))} width={140} height={480 * (0.3 + 0.7 * on(f, q.times, 20))} fill={WAT2} stroke={INK} strokeWidth={5} /><text x={130} y={50} textAnchor="middle" style={BB(36)} fill={INK}>2023</text><Tag x={130} y={-540} t="3×" s={0.8} fill={C.gold} o={on(f, q.three, 8)} /></g>
          <Tag x={620} y={820} t="ALL U.S. DATA CENTERS: ≈ 17B GALLONS USED UP ON SITE" s={0.5} fill={C.paper} o={on(f, q.billion, 8)} />
        </g>
      })()}
      {shot === 'city' && (() => {
        // # that equals the home water of a whole city of ~580,000 people — a skyline of apartment blocks fills in
        const t = 0.25 + 0.75 * span(f, q.home, q.people + 20)
        return <g>
          <Grad id="awnc-sky" top="#FFC89A" bottom="#FFF0DC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A8B0" />
          {Array.from({ length: 16 }, (_, k) => k < Math.round(t * 16) ? <g key={k} transform={`translate(${60 + k * 116} ${FL})`}><rect x={0} y={-(260 + (k * 53) % 320)} width={104} height={260 + (k * 53) % 320} fill={['#7A8498', '#8A94A8', '#6A7488'][k % 3]} stroke={INK} strokeWidth={4} />{Array.from({ length: 8 }, (_, j) => <rect key={j} x={14 + (j % 2) * 44} y={-(230 + (k * 53) % 320) + Math.floor(j / 2) * 60} width={30} height={34} fill="#BDE6FF" />)}</g> : null)}
          <Board x={960} y={200} w={760} h={200} c="#0A1E2A"><text x={0} y={-30} textAnchor="middle" style={BB(34)} fill="#9AF0E0">THE HOME WATER OF ABOUT</text><text x={0} y={60} textAnchor="middle" style={BB(76)} fill={C.gold}>{Math.round(t * 580).toLocaleString('en-US')},000 PEOPLE</text></Board>
          <Tag x={960} y={380} t="EVERY SINGLE DAY" s={0.6} fill={C.paper} o={on(f, q.every, 8)} />
        </g>
      })()}
      {shot === 'plants' && (() => {
        // # add power-plant water: a second stack beside the first grows to ~12×
        const t = 0.2 + 0.8 * on(f, q.times59, 30)
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D0D8" />
          <g transform={`translate(600 ${FL})`}><rect x={-120} y={-60} width={240} height={60} fill={WAT} stroke={INK} strokeWidth={5} /><text y={50} textAnchor="middle" style={BB(32)} fill={INK}>ON SITE</text></g>
          <g transform={`translate(1100 ${FL})`}><rect x={-120} y={-60 - 660 * t} width={240} height={60 + 660 * t} fill="#5A6A8A" stroke={INK} strokeWidth={5} /><text y={50} textAnchor="middle" style={BB(32)} fill={INK}>AT POWER PLANTS</text><Tag x={0} y={-780 * t - 60} t="≈ 12× AS MUCH" s={0.7} fill={C.gold} o={on(f, q.times59, 8)} /></g>
          <CoolTower x={1600} y={FL} s={0.6} f={f} />
          <Tag x={760} y={100} t="BERKELEY LAB: COUNT THE POWER-PLANT WATER TOO" s={0.55} fill={C.paper} o={on(f, q.berkeley, 8)} />
        </g>
      })()}
      {shot === 'future' && (() => {
        // # a road sign 2028 ahead; a tank labeled ALL DATA CENTERS 2023 next to a twice-as-tall tank BIGGEST DATA CENTERS ALONE · 2028
        return <g>
          <Grad id="awnf-sky" top="#BDE0F8" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8B090" />
          <g transform="translate(560 940)"><rect x={-160} y={-300} width={320} height={300} rx={20} fill={WAT} stroke={INK} strokeWidth={6} /><text y={-330} textAnchor="middle" style={BB(32)} fill={INK}>EVERY DATA CENTER · 2023</text></g>
          <g transform="translate(1260 940)"><rect x={-160} y={-580 * (0.3 + 0.7 * on(f, q.twice, 24)) - 20} width={320} height={580 * (0.3 + 0.7 * on(f, q.twice, 24)) + 20} rx={20} fill={WAT2} stroke={INK} strokeWidth={6} /><text y={-620 * (0.3 + 0.7 * on(f, q.twice, 24)) - 40} textAnchor="middle" style={BB(32)} fill={INK}>BIGGEST ONES ALONE · 2028</text></g>
          <g transform="translate(1700 700)"><rect x={-10} y={0} width={20} height={240} fill="#6A6A70" /><rect x={-110} y={-70} width={220} height={100} rx={10} fill="#3A8A4A" stroke={INK} strokeWidth={4} /><text y={0} textAnchor="middle" style={BB(56)} fill="#FFFFFF">2028</text></g>
          <Tag x={960} y={100} t="AND IT IS GROWING — UP TO ALMOST TWICE" s={0.65} fill={C.paper} o={on(f, q.growing, 8)} />
        </g>
      })()}
      <WGrade id="awna" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s58 - 4} /><Flash f={f} at={q.s59 - 4} /><Flash f={f} at={q.s60 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ awr-local (s61–s65)
const KLO = {
  s61: 's61', but61: 's61:but', national: 's61:national', total: 's61:total', hides: 's61:hides', spread: 's61:spread', evenly: 's61:evenly', country: 's61:country',
  s62: 's62', building: 's62:building', draws: 's62:draws', local: 's62:local', supply: 's62:supply', giant: 's62:giant', household: 's62:household', never: 's62:never', tap: 's62:tap',
  s63: 's63', rainy: 's63:rainy', plenty: 's63:plenty', matter: 's63:matter', dry: 's63:dry', drought: 's63:drought', competes: 's63:competes', homes: 's63:homes', farms: 's63:farms',
  s64: 's64', google: 's64:google', percent: 's64:percent', fresh: 's64:fresh', low: 's64:low', risk: 's64:risk', running: 's64:running', percent2: 's64:percent#2', high: 's64:high',
  s65: 's65', real: 's65:real', question: 's65:question', drops: 's65:drops', answer: 's65:answer', whose: 's65:whose', water: 's65:water', come: 's65:come',
}
const Local: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KLO)
  const shot = cut(f, [[0, 'map'], [q.s62 - 4, 'house'], [q.s63 - 4, 'split'], [q.s64 - 4, 'risk'], [q.s65 - 4, 'whose']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'map' && (() => {
        // # a smooth national average blanket lifts off the map, revealing uneven hot spots of water use
        const lift = on(f, q.hides, 20)
        return <g>
          <rect width={W} height={H} fill="#EEF4FA" />
          <path d="M240 360 L620 280 L1100 300 L1500 260 L1700 380 L1640 620 L1400 780 L1000 840 L560 800 L300 660 Z" fill="#D8E4D0" stroke={INK} strokeWidth={6} />
          {[[500, 500, 90], [1300, 420, 60], [900, 700, 120], [1550, 600, 40], [700, 380, 30]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill={WAT2} opacity={0.7 * lift} />)}
          <path d="M240 360 L620 280 L1100 300 L1500 260 L1700 380 L1640 620 L1400 780 L1000 840 L560 800 L300 660 Z" fill="#9AC8E8" opacity={0.7 * (1 - lift)} transform={`translate(0 ${-lift * 300})`} />
          <Tag x={960} y={100} t="THE NATIONAL TOTAL HIDES SOMETHING" s={0.7} fill={C.paper} o={on(f, q.national, 8)} />
          <Tag x={960} y={980} t="THE WATER ISN'T SPREAD EVENLY" s={0.7} fill="#FFE8A8" o={on(f, q.evenly, 8)} />
        </g>
      })()}
      {shot === 'house' && (() => {
        // # a data center dressed as a giant house with its tap left running, drawing from one local reservoir
        return <g>
          <Grad id="awlh-sky" top="#BDE0F8" bottom="#F4FAFF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#9AB880" />
          <g transform="translate(420 840)"><ellipse rx={300} ry={90} fill={WAT} stroke={INK} strokeWidth={5} /><text y={160} textAnchor="middle" style={BB(36)} fill={INK}>ONE LOCAL SUPPLY</text></g>
          <path d="M720 840 H1080" stroke="#5A6A7A" strokeWidth={30} />
          <g transform="translate(1380 940)"><path d="M-380 -460 L0 -700 L380 -460 Z" fill="#C86A4A" stroke={INK} strokeWidth={6} /><rect x={-360} y={-460} width={720} height={460} fill="#D8DEE8" stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-320 + k * 110} y={-400} width={80} height={120} fill="#2A3444" />)}<g transform="translate(-400 -200)"><rect x={-60} y={-20} width={60} height={30} fill="#9AA4B0" stroke={INK} strokeWidth={4} /><rect x={-70} y={10} width={20} height={20} fill="#9AA4B0" />{Array.from({ length: 6 }, (_, k) => { const t = ((f / 14) + k / 6) % 1; return <Drop key={k} x={-60} y={40 + t * 160} s={0.5} /> })}</g></g>
          <Tag x={1380} y={140} t="A GIANT HOUSEHOLD THAT NEVER TURNS OFF THE TAP" s={0.55} fill={C.paper} o={on(f, q.giant, 8)} />
        </g>
      })()}
      {shot === 'split' && (() => {
        // # split screen: RAINY place with full lake — "MAY NOT MATTER"; DRY place in drought, cracked earth, a farm, homes and
        //   the data center tugging at one shrinking pond
        return <g>
          <rect x={0} y={0} width={960} height={H} fill="#9AB8D0" />
          {Array.from({ length: 30 }, (_, k) => <path key={k} d={`M${(k * 67) % 960} ${((f * 8 + k * 53) % 1080)} l-10 30`} stroke="#E8F4FF" strokeWidth={3} />)}
          <ellipse cx={480} cy={820} rx={360} ry={110} fill={WAT} stroke={INK} strokeWidth={5} />
          <DC x={480} y={700} s={0.4} f={f} label="" />
          <Tag x={480} y={160} t="RAINY PLACE · PLENTY OF WATER" s={0.5} fill={C.paper} o={on(f, q.rainy, 8)} />
          <Tag x={480} y={280} t="MAY NOT MATTER MUCH" s={0.55} fill="#B8F0A0" o={on(f, q.matter, 8)} />
          <g opacity={on(f, q.dry, 8)}><rect x={960} y={0} width={960} height={H} fill="#E8C898" /><circle cx={1760} cy={160} r={90} fill="#FFE14A" /><rect x={960} y={760} width={960} height={320} fill="#C8A070" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${1000 + k * 120} 800 l30 60 l-20 40 l40 60`} stroke="#8A6A40" strokeWidth={4} fill="none" />)}
            <ellipse cx={1440} cy={860} rx={lerp(220, 120, on(f, q.competes, 30))} ry={lerp(60, 30, on(f, q.competes, 30))} fill={WAT} stroke={INK} strokeWidth={4} />
            {[[1080, 'HOMES'], [1440, 'FARMS'], [1800, 'DATA CENTER']].map(([x, t], k) => <g key={t as string} opacity={on(f, [q.homes, q.farms, q.competes][k], 8)}><path d={`M${x} 680 Q${(x as number + 1440) / 2} 760 1440 850`} stroke="#5A6A7A" strokeWidth={10} fill="none" /><Tag x={x as number} y={620} t={t as string} s={0.45} fill={C.paper} /></g>)}
            <Tag x={1440} y={160} t="DRY PLACE · DURING A DROUGHT" s={0.5} fill={C.paper} /><Tag x={1440} y={280} t="IT COMPETES WITH HOMES AND FARMS" s={0.5} fill="#FFD0C8" o={on(f, q.competes, 8)} /></g>
        </g>
      })()}
      {shot === 'risk' && (() => {
        // # Google 2024 fresh water by place: a bar 72% green LOW RISK, 14% red HIGH RISK, rest grey
        const t = 0.3 + 0.7 * on(f, q.percent, 24)
        return <g>
          <rect width={W} height={H} fill="#F4F8FC" />
          <Calendar x={200} y={180} top="GOOGLE" big="2024" c={C.red} s={0.7} />
          <g transform="translate(960 560)"><rect x={-760} y={-80} width={1520} height={160} rx={20} fill="#E0E4EA" stroke={INK} strokeWidth={6} /><rect x={-760} y={-80} width={1520 * 0.72 * t} height={160} rx={20} fill="#5AC88A" /><rect x={760 - 1520 * 0.14 * on(f, q.high, 16)} y={-80} width={1520 * 0.14 * on(f, q.high, 16)} height={160} fill={C.red} /><text x={-760 + 1520 * 0.36} y={20} textAnchor="middle" style={BB(80)} fill="#FFFFFF" opacity={t}>72% LOW RISK</text><text x={760 - 1520 * 0.07} y={20} textAnchor="middle" style={BB(50)} fill="#FFFFFF" opacity={on(f, q.high, 8)}>14%</text></g>
          <Tag x={1460} y={800} t="14% FROM PLACES AT HIGH RISK OF RUNNING SHORT" s={0.5} fill="#FFD0C8" o={on(f, q.high, 8)} />
          <Tag x={960} y={300} t="WHERE ITS FRESH WATER CAME FROM" s={0.65} fill={C.paper} o={on(f, q.fresh, 8)} />
        </g>
      })()}
      {shot === 'whose' && (() => {
        // # one drop under a magnifier reveals a tiny house and a farm inside it — WHOSE WATER?
        return <g>
          <rect width={W} height={H} fill="#1E2A3A" />
          <Drop x={960} y={600} s={8} />
          <g transform="translate(960 640)" opacity={on(f, q.whose, 8)}><rect x={-120} y={-60} width={110} height={90} fill="#F4E0C8" stroke={INK} strokeWidth={4} /><path d="M-130 -60 L-65 -110 L0 -60 Z" fill="#C86A4A" stroke={INK} strokeWidth={4} /><rect x={40} y={-30} width={120} height={60} fill="#9ACF8A" stroke={INK} strokeWidth={4} />{[50, 80, 110, 140].map((x) => <path key={x} d={`M${x} -30 V-70`} stroke="#3A8A4A" strokeWidth={6} />)}</g>
          <g transform={`translate(${lerp(1500, 1180, on(f, q.whose, 16))} 420)`}><circle r={150} fill="none" stroke="#D8D8E0" strokeWidth={24} /><path d="M106 106 L240 240" stroke="#D8D8E0" strokeWidth={30} /></g>
          <Tag x={960} y={100} t="NOT HOW MANY DROPS ONE ANSWER USES…" s={0.65} fill={C.paper} o={on(f, q.real, 8)} />
          <Tag x={960} y={980} t="…BUT WHOSE WATER THOSE DROPS COME FROM" s={0.65} fill="#FFE8A8" o={on(f, q.whose, 8)} />
        </g>
      })()}
      <WGrade id="awlo" tint="#7AC0FF" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s62 - 4} /><Flash f={f} at={q.s63 - 4} /><Flash f={f} at={q.s64 - 4} /><Flash f={f} at={q.s65 - 4} />
    </g>
  )
}

export const AWX_C = [
  makePiece('awr-compare', 'Alive redraw, s48–s52: a cutaway home where SHOWER · SINK · TOILET · WASHING · GARDEN · KITCHEN rooms each light a drop and a giant tub fills, AVERAGE AMERICAN · AT HOME ≈ 82 GALLONS/DAY, MORE THAN 300 LITRES; a huge sea of blue tiles with one red speck circled, HER WHOLE AI HABIT < 1/100 OF 1% OF HER OWN WATER USE; ONE AI EMAIL = a full water bottle, then THAT 2024 ESTIMATE ASSUMED ≈ 600× THE ELECTRICITY and the bottle shrinks; Lena shrugs FOR ONE PERSON — REALLY TINY, then a sandy small town and data center under a big WHY DO TOWNS WORRY?', {
    mood: 'light', Component: Compare, beats: Object.values(KC), sfx: [['s49:hundredth', 'pop', 0.05], ['s52:why', 'pop', 0.05]] }),
  makePiece('awr-scale', 'Alive redraw, s53–s56: STEP 4 · HOW IT ADDS UP — a giant dark funnel where thousands of drops rain down into three data centers, BILLIONS — LANDING IN THE SAME FEW BUILDINGS; a swimming pool fills as a board counts CHATGPT · 2.5B QUESTIONS × 1/15 TSP ≈ 212,000 GAL, EVERY DAY — JUST AT THE DATA CENTERS; a field fills with hundreds of coloured dots, ≈ AS MUCH AS 2,600 AMERICANS USE AT HOME — FOR ONE CHATBOT\'S TEXT ANSWERS; a pie where AI is one red slice beside EMAIL · PHOTOS · STREAMING · SEARCHES', {
    mood: 'light', Component: Scale, beats: Object.values(KS), sfx: [['s54:gallons', 'pop', 0.05], ['s55:americans', 'tick', 0.04]] }),
  makePiece('awr-national', 'Alive redraw, s57–s60: IN 2023 a U.S. map lights up with red data-center dots while a 2023 bar towers 3× over 2014, ≈ 17B GALLONS USED UP ON SITE; a sunset skyline builds block by block as THE HOME WATER OF ABOUT 580,000 PEOPLE — EVERY SINGLE DAY; a short ON SITE block beside a towering AT POWER PLANTS column, ≈ 12× AS MUCH; a green 2028 road sign beside a tank for EVERY DATA CENTER · 2023 and a twice-as-tall BIGGEST ONES ALONE · 2028', {
    mood: 'light', Component: National, beats: Object.values(KN), sfx: [['s57:three', 'pop', 0.05], ['s59:times', 'pop', 0.05]] }),
  makePiece('awr-local', 'Alive redraw, s61–s65: a smooth blue blanket lifts off a national map revealing uneven deep-blue hot spots, THE WATER ISN\'T SPREAD EVENLY; a data center dressed as a giant red-roofed house with a tap left dripping, fed by ONE LOCAL SUPPLY reservoir; split screen — RAINY PLACE · PLENTY OF WATER with a full lake, MAY NOT MATTER MUCH vs a sun-baked cracked DRY PLACE where HOMES, FARMS and a DATA CENTER pipe from one shrinking pond, IT COMPETES WITH HOMES AND FARMS; GOOGLE 2024 a bar 72% LOW RISK green with 14% red at the end; a giant drop under a magnifier hiding a little house and farm, …BUT WHOSE WATER THOSE DROPS COME FROM', {
    mood: 'light', Component: Local, beats: Object.values(KLO), sfx: [['s63:drought', 'tick', 0.05], ['s65:whose', 'pop', 0.05]] }),
]
