// ============================================================
// COVERS v2 — Shorts, batch 1 (12). Tall 1080×1920: words up top,
// hero object in the middle, nothing important below y 1560 (Shorts UI).
// ============================================================
import React from 'react'
import { v2, Bg, Floor, Canvas2, Say, P, Crash, Bill, Coin, Spray, Stamp, Sign, Face, Phone, BrandCard, Arches, INK } from './kit'

const T = 'tall' as const
const S = (folder: string, id: string, concept: string, C: React.FC) => v2('shorts', folder, id, concept, C)

// # 1 — 4% of stocks: four tiny stocks hold a giant trophy above a field of cracked tombstones; "4% DID IT ALL"
export const S_4PCT = S('4 Percent of Stocks Made All the Gains', 's4pct',
  'A giant gold trophy held up by just four glowing stocks above a field of grey cracked ones: "4% DID IT ALL".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="s4" top="#2A1A5A" bottom="#08041A" glow={{ x: 540, y: 950, r: 520, color: '#F2B632', o: 0.45 }} />
    <Floor c={T} y={1380} color="#120A2E" />
    {Array.from({ length: 9 }, (_, k) => <g key={k} opacity={0.6}><rect x={40 + k * 115} y={1300 + (k % 2) * 30} width={80} height={110} rx={30} fill="#4A4A5A" stroke={INK} strokeWidth={6} /></g>)}
    <P id="trophy" x={540} y={900} s={760} />
    {[0, 1, 2, 3].map((k) => <Coin key={k} x={330 + k * 140} y={1240} r={56} t="↑" />)}
    <Say lines={[{ t: '4% DID', size: 230, color: '#F2B632' }, { t: 'IT ALL', size: 230 }]} x={540} y={200} ring="#08041A" />
  </Canvas2>
))

// # 2 — good vs bad debt: two identical $16K bills — one grows a house, one catches fire; "SAME $16K"
export const S_GOODDEBT = S('Good Debt vs Bad Debt', 'sgooddebt',
  'Two identical $16K loan papers side by side: one sprouts a glowing house, the other is on fire: "SAME $16K".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="gd" top="#2FB86A" bottom="#E5383B" vig={0.3} />
    <rect x={540} y={0} width={540} height={1920} fill="#C82A2A" opacity={0.85} />
    <rect x={0} y={0} width={540} height={1920} fill="#2A9A5A" opacity={0.85} />
    <path d="M540 520 L540 1600" stroke="#FFFFFF" strokeWidth={14} strokeDasharray="30 24" />
    <P id="house" x={270} y={900} s={460} />
    <P id="fire" x={810} y={900} s={460} />
    <Sign x={270} y={1250} w={360} h={130} bg="#FFFFFF" t="$16K" fg="#1E6A3A" size={110} />
    <Sign x={810} y={1250} w={360} h={130} bg="#FFFFFF" t="$16K" fg="#9A1010" size={110} />
    <Say lines={[{ t: 'SAME $16K.', size: 190 }, { t: 'OPPOSITE.', size: 200, color: '#FFE04A' }]} x={540} y={220} ring="#14281A" />
  </Canvas2>
))

// # 3 — Instagram: a phone in Instagram colours with YOU wearing a price tag; "YOU = $67/YEAR"
export const S_INSTA = S("How Much You're Worth to Instagram", 'sinsta',
  'A phone glowing in Instagram sunset colours, a profile picture wearing a gold price tag: "YOU = $67 A YEAR".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="ig" top="#FEDA75" bottom="#962FBF" rays={{ x: 540, y: 1000, color: '#FFFFFF', o: 0.16 }} vig={0.3} />
    <rect x={0} y={1100} width={1080} height={820} fill="#D62976" opacity={0.5} />
    <Phone x={540} y={1050} s={1.35} screen="#FFFFFF">
      <circle cx={0} cy={-140} r={100} fill="#F2CCAE" stroke="#D62976" strokeWidth={14} />
      <circle cx={0} cy={-170} r={36} fill="#5A3A22" /><path d="M-60 -80 Q0 -130 60 -80" fill="#5A3A22" />
      {[40, 110, 180].map((y) => <rect key={y} x={-120} y={y} width={240} height={40} rx={10} fill="#E6E6EE" />)}
    </Phone>
    <g transform="rotate(14 820 800)"><path d="M680 730 L940 730 L990 800 L940 870 L680 870 Z" fill="#F2B632" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <text x={830} y={835} textAnchor="middle" style={{ font: '400 100px "Bebas Neue"' }} fill="#3A0A2A">$67</text></g>
    <Say lines={[{ t: 'YOU = $67', size: 210 }, { t: 'A YEAR', size: 200, color: '#FFE04A' }]} x={540} y={210} ring="#4A0E5A" />
  </Canvas2>
))

// # 4 — Visa: a Visa card swiping, coins flying off every swipe; "EVERY SWIPE PAYS"
export const S_VISA = S('How Visa Makes $23 Billion a Year From Your Card', 'svisa',
  'A gleaming blue-and-gold Visa card mid-swipe, a coin spinning off with every swipe: "EVERY SWIPE PAYS THEM".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="vs" top="#1A1F71" bottom="#05082A" glow={{ x: 540, y: 980, r: 520, color: '#F7B600', o: 0.4 }} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${120 + k * 40} ${760 + k * 120} L${300 + k * 40} ${760 + k * 120}`} stroke="#F7B600" strokeWidth={14} strokeLinecap="round" opacity={0.6} />)}
    <BrandCard x={560} y={980} r={-12} s={0.95} a="#1A1F71" b="#F7B600" name="VISA" sub="•••• 4242" />
    {[[860, 700], [940, 860], [880, 1260], [220, 1300]].map(([x, y], k) => <Coin key={k} x={x} y={y} r={60} />)}
    <Say lines={[{ t: 'EVERY SWIPE', size: 180 }, { t: 'PAYS THEM', size: 220, color: '#F7B600' }]} x={540} y={220} ring="#05082A" />
  </Canvas2>
))

// # 5 — 2000's safe giants: a giant marble pillar labelled SAFE crumbling and falling; "SAFE GIANTS. CRASHED."
export const S_Y2000 = S('In 2000, the Safest Stocks Were the Giants Too', 'sy2000',
  'A huge marble pillar stamped SAFE 2000 cracking and toppling under a red crash line: "SAFE GIANTS. CRASHED."', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="y2" top="#C8CCD6" bottom="#5A6270" vig={0.4} />
    <Crash pts={[[100, 600], [300, 680], [420, 640], [600, 1000], [720, 940], [980, 1450]]} w={36} />
    <g transform="rotate(16 540 1500)"><rect x={380} y={700} width={320} height={800} fill="#F4F2EC" stroke={INK} strokeWidth={12} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${420 + k * 80} 720 L${420 + k * 80} 1480`} stroke="#C8C4B8" strokeWidth={10} />)}
      <rect x={340} y={660} width={400} height={70} fill="#E8E4DA" stroke={INK} strokeWidth={10} />
      <Stamp x={540} y={1000} t="SAFE" size={150} fill="#1B2A44" ring="#F4F2EC" r={-90} /></g>
    <P id="cracks" x={560} y={1100} s={520} />
    <Sign x={540} y={1500} w={300} h={110} bg="#B3261E" t="2000" size={90} />
    <Say lines={[{ t: 'SAFE GIANTS.', size: 180 }, { t: 'CRASHED.', size: 240, color: '#B3261E' }]} x={540} y={200} ring="#FFFFFF" ink="#1B2A44" />
  </Canvas2>
))

// # 6 — lose 50, gain 50: three bars $100 → $50 → $75 with the gap glowing red; "STILL DOWN 25%"
export const S_LOSE50 = S("Lose 50%, Gain 50%, and You're Still Down", 'slose50',
  'Three money bars: $100, crashing to $50, climbing back only to $75, the missing gap glowing red: "STILL DOWN 25%".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="l50" top="#FFE9C8" bottom="#FFB27A" rays={{ x: 540, y: 1200, color: '#FFFFFF', o: 0.25 }} vig={0.2} />
    <Floor c={T} y={1480} color="#C46A3A" />
    {[[200, 1.0, '#2FB86A', '$100', '-50%'], [540, 0.5, '#E5383B', '$50', '+50%'], [880, 0.75, '#F2A81E', '$75', '']].map(([x, f, c, t, d], k) => <g key={k}>
      <rect x={Number(x) - 120} y={1480 - 720 * Number(f)} width={240} height={720 * Number(f)} rx={14} fill={String(c)} stroke={INK} strokeWidth={10} />
      <Stamp x={Number(x)} y={1480 - 720 * Number(f) - 30} t={String(t)} size={110} fill="#1B1B1F" ring="#FFFFFF" />
      {d && <Stamp x={Number(x) + 170} y={1480 - 720 * Number(f) + 120} t={String(d)} size={70} fill={k === 0 ? '#E5383B' : '#2FB86A'} />}
    </g>)}
    <rect x={760} y={760} width={240} height={180} rx={10} fill="#E5383B" opacity={0.35} stroke="#E5383B" strokeWidth={8} strokeDasharray="20 14" />
    <Say lines={[{ t: 'STILL', size: 230 }, { t: 'DOWN 25%', size: 210, color: '#E5383B' }]} x={540} y={170} ring="#FFFFFF" ink="#1B1B1F" />
  </Canvas2>
))

// # 7 — McDonald's rent: the golden arches on top of a building with a RENT stamp, the burger tiny; "IT'S A LANDLORD"
export const S_MCD = S("McDonald's Makes More From Rent Than From Burgers", 'smcd',
  'The golden arches rise over a little restaurant stamped RENT DUE, a tiny burger in front: "SECRETLY A LANDLORD".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="mc" top="#DA291C" bottom="#7A0A08" rays={{ x: 540, y: 900, color: '#FFC72C', o: 0.18 }} vig={0.35} />
    <Floor c={T} y={1420} color="#5A0806" />
    <Arches x={540} y={760} s={1.25} />
    <P id="shop-mini" x={540} y={1180} s={520} />
    <Stamp x={540} y={1150} t="RENT DUE" size={110} fill="#FFC72C" ring={INK} r={-8} />
    <P id="receipt" x={880} y={1360} s={240} r={12} />
    <Say lines={[{ t: 'SECRETLY A', size: 190 }, { t: 'LANDLORD', size: 240, color: '#FFC72C' }]} x={540} y={200} ring="#4A0604" />
  </Canvas2>
))

// # 8 — lottery: a lottery ticket and a dollar coin cut in three, one third taken; "THEY KEEP 33¢"
export const S_LOTTO = S('The Lottery Keeps 33 Cents of Every Dollar', 'slotto',
  'A giant golden dollar coin sliced like a pie, a third of it pulled away by the state, a scratch ticket behind: "THEY KEEP 33¢".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="lt" top="#7A2AFF" bottom="#1E0A5A" rays={{ x: 540, y: 1000, color: '#FFD23A', o: 0.16 }} vig={0.35} />
    <g transform="translate(300 1000) rotate(-12) scale(0.85)"><rect x={-200} y={-280} width={400} height={560} rx={20} fill="#FFE04A" stroke={INK} strokeWidth={10} />
      <text x={0} y={-180} textAnchor="middle" style={{ font: '400 110px "Bebas Neue"' }} fill="#7A2AFF">LOTTO</text>
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-160 + (k % 3) * 110} y={-80 + Math.floor(k / 3) * 120} width={90} height={90} rx={12} fill="#B8B0C8" stroke={INK} strokeWidth={6} />)}</g>
    <g transform="translate(640 1250)">
      <path d="M0 0 L0 -300 A300 300 0 1 1 -259.8 150 Z" fill="#F2B632" stroke={INK} strokeWidth={12} />
      <g transform="translate(-60 -30)"><path d="M0 0 L-259.8 150 A300 300 0 0 1 0 -300 Z" fill="#E5383B" stroke={INK} strokeWidth={12} /></g>
      <Stamp x={60} y={80} t="67¢" size={140} fill="#8A5A0E" ring="#F2B632" />
      <Stamp x={-200} y={-60} t="33¢" size={110} fill="#FFFFFF" ring="#7A0A10" />
    </g>
    <Say lines={[{ t: 'THEY KEEP', size: 210 }, { t: '33¢', size: 300, color: '#FFD23A' }]} x={540} y={180} ring="#14063A" />
  </Canvas2>
))

// # 9 — minimum payment trap: a credit card sitting in a steel bear trap; "MINIMUM = TRAP"
export const S_MINPAY = S('The Minimum Payment Trap', 'sminpay',
  'A shiny credit card lying in the jaws of a steel bear trap, a MIN PAYMENT $25 tag tied to it: "MINIMUM = TRAP".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="mp" top="#FF8A3D" bottom="#B0301A" rays={{ x: 540, y: 1100, color: '#FFFFFF', o: 0.18 }} vig={0.35} />
    <Floor c={T} y={1380} color="#6A1A0A" />
    <g transform="translate(0 120)"><BrandCard x={540} y={1040} r={-6} s={0.85} a="#1B2A44" name="CREDIT" sub="MIN $25" />
    {/* # steel jaws closing on the card */}
    <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <path d="M80 1300 Q540 1500 1000 1300 L960 1260 Q540 1420 120 1260 Z" fill="#8A90A0" />
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${170 + k * 90} ${1290 + Math.sin(k / 8 * Math.PI) * 90} l40 -90 l40 90`} fill="#C8CCD6" />)}
      <path d="M80 760 Q540 600 1000 760 L960 800 Q540 680 120 800 Z" fill="#8A90A0" />
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${170 + k * 90} ${770 - Math.sin(k / 8 * Math.PI) * 90} l40 90 l40 -90`} fill="#C8CCD6" />)}
    </g></g>
    <Say lines={[{ t: 'MINIMUM', size: 240 }, { t: '= TRAP', size: 260, color: '#FFE04A' }]} x={540} y={190} ring="#5A1408" />
  </Canvas2>
))

// # 10 — your $100 in an index fund: a $100 bill sliced into pieces, the biggest slices flying to a few towers; "YOUR $100, SPLIT"
export const S_INDEX100 = S('Where Your 100 Dollars in an Index Fund Really Goes', 'sindex100',
  'A big $100 bill cut into strips by giant scissors, the fattest strips flying to a few huge company towers: "YOUR $100, SPLIT".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="i100" top="#2FC6E0" bottom="#0B4A7A" rays={{ x: 540, y: 900, color: '#FFFFFF', o: 0.16 }} vig={0.3} />
    <Floor c={T} y={1480} color="#08305A" />
    <P id="skyscraper" x={250} y={1250} s={520} /><P id="skyscraper" x={800} y={1200} s={600} />
    {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${260 + k * 140} ${780 + (k % 2) * 50}) rotate(${-18 + k * 9})`}><rect x={-50} y={-130} width={100} height={260} rx={8} fill="#5FBF6A" stroke={INK} strokeWidth={7} /><text y={20} textAnchor="middle" style={{ font: '400 70px "Bebas Neue"' }} fill="#1E5A2A">{['$', '1', '0', '0', '$'][k]}</text></g>)}
    <Say lines={[{ t: 'YOUR $100,', size: 210 }, { t: 'SPLIT', size: 280, color: '#FFE04A' }]} x={540} y={200} ring="#08305A" />
  </Canvas2>
))

// # 11 — money's value: a $100 bill floating under a spotlight with a big question mark; "JUST PAPER?"
export const S_VALUE = S("Where Your Money's Value Really Comes From", 'svalue',
  'A single $100 bill floats glowing under a spotlight, a big question mark behind it: "JUST PAPER?"', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="mv" top="#0F4A3A" bottom="#021A12" spot={{ x: 540, o: 0.32 }} glow={{ x: 540, y: 1000, r: 520, color: '#7CF0B0', o: 0.35 }} />
    <P id="question" x={540} y={820} s={640} o={0.5} />
    <Bill x={540} y={1100} s={3.6} r={-8} />
    <Stamp x={540} y={1130} t="100" size={170} fill="#E8FFF0" ring="#1E5A2A" r={-8} />
    <Say lines={[{ t: 'JUST', size: 260 }, { t: 'PAPER?', size: 280, color: '#7CF0B0' }]} x={540} y={180} ring="#021A12" />
  </Canvas2>
))

// # 12 — airline overbooking: one plane seat with two boarding passes for 12A; "SOLD TWICE"
export const S_SEATS = S("Why Airlines Sell Seats That Don't Exist", 'sseats',
  'One blue plane seat with two identical boarding passes for seat 12A crossing over it: "SOLD TWICE".', () => (
  <Canvas2 c={T}>
    <Bg c={T} id="st" top="#5BC0FF" bottom="#1A5AB0" rays={{ x: 540, y: 1000, color: '#FFFFFF', o: 0.18 }} vig={0.3} />
    <g transform="translate(540 1300)" strokeLinejoin="round">
      <rect x={-200} y={-460} width={400} height={520} rx={60} fill="#2F5FD0" stroke={INK} strokeWidth={12} />
      <rect x={-240} y={40} width={480} height={160} rx={40} fill="#2A4FB0" stroke={INK} strokeWidth={12} />
      <rect x={-140} y={-420} width={280} height={90} rx={30} fill="#F7F4EE" stroke={INK} strokeWidth={8} />
      <rect x={-250} y={-80} width={60} height={200} rx={20} fill="#1E3A8A" stroke={INK} strokeWidth={8} /><rect x={190} y={-80} width={60} height={200} rx={20} fill="#1E3A8A" stroke={INK} strokeWidth={8} />
    </g>
    {[[-14, 340, 980], [12, 740, 1060]].map(([r, x, y], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-200} y={-90} width={400} height={180} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
      <rect x={-200} y={-90} width={80} height={180} rx={16} fill="#E5383B" stroke={INK} strokeWidth={10} />
      <text x={40} y={40} textAnchor="middle" style={{ font: '400 120px "Bebas Neue"' }} fill="#1B2A44">12A</text></g>)}
    <Say lines={[{ t: 'SOLD', size: 280 }, { t: 'TWICE', size: 280, color: '#FFE04A' }]} x={540} y={170} ring="#0E3A7A" />
  </Canvas2>
))

export const SHORTS1 = [S_4PCT, S_GOODDEBT, S_INSTA, S_VISA, S_Y2000, S_LOSE50, S_MCD, S_LOTTO, S_MINPAY, S_INDEX100, S_VALUE, S_SEATS]
