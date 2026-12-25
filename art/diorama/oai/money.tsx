// ---------------------------------------------------------------- s67–s94: beyond the chat window, and how it makes money
// A) s67–s73 a shelf of glass display cases lights one by one: DALL-E (an easel painting itself from a typed sentence, 2021),
//            an iPhone with the chat box inside (APPLE INTELLIGENCE, 2024), a film reel SORA that gets a cross and is boxed
//            away (SHUT, MARCH 2026), a laptop CODEX writing code (2 MILLION A WEEK).
// B) s74–s80 three money doors; door 1 SUBSCRIPTIONS: a FREE ticket and a crowd; 50 MILLION PAY; a PRO card $200/MONTH;
//            then 18 little people in a row with exactly one holding a coin (ABOUT 1 IN 18 PAYS).
// C) s81–s85 door 2 BUSINESSES: an office plugs into the chat box; text is chopped into tokens (TO·KEN pieces) that flow
//            on a belt; a TOKEN counter 15 BILLION A MINUTE; a bar 30% → 40% OF THE MONEY.
// D) s86–s88 door 3 ADS: an ad card slides into the free chat box; a coin meter reaches $100M A YEAR PACE in under six weeks.
// E) s89–s94 two piles of coins: END OF 2024 $1B EVERY 3 MONTHS vs MARCH 2026 $2B EVERY MONTH; ×6; a day page ≈$66M;
//            then a plug and a lightning bolt on "catch".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Bar, Cal, ChatBox, Coin, Cross, Day, Defs, G, Grain, IN, Mark, Night, O, Sack, Shade, Tag, Ticket, Tower, cues, easeInOut, fadeIn, lerp, on, pop, rnd, scene, span, clamp01 } from './kit'

const M = {
  never67: 's67:never', only67: 's67:only', made67: 's67:made',
  twentyone68: 's68:twentyone', dalle68: 's68:dalle', draws68: 's68:draws', pictures68: 's68:pictures', sentence68: 's68:sentence',
  twentyfour69: 's69:twentyfour', apple69: 's69:apple', iphones69: 's69:iphones', intelligence69: 's69:intelligence',
  video70: 's70:video', sora70: 's70:sora', march70: 's70:march', shut70: 's70:shut', tools70: 's70:tools', work70: 's70:work',
  biggest71: 's71:biggest', codex71: 's71:codex', writes71: 's71:writes', code71: 's71:code',
  two72: 's72:two', million72: 's72:million', week72: 's72:week',
  selling73: 's73:selling', window73: 's73:window', money73: 's73:money',
  makes74: 's74:makes', three74: 's74:three', ways74: 's74:ways',
  first75: 's75:first', subscriptions75: 's75:subscriptions',
  free76: 's76:free', fifty76: 's76:fifty', pay76: 's76:pay', monthly76: 's76:monthly',
  top77: 's77:top', pro77: 's77:pro', hundred77: 's77:hundred',
  nine78: 's78:nine', weekly78: 's78:weekly', users78: 's78:users',
  fifty79: 's79:fifty', divided79: 's79:divided', eighteen79: 's79:eighteen',
  every80: 's80:every', eighteen80: 's80:eighteen', pays80: 's80:pays',
  second81: 's81:second', businesses81: 's81:businesses',
  companies82: 's82:companies', work82: 's82:work', plug82: 's82:plug', apps82: 's82:apps', text82: 's82:text',
  tokens83: 's83:tokens', token83: 's83:token', piece83: 's83:piece', word83: 's83:word',
  says84: 's84:says', fifteen84: 's84:fifteen', billion84: 's84:billion', minute84: 's84:minute',
  march85: 's85:march', forty85: 's85:forty', thirty85: 's85:thirty', earlier85: 's85:earlier',
  third86: 's86:third', ads86: 's86:ads',
  early87: 's87:early', showing87: 's87:showing', free87: 's87:free',
  six88: 's88:six', weeks88: 's88:weeks', pace88: 's88:pace', hundred88: 's88:hundred', year88: 's88:year',
  together89: 's89:together', grew89: 's89:grew',
  twentyfour90: 's90:twentyfour', one90: 's90:one', billion90: 's90:billion', three90: 's90:three', months90: 's90:months',
  march91: 's91:march', two91: 's91:two', month91: 's91:month',
  six92: 's92:six', times92: 's92:times', year92: 's92:year',
  two93: 's93:two', sixtysix93: 's93:sixtysix', day93: 's93:day',
  catch94: 's94:catch', started94: 's94:started', story94: 's94:story',
}
const EXTRA: string[] = ["s69:twenty","s69:chatgpt","s70:openai","s72:twenty","s73:openai","s73:then","s76:use","s78:compare","s79:million#2","s80:use","s83:bits","s85:businesses","s85:money","s88:bringing","s91:earning"]

const Case: React.FC<{ x: number; o: number; lit: number; children: React.ReactNode; label: string; sub: string }> = ({ x, o, lit, children, label, sub }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} 0)`}><Shade x={0} y={G} w={360} />
    <rect x={-170} y={G - 120} width={340} height={120} fill={O.stoneD} /><rect x={-160} y={340} width={320} height={G - 460} rx={14} fill="#fff" fillOpacity={0.35 + 0.3 * lit} stroke="#fff" strokeWidth={6} />
    {lit > 0 && <circle cx={0} cy={560} r={200} fill="url(#oa-glow)" opacity={lit * 0.6} />}
    <g transform="translate(0 600)">{children}</g>
    <Tag x={0} y={G - 70} text={label} size={40} bg={O.ink} /><text x={0} y={G - 14} textAnchor="middle" fill={O.ink} style={BB(30, 2)}>{sub}</text>
  </g>
)

const Money: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s74') - 4, BC = c('s81') - 4, CD = c('s86') - 4, DE = c('s89') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = scene(f, CD, DE), Es = fadeIn(f, DE)
  const paint = span(f, t.draws68, t.sentence68 + 10)
  const soraBox = easeInOut(span(f, t.shut70 - 2, t.work70 + 6))
  const row18 = Math.floor(lerp(0, 18, span(f, t.every80 - 4, t.eighteen80 + 8)) + 0.001)
  const belt = (f / 3) % 120
  const adPace = easeInOut(span(f, t.weeks88 - 4, t.year88 + 6))
  return (
    <g>
      <Defs />
      {/* ---------------- A) beyond the chat window ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} />
        <Case x={330} o={on(f, t.dalle68 - 6, 8)} lit={on(f, t.dalle68, 10)} label="DALL-E" sub="2021">
          <rect x={-90} y={-110} width={180} height={150} rx={8} fill="#fff" stroke={O.ink2} strokeWidth={6} /><g clipPath="none"><rect x={-80} y={-100} width={160 * paint} height={130} fill={O.skyD} /><circle cx={30} cy={-60} r={26 * paint} fill={O.sun} /><path d={`M-80 30 L-30 ${-30 * paint} L20 30 Z`} fill={O.mintD} opacity={paint} /></g>
          <rect x={-100} y={60} width={200} height={40} rx={14} fill={O.coralL} /><text y={88} textAnchor="middle" fill={O.ink} style={IN(20, 600)}>"a sunny hill"</text>
        </Case>
        <Case x={750} o={on(f, t.apple69 - 6, 8)} lit={on(f, t.iphones69, 10)} label="ON IPHONES" sub="2024">
          <rect x={-70} y={-140} width={140} height={260} rx={24} fill={O.ink} /><rect x={-60} y={-128} width={120} height={236} rx={16} fill="#fff" /><rect x={-60} y={-128} width={120} height={30} rx={14} fill={O.mint} />
          <rect x={-46} y={-80} width={80} height={24} rx={10} fill={O.coralL} /><rect x={-34} y={-44} width={80} height={24} rx={10} fill={O.mintL} />
        </Case>
        <Case x={1170} o={on(f, t.sora70 - 6, 8)} lit={on(f, t.sora70, 10) * (1 - soraBox)} label="SORA" sub={f >= t.march70 ? 'SHUT · MARCH 2026' : 'VIDEO APP'}>
          <g opacity={1 - soraBox * 0.6}><circle r={80} fill={O.ink} /><g transform={`rotate(${f * 3})`}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.cos(k * 1.256) * 44} cy={Math.sin(k * 1.256) * 44} r={18} fill={O.tealL} />)}</g></g>
          <Cross x={0} y={0} s={0.8} p={on(f, t.shut70, 10)} />
        </Case>
        <Case x={1590} o={on(f, t.codex71 - 6, 8)} lit={on(f, t.codex71, 10)} label="CODEX" sub={f >= t.two72 ? '2 MILLION A WEEK' : 'WRITES CODE'}>
          <rect x={-120} y={-90} width={240} height={150} rx={12} fill={O.ink} /><path d="M-150 60 L150 60 L130 84 L-130 84 Z" fill={O.inkL} />
          {Array.from({ length: Math.floor(span(f, t.writes71, t.week72) * 5) }, (_, k) => <rect key={k} x={-100 + (k % 2) * 20} y={-70 + k * 24} width={[150, 110, 170, 90, 130][k]} height={12} rx={6} fill={[O.mint, O.sun, O.coralL, O.skyD, O.mint][k]} />)}
        </Case>
      </g>}

      {/* ---------------- B) way 1: subscriptions — about 1 in 18 pays ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} arches={false} />
        <g opacity={1 - on(f, t.nine78 - 6, 8)}>
          <Tag x={960} y={330} text="WAY 1: SUBSCRIPTIONS" size={56} bg={O.mintD} o={on(f, t.subscriptions75 - 2, 8)} />
          <Ticket x={460} y={560} s={1.2} text="FREE" color={O.skyD} o={on(f, t.free76 - 2, 8)} />
          <g opacity={on(f, t.fifty76 - 4, 8)}>{Array.from({ length: 10 }, (_, k) => <g key={k}><Mini look={['zoe', 'max', 'worker', 'owner', 'buyer'][k % 5]} x={760 + (k % 5) * 110} y={720 + Math.floor(k / 5) * 140} scale={0.6} frame={f} seed={k + 800} mood="happy" /><Coin x={790 + (k % 5) * 110} y={640 + Math.floor(k / 5) * 140} r={18} /></g>)}<Tag x={980} y={G + 80} text="50 MILLION PAY" size={46} bg={O.ink} /></g>
          <g transform={`translate(1560 560) scale(${pop(f, t.pro77 - 2, 12)})`} opacity={on(f, t.pro77 - 2, 8)}><rect x={-170} y={-180} width={340} height={360} rx={30} fill="#fff" /><rect x={-170} y={-180} width={340} height={90} rx={30} fill={O.lilac} /><text y={-118} textAnchor="middle" fill="#fff" style={BB(58)}>PRO</text><text y={40} textAnchor="middle" fill={O.ink} style={BB(100)}>{f >= t.hundred77 - 2 ? '$200' : '$'}</text><text y={110} textAnchor="middle" fill={O.ink2} style={BB(40)}>A MONTH</text></g>
        </g>
        {f >= t.nine78 - 8 && <g opacity={on(f, t.nine78 - 6, 8)}>
          <Tag x={960} y={330} text="50 MILLION ÷ 900 MILLION ≈ 1 IN 18" size={52} bg={O.ink} o={on(f, t.divided79 - 2, 8)} />
          {Array.from({ length: Math.max(row18, f < t.every80 ? 18 : 0) }, (_, k) => <g key={k}><Mini look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k % 6]} x={140 + k * 96} y={G + 110} scale={0.85} frame={f} seed={k + 830} mood={k === 8 ? 'happy' : 'neutral'} />{k === 8 && <Coin x={170 + k * 96} y={G - 60} r={30} o={on(f, t.pays80 - 2, 8)} />}</g>)}
          <Tag x={908} y={G - 150} text="ONLY ABOUT 1 PAYS" size={44} bg={O.coral} o={on(f, t.pays80 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) way 2: businesses and tokens ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} />
        <Tag x={960} y={330} text="WAY 2: BUSINESSES" size={56} bg={O.coral} o={on(f, t.businesses81 - 2, 8) * (1 - on(f, t.tokens83 - 4, 8))} />
        <Tower x={300} y={G} w={300} h={460} name="A COMPANY" color="#C6DDE0" o={on(f, t.companies82 - 4, 8)} />
        <ChatBox x={1560} y={500} s={0.75} f={f} o={on(f, t.plug82 - 6, 8)} />
        <path d={`M450 560 L${lerp(450, 1380, on(f, t.plug82 - 2, 16))} 560`} stroke={O.mintD} strokeWidth={14} strokeLinecap="round" opacity={on(f, t.plug82 - 4, 6)} />
        <g opacity={on(f, t.text82 - 4, 8)}><rect x={470} y={700} width={920} height={60} rx={30} fill={O.ink2} />
          {Array.from({ length: 9 }, (_, k) => { const x = 480 + ((k * 100 + belt) % 900); return <g key={k} transform={`translate(${x} 690)`}><rect x={0} y={-40} width={90} height={60} rx={12} fill={[O.sunL, O.mintL, O.coralL][k % 3]} /><text x={45} y={-2} textAnchor="middle" fill={O.ink} style={BB(32)}>{['TO', 'KEN', 'S', 'HEL', 'LO', 'WOR', 'LD', 'PAY', 'ING'][k]}</text></g> })}</g>
        <Tag x={930} y={830} text="TOKENS = PIECES OF WORDS" size={44} bg={O.ink} o={on(f, t.piece83 - 2, 8) * (1 - on(f, t.fifteen84 - 4, 8))} />
        <Tag x={930} y={830} text="15 BILLION TOKENS A MINUTE" size={44} bg={O.mintD} o={on(f, t.fifteen84 - 2, 8) * (1 - on(f, t.march85 - 4, 8))} />
        <g opacity={on(f, t.march85 - 4, 8)}><rect x={0} y={260} width={1920} height={240} fill="#fff" opacity={0.55} />
          <Bar x={400} y={300} w={1120 * lerp(0.3, 0.4, easeInOut(span(f, t.forty85 - 2, t.forty85 + 14)))} h={100} color={O.coral} label={f >= t.forty85 ? 'BUSINESSES: ~40%' : '~30%'} />
          <text x={400} y={460} fill={O.ink2} style={BB(40, 2)} opacity={on(f, t.thirty85 - 2, 8)}>UP FROM ~30% A YEAR EARLIER</text></g>
      </g>}

      {/* ---------------- D) way 3: ads ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Day f={f} />
        <Tag x={960} y={330} text="WAY 3: ADS" size={60} bg={O.lilac} o={on(f, t.ads86 - 2, 8)} />
        <ChatBox x={700} y={520} s={1} f={f} lines={['Best shoes for running?', '']} />
        <g transform={`translate(${lerp(1100, 700, easeInOut(span(f, t.showing87 - 4, t.showing87 + 14)))} 640)`} opacity={on(f, t.showing87 - 4, 8)}><rect x={-190} y={-40} width={380} height={80} rx={14} fill={O.sunL} stroke={O.sunD} strokeWidth={4} /><text x={-150} y={10} fill={O.ink} style={BB(36)}>AD · SPONSORED</text></g>
        <Tag x={700} y={G + 80} text="FREE VERSION" size={42} bg={O.skyD} o={on(f, t.free87 - 2, 8)} />
        <g transform="translate(1460 600)" opacity={on(f, t.six88 - 4, 8)}><circle r={190} fill="#fff" /><path d={`M0 0 L0 -170 A170 170 0 ${adPace > 0.5 ? 1 : 0} 1 ${Math.sin(adPace * Math.PI * 2 * 0.999) * 170} ${-Math.cos(adPace * Math.PI * 2 * 0.999) * 170} Z`} fill={O.lilacL} /><text y={20} textAnchor="middle" fill={O.ink} style={BB(56)}>{'< 6 WEEKS'}</text></g>
        <Tag x={1460} y={G + 80} text="$100M+ A YEAR PACE" size={46} bg={O.lilac} o={on(f, t.hundred88 - 2, 8)} />
      </g>}

      {/* ---------------- E) how fast it grew ---------------- */}
      {Es > 0 && <g opacity={Es}>
        <Day f={f} arches={false} />
        <g opacity={1 - on(f, t.catch94 - 4, 8)}>
          <g opacity={on(f, t.twentyfour90 - 4, 8)}><Cal x={420} y={300} s={0.7} top="END OF" big="2024" /><Sack x={420} y={G} s={0.9} text="$1B" color={O.skyD} /><Tag x={420} y={G + 80} text="EVERY 3 MONTHS" size={42} bg={O.ink} o={on(f, t.three90 - 2, 8)} /></g>
          <g opacity={on(f, t.march91 - 4, 8)}><Cal x={1300} y={300} s={0.7} top="MARCH" big="2026" /><Sack x={1300} y={G} s={1.3} text="$2B" color={O.mintD} /><Tag x={1300} y={G + 80} text="EVERY MONTH" size={42} bg={O.mintD} o={on(f, t.month91 - 2, 8)} /></g>
          <Tag x={860} y={560} text="≈6× THE PACE" size={60} bg={O.coral} o={on(f, t.six92 - 2, 8) * (1 - on(f, t.two93 - 4, 8))} />
          <g opacity={on(f, t.two93 - 4, 8)}><Cal x={860} y={560} s={0.9} top="ONE DAY" big="$66M" color={O.sunD} /></g>
        </g>
        <g opacity={on(f, t.catch94 - 4, 8)}><g transform="translate(960 560)"><rect x={-60} y={-40} width={120} height={160} rx={20} fill={O.ink} /><rect x={-40} y={-100} width={20} height={70} fill={O.ink} /><rect x={20} y={-100} width={20} height={70} fill={O.ink} /><path d="M40 -300 L-40 -160 L20 -160 L-30 -40 L80 -200 L20 -200 Z" fill={O.sun} opacity={on(f, t.started94, 10)} /></g><Tag x={960} y={G + 60} text="THE CATCH" size={56} bg={O.ink} /></g>
      </g>}

      <Headline f={f} lines={[[t.never67, 'MORE THAN A CHAT WINDOW', O.ink, 100], [t.makes74, 'THREE WAYS TO MAKE MONEY', O.ink, 100], [t.together89, 'HOW FAST IT GREW', O.ink, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const OA_MONEY = makePiece('oa-money', 'Beyond the chat window: four glass display cases light up: DALL-E (an easel paints a sunny hill from "a sunny hill", 2021), ON IPHONES (a phone with the chat box, 2024), SORA (a film reel crossed out, SHUT · MARCH 2026), CODEX (a laptop writing code, 2 MILLION A WEEK); WAY 1: SUBSCRIPTIONS: a FREE ticket, ten little people with coins (50 MILLION PAY), a PRO card $200 A MONTH; 50 MILLION ÷ 900 MILLION ≈ 1 IN 18: eighteen people in a row, one holding a coin (ONLY ABOUT 1 PAYS); WAY 2: BUSINESSES: a company tower plugged into the chat box, word pieces ride a belt (TOKENS = PIECES OF WORDS, 15 BILLION TOKENS A MINUTE), a bar grows from ~30% to BUSINESSES: ~40%; WAY 3: ADS: an AD · SPONSORED card slides into a free chat, a dial < 6 WEEKS ($100M+ A YEAR PACE); a $1B sack EVERY 3 MONTHS (end of 2024) vs a $2B sack EVERY MONTH (March 2026), ≈6× THE PACE, ONE DAY $66M; a plug with a lightning bolt (THE CATCH)', {
  mood: 'light', Component: Money, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s70:shut', 'thud', 0.08], ['s80:pays', 'coin', 0.08], ['s92:six', 'ding', 0.08]] })
