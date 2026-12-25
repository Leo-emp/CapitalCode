// ============================================================
// OAX part c — s66–s109.
// oa-products (s66–s73): the lab keeps building — a workshop shelf of products: 2021 a picture-drawing program (a
//   sentence typed → a painting appears); 2024 a phone maker builds the chat into its phones; a video app shut down
//   March 2026 to focus on work tools; CODEX writes code, 2M+ people a week by March 2026; HOW IT TURNS INTO MONEY.
// oa-money (s74–s88): three main ways — 1 SUBSCRIPTIONS: free for all, 50M+ pay monthly, top PRO plan $200/month;
//   50M ÷ 900M ≈ 1 in 18 (a row of 18 people, one holds a coin); 2 BUSINESSES: company apps plug in and pay per token;
//   a token = a short piece of a word (word split into chunks); 15B+ tokens every minute (a spinning meter);
//   business share 30% → 40% of revenue; 3 ADS: early 2026 ads on the free version, $100M+/year pace in < 6 weeks.
// oa-growth (s89–s93): end of 2024 $1B every 3 months → March 2026 $2B every month; ~6× in a little over a year; $2B a
//   month = ~$66M a day (a daily cash truck).
// oa-catch (s94–s109): the catch is computer power; renting huge data centres full of special chips; a data centre =
//   a warehouse of computers running day and night; every question you ask is answered by chips using electricity and
//   computer time; 2025 revenue ~$13B vs research spending ~$19B — $147 out per $100 in; Jan 2025 STARGATE $500B giant
//   data centres; ~$1.4T of computer deals over ~8 years; $13B a year → 100+ years to pay $1.4T; keeps raising money;
//   betting revenue outruns bills; expects losses until 2028.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { Bubble, ChatWin, Rack } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// ------------------------------------------------------------ oa-products (s66–s73)
const KP = {
  s66: 's66', after: 's66:after', kept: 's66:kept', building: 's66:building', looking: 's66:looking', new: 's66:new', ways: 's66:ways', money: 's66:money',
  s67: 's67', never: 's67:never', only: 's67:only', thing: 's67:thing', made: 's67:made',
  s68: 's68', twentyone: 's68:twentyone', showed: 's68:showed', dalle: 's68:dalle', program: 's68:program', draws: 's68:draws', pictures: 's68:pictures', sentence: 's68:sentence', type: 's68:type',
  s69: 's69', twentyfour: 's69:twentyfour', apple: 's69:apple', agreed: 's69:agreed', build: 's69:build', iphones: 's69:iphones', calls: 's69:calls', intelligence: 's69:intelligence',
  s70: 's70', also: 's70:also', video: 's70:video', app: 's70:app', sora: 's70:sora', march: 's70:march', shut: 's70:shut', focus: 's70:focus', tools: 's70:tools', work: 's70:work',
  s71: 's71', biggest: 's71:biggest', codex: 's71:codex', helper: 's71:helper', writes: 's71:writes', code: 's71:code',
  s72: 's72', march72: 's72:march', two: 's72:two', million: 's72:million', using: 's72:using', week: 's72:week',
  s73: 's73', selling: 's73:selling', chat: 's73:chat', window: 's73:window', turns: 's73:turns', money73: 's73:money',
}
const Products: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'shop'], [q.s68 - 4, 'draw'], [q.s69 - 4, 'phone'], [q.s70 - 4, 'video'], [q.s71 - 4, 'codex'], [q.s73 - 4, 'shelf']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'shop' && (() => {
        // # a busy workshop: hammers, a conveyor making new boxed products; the chat bubble box is just one of many
        return <g>
          <rect width={W} height={H} fill="#F4ECDC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <rect x={160} y={760} width={1600} height={30} fill="#5A6A88" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 8 }, (_, k) => { const x = ((f - q.s66) * 4 + k * 220) % 1700 + 120; const col = ['#10A37F', '#F2A23A', '#7A5AC8', '#2A8AC8'][k % 4]; return <g key={k} transform={`translate(${x} 700)`}><rect x={-70} y={-70} width={140} height={130} rx={12} fill={col} stroke={INK} strokeWidth={5} />{k % 4 === 0 && <Bubble x={0} y={-6} s={0.3} f={f} />}</g> })}
          {['coder', 'bbSara', 'ikWorker'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s66, 'type', 'smiling'], [q.kept + k * 6, 'carry', 'smiling']])} at={P(400 + k * 560, FL + 80, 0.66)} f={f} flip={k === 2} seed={k + 2} />)}
          <Tag x={960} y={120} t="KEPT BUILDING · NEW WAYS TO MAKE MONEY" s={0.75} fill={C.paper} o={on(f, q.building, 8) * (1 - on(f, q.s67, 8))} />
          <Tag x={960} y={120} t="CHATGPT WAS NEVER THE ONLY THING" s={0.8} fill="#FFF0D8" o={on(f, q.never, 8)} />
        </g>
      })()}
      {shot === 'draw' && (() => {
        // # 2021 a typed sentence "A FOX IN A SPACE SUIT" and beside it an easel painting itself stroke by stroke
        const p = span(f, q.pictures, q.type + 30)
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <Calendar x={220} y={200} top="YEAR" big="2021" c={C.red} s={0.8} />
          <g transform="translate(520 620)"><rect x={-320} y={-60} width={640} height={120} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text x={-290} y={20} style={BB(46)} fill={INK}>{'A FOX IN A SPACE SUIT'.slice(0, Math.round(span(f, q.s68, q.sentence) * 21))}</text></g>
          <g transform="translate(1340 560)"><path d="M-260 360 L-200 -300 M260 360 L200 -300 M0 -340 V380" stroke={C.wood2} strokeWidth={14} /><rect x={-300} y={-280} width={600} height={460} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
            <rect x={-290} y={-270} width={580} height={440 * clamp01(p * 2)} fill="#1E2A5A" />
            {p > 0.3 && Array.from({ length: 14 }, (_, k) => <circle key={k} cx={-260 + rr(k) * 520} cy={-250 + rr(k + 3) * 200} r={4} fill="#FFFFFF" opacity={clamp01(p * 3 - 0.9)} />)}
            <g opacity={clamp01(p * 2 - 0.8)}><circle cx={0} cy={20} r={110} fill="#E8EEF4" stroke={INK} strokeWidth={6} /><circle cx={0} cy={20} r={80} fill="#BDE6FF" /><path d="M-50 10 L-30 -40 L-10 10 Z M10 10 L30 -40 L50 10 Z" fill="#F28A3A" stroke={INK} strokeWidth={4} /><circle cx={0} cy={40} r={40} fill="#F28A3A" stroke={INK} strokeWidth={4} /></g></g>
          <Tag x={1340} y={120} t="A PROGRAM THAT DRAWS PICTURES" s={0.75} fill={C.paper} o={on(f, q.program, 8)} />
        </g>
      })()}
      {shot === 'phone' && (() => {
        // # 2024: a giant phone; the chat bubble slides inside it and the screen glows — BUILT INTO PHONES
        const inn = on(f, q.build, 24)
        return <g>
          <Grad id="ocp-sky" top="#E8EEF8" bottom="#FFFFFF" />
          <Calendar x={220} y={200} top="YEAR" big="2024" c={C.red} s={0.8} />
          <g transform="translate(960 560)"><Phone x={0} y={0} s={3.4}><circle r={20} fill="#BDE6FF" opacity={0.3 + inn * 0.5} /></Phone></g>
          <Bubble x={lerp(1600, 960, inn)} y={lerp(300, 560, inn)} s={lerp(1, 0.5, inn)} f={f} />
          <Tag x={960} y={980} t="A PHONE MAKER BUILDS CHATGPT INTO ITS PHONES" s={0.7} fill={C.paper} o={on(f, q.agreed, 8)} />
        </g>
      })()}
      {shot === 'video' && (() => {
        // # a video app as a little cinema booth; March 2026 its shutter rolls down CLOSED; arrows point to a toolbox WORK TOOLS
        const shut = on(f, q.shut, 20)
        return <g>
          <rect width={W} height={H} fill="#F0ECF4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A0B8" />
          <g transform="translate(640 960)"><rect x={-300} y={-560} width={600} height={560} fill="#7A5AC8" stroke={INK} strokeWidth={8} /><text y={-490} textAnchor="middle" style={BB(50)} fill="#FFFFFF">VIDEO APP</text><rect x={-240} y={-430} width={480} height={300} fill="#1E1A2E" stroke={INK} strokeWidth={5} /><path d="M-40 -340 L60 -280 L-40 -220 Z" fill="#FFFFFF" /><g><rect x={-300} y={-560} width={600} height={560 * shut} fill="#9AA4B0" stroke={INK} strokeWidth={6} />{Array.from({ length: Math.floor(shut * 12) }, (_, k) => <path key={k} d={`M-300 ${-520 + k * 46} H300`} stroke={INK} strokeWidth={3} />)}</g>{shut > 0.8 && <text y={-260} textAnchor="middle" style={BB(80)} fill={C.red}>SHUT</text>}</g>
          <Calendar x={1080} y={220} top="MARCH" big="2026" c={C.red} s={0.8} />
          <g transform="translate(1460 760)" opacity={on(f, q.focus, 10)}><rect x={-200} y={-120} width={400} height={200} rx={20} fill="#C8443A" stroke={INK} strokeWidth={6} /><path d="M-80 -120 V-170 H80 V-120" stroke={INK} strokeWidth={10} fill="none" /><text y={10} textAnchor="middle" style={BB(46)} fill="#FFFFFF">WORK TOOLS</text></g>
          <path d="M960 600 Q1200 520 1320 620" stroke={INK} strokeWidth={8} fill="none" opacity={on(f, q.focus, 10)} />
        </g>
      })()}
      {shot === 'codex' && (() => {
        // # a programmer's screen where a little helper bot types code lines; a weekly-users board counts to 2M+
        const n = Math.round(lerp(0, 2, span(f, q.two, q.week)) * 10) / 10
        return <g>
          <rect width={W} height={H} fill="#141A26" />
          <g transform="translate(760 520)"><rect x={-520} y={-320} width={1040} height={640} rx={20} fill="#1E2636" stroke="#3A4A62" strokeWidth={6} />{Array.from({ length: 11 }, (_, k) => <rect key={k} x={-470 + (k % 3) * 40} y={-270 + k * 50} width={(300 + rr(k) * 400) * clamp01(span(f, q.writes, q.s72 + 40) * 11 - k)} height={22} rx={6} fill={['#7AC0F0', '#F2A23A', '#9AF0A0', '#C89AF0'][k % 4]} />)}</g>
          <g transform={`translate(${1100 + Math.sin(f / 8) * 20} 340)`}><rect x={-60} y={-60} width={120} height={100} rx={24} fill="#E8FFF6" stroke={INK} strokeWidth={5} /><circle cx={-22} cy={-16} r={10} fill="#10A37F" /><circle cx={22} cy={-16} r={10} fill="#10A37F" /></g>
          <Board x={760} y={110} w={560} h={110} c={C.navy} o={on(f, q.codex, 8)}><text x={0} y={36} textAnchor="middle" style={BB(56)} fill={C.gold}>CODEX · WRITES CODE</text></Board>
          {f >= q.s72 && <Board x={1580} y={600} w={520} h={240} c="#0A1E2A"><text x={0} y={-60} textAnchor="middle" style={BB(32)} fill="#9AF0E0">USERS EVERY WEEK · MAR 2026</text><text x={0} y={60} textAnchor="middle" style={BB(110)} fill={C.gold}>{n.toFixed(1)}M+</text></Board>}
          <Cast who="coder" pose={act(f, [[q.s71, 'typeSit', 'smiling'], [q.code, 'thumbsUp', 'smiling']])} at={P(220, 1060, 0.6)} f={f} seed={3} />
        </g>
      })()}
      {shot === 'shelf' && (() => {
        // # a shop shelf now full: CHAT, PICTURES, CODE, WORK TOOLS; a till arrow → "HOW IT TURNS INTO MONEY"
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          {[420, 700].map((y) => <rect key={y} x={200} y={y} width={1100} height={24} fill={C.wood} stroke={INK} strokeWidth={4} />)}
          {['CHAT', 'PICTURES', 'CODE', 'WORK', 'PHONES', 'API'].map((t, k) => <g key={t} transform={`translate(${320 + (k % 3) * 360} ${k < 3 ? 410 : 690}) scale(${pop(f, q.s73 + k * 6)})`}><rect x={-130} y={-180} width={260} height={180} rx={14} fill={['#10A37F', '#F28A3A', '#3A4A62', '#C8443A', '#7A5AC8', '#2A8AC8'][k]} stroke={INK} strokeWidth={5} /><text y={-80} textAnchor="middle" style={BB(40)} fill="#FFFFFF">{t}</text></g>)}
          <g transform="translate(1600 760)"><rect x={-180} y={-220} width={360} height={220} rx={16} fill="#5A6070" stroke={INK} strokeWidth={6} /><rect x={-140} y={-190} width={280} height={80} fill="#0A1408" /><text y={-130} textAnchor="middle" style={BB(50)} fill="#5AE08A" opacity={on(f, q.money73, 8)}>$$$</text></g>
          <Tag x={960} y={140} t="MUCH MORE THAN A CHAT WINDOW" s={0.8} fill={C.paper} o={on(f, q.selling, 8)} />
          <Tag x={1600} y={360} t="HOW IT TURNS INTO MONEY →" s={0.6} fill="#B8F0A0" o={on(f, q.turns, 8)} />
        </g>
      })()}
      <WGrade id="ocp" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s68 - 4} /><Flash f={f} at={q.s69 - 4} /><Flash f={f} at={q.s70 - 4} /><Flash f={f} at={q.s71 - 4} /><Flash f={f} at={q.s73 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ oa-money (s74–s88)
const KM = {
  s74: 's74', today: 's74:today', makes: 's74:makes', three: 's74:three', main: 's74:main', ways: 's74:ways',
  s75: 's75', first: 's75:first', subscriptions: 's75:subscriptions',
  s76: 's76', anyone: 's76:anyone', free: 's76:free', fifty: 's76:fifty', million: 's76:million', pay: 's76:pay', monthly: 's76:monthly', fee: 's76:fee',
  s77: 's77', top: 's77:top', plan: 's77:plan', pro: 's77:pro', launched: 's77:launched', hundred: 's77:hundred', month: 's77:month',
  s78: 's78', compare: 's78:compare', nine: 's78:nine', weekly: 's78:weekly', users: 's78:users',
  s79: 's79', fifty79: 's79:fifty', divided: 's79:divided', nine79: 's79:nine', about: 's79:about', eighteen: 's79:eighteen',
  s80: 's80', every: 's80:every', eighteen80: 's80:eighteen', people: 's80:people', only: 's80:only', pays: 's80:pays',
  s81: 's81', second: 's81:second', businesses: 's81:businesses',
  s82: 's82', companies: 's82:companies', work: 's82:work', plug: 's82:plug', models: 's82:models', apps: 's82:apps', bit: 's82:bit', text: 's82:text',
  s83: 's83', bits: 's83:bits', called: 's83:called', tokens: 's83:tokens', token: 's83:token', short: 's83:short', piece: 's83:piece', word: 's83:word',
  s84: 's84', says: 's84:says', handle: 's84:handle', fifteen: 's84:fifteen', billion: 's84:billion', minute: 's84:minute',
  s85: 's85', money85: "s85:openai's", up85: 's85:up', march: 's85:march', businesses85: 's85:businesses', forty: 's85:forty', percent: 's85:percent', thirty: 's85:thirty', earlier: 's85:earlier',
  s86: 's86', third: 's86:third', newer: 's86:newer', ads: 's86:ads',
  s87: 's87', early: 's87:early', started: 's87:started', showing: 's87:showing', version: 's87:version',
  s88: 's88', less: 's88:less', six: 's88:six', weeks: 's88:weeks', bringing: 's88:bringing', pace: 's88:pace', hundred88: 's88:hundred', year: 's88:year',
}
const Money: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KM)
  const shot = cut(f, [[0, 'three'], [q.s75 - 4, 'subs'], [q.s78 - 4, 'eighteen'], [q.s81 - 4, 'biz'], [q.s83 - 4, 'token'], [q.s85 - 4, 'share'], [q.s86 - 4, 'ads']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'three' && (() => {
        // # three taps on a wall pouring coins into one bucket — numbered 1 · 2 · 3
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C0" />
          {[0, 1, 2].map((k) => <g key={k} transform={`translate(${520 + k * 440} 300)`} opacity={on(f, q.three + k * 6, 8)}><rect x={-80} y={-60} width={160} height={80} rx={12} fill="#9AA4B0" stroke={INK} strokeWidth={5} /><path d="M40 20 V80" stroke={INK} strokeWidth={30} /><text y={0} textAnchor="middle" style={BB(56)} fill={INK}>{k + 1}</text>{Array.from({ length: 4 }, (_, j) => { const t = ((f - q.three) / 20 + j / 4) % 1; return f > q.three && <Coin key={j} x={40} y={100 + t * 400} s={0.4} /> })}</g>)}
          <g transform="translate(960 900)"><path d="M-460 -220 L-400 0 H400 L460 -220 Z" fill="#E8C84A" stroke={INK} strokeWidth={8} /><text y={-90} textAnchor="middle" style={BB(56)} fill={INK}>OPENAI'S MONEY</text></g>
          <Tag x={960} y={110} t="THREE MAIN WAYS" s={1} fill={C.paper} o={on(f, q.main, 8)} />
        </g>
      })()}
      {shot === 'subs' && (() => {
        // # 1 SUBSCRIPTIONS: a FREE door everyone walks through; a smaller PLUS door with a monthly coin slot (50M+); a velvet
        //   PRO door $200/MONTH
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <Board x={960} y={100} w={620} h={100} c={C.navy}><text x={0} y={34} textAnchor="middle" style={BB(50)} fill={C.gold}>1 · SUBSCRIPTIONS</text></Board>
          {[['FREE', '#B8F0A0', 'ANYONE', q.free], ['MONTHLY FEE', '#BDE6FF', '50M+ PAY', q.fifty], ['PRO', '#C8443A', '$200 / MONTH', q.pro]].map(([t, col, sub, at], k) => <g key={t as string} transform={`translate(${420 + k * 540} ${FL}) scale(${0.85 + 0.15 * pop(f, at as number)})`} opacity={on(f, (at as number) - 6, 8)}><rect x={-170} y={-520} width={340} height={520} rx={20} fill={col as string} stroke={INK} strokeWidth={8} /><rect x={-110} y={-420} width={220} height={420} fill="#FFFFFF" stroke={INK} strokeWidth={5} opacity={0.6} /><text y={-450} textAnchor="middle" style={BB(46)} fill={k === 2 ? '#FFFFFF' : INK}>{t as string}</text><g transform="translate(0 -560)"><rect x={-150} y={-36} width={300} height={72} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={16} textAnchor="middle" style={BB(40)} fill={INK}>{sub as string}</text></g></g>)}
          {Array.from({ length: 10 }, (_, k) => { const t = ((f - q.s76) / 80 + k / 10) % 1; return <Mini key={k} x={lerp(0, 420, t)} y={FL + 40} s={2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 6} /> })}
        </g>
      })()}
      {shot === 'eighteen' && (() => {
        // # a giant division: 50M ÷ 900M ≈ 1 IN 18; then a row of 18 people where only one holds up a coin
        const row = f >= q.s80
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          {!row && <g><g transform="translate(960 480)"><text x={-460} y={40} textAnchor="middle" style={BB(140)} fill={INK} opacity={on(f, q.fifty79, 8)}>50M</text><text x={-180} y={40} textAnchor="middle" style={BB(140)} fill={C.red} opacity={on(f, q.divided, 8)}>÷</text><text x={160} y={40} textAnchor="middle" style={BB(140)} fill={INK} opacity={on(f, q.nine79, 8)}>900M</text><text x={500} y={40} textAnchor="middle" style={BB(140)} fill={C.green2} opacity={on(f, q.eighteen, 8)}>≈ 1/18</text></g><Tag x={960} y={150} t="PAYING VS. WEEKLY USERS" s={0.8} fill={C.paper} o={on(f, q.compare, 8)} /></g>}
          {row && <g>{Array.from({ length: 18 }, (_, k) => { const payer = k === 11; return <g key={k}><Mini x={130 + k * 92} y={FL + 30} s={3} c={payer ? C.gold : MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={on(f, q.s80 + k * 2, 4)} bob={payer ? -Math.abs(Math.sin(f / 4)) * 12 : 0} />{payer && <Coin x={130 + k * 92} y={720} s={0.8} o={on(f, q.pays, 8)} />}</g> })}<Tag x={960} y={300} t="FOR EVERY 18 USERS, ONLY ABOUT 1 PAYS" s={0.85} fill="#FFF0D8" o={on(f, q.only, 8)} /></g>}
        </g>
      })()}
      {shot === 'biz' && (() => {
        // # 2 BUSINESSES: office buildings with sockets; cables from each plug into a central OpenAI socket; a meter on each
        //   cable ticks per bit of text
        return <g>
          <Grad id="ocb-sky" top="#9AC8F0" bottom="#EEF6FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C0" />
          <Board x={960} y={100} w={560} h={100} c={C.navy}><text x={0} y={34} textAnchor="middle" style={BB(50)} fill={C.gold}>2 · BUSINESSES</text></Board>
          <g transform="translate(960 560)"><circle r={120} fill="#10A37F" stroke={INK} strokeWidth={8} /><Bubble x={0} y={0} s={0.5} f={f} col="#FFFFFF" /></g>
          {Array.from({ length: 5 }, (_, k) => { const x = [240, 520, 1400, 1680, 960][k]; const y = [800, 900, 900, 800, 960][k]; const plug = on(f, q.plug + k * 5, 12); return <g key={k}><g transform={`translate(${x} ${y})`}><rect x={-100} y={-260} width={200} height={260} fill={['#C8D4E4', '#E8D8C8', '#D8E8C8', '#E8C8D8', '#D8D8E8'][k]} stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={-80 + (j % 3) * 56} y={-230 + Math.floor(j / 3) * 70} width={40} height={50} fill="#FFF4C8" stroke={INK} strokeWidth={2} />)}</g><path d={`M${x} ${y - 260} Q${(x + 960) / 2} ${y - 500} ${lerp(x, 960, plug)} ${lerp(y - 260, 680, plug)}`} stroke="#2A8AC8" strokeWidth={8} fill="none" strokeDasharray="24 12" strokeDashoffset={-f * 3} opacity={plug} /></g> })}
          <Tag x={960} y={260} t="PAY FOR EVERY BIT OF TEXT THEY USE" s={0.7} fill="#B8F0A0" o={on(f, q.bit, 8)} />
        </g>
      })()}
      {shot === 'token' && (() => {
        // # TOKENS: a word "UNBELIEVABLE" gets chopped by a cleaver into UN · BELIEV · ABLE pieces; then a huge odometer
        //   15,000,000,000+ EVERY MINUTE
        const odo = f >= q.s84
        return <g>
          <rect width={W} height={H} fill="#F4F0FA" />
          {!odo && <g><g transform="translate(960 520)">{['UN', 'BELIEV', 'ABLE'].map((p, k) => { const sp = on(f, q.short, 16) * (k - 1) * 70; return <g key={p} transform={`translate(${[-330, -30, 330][k] + sp} 0)`}><rect x={[-110, -170, -120][k]} y={-90} width={[220, 340, 240][k]} height={180} rx={16} fill={['#FFE8A0', '#C8E8FF', '#E8FFE0'][k]} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(90)} fill={INK}>{p}</text></g> })}</g><Tag x={960} y={200} t="TOKENS = SHORT PIECES OF A WORD" s={0.9} fill={C.paper} o={on(f, q.tokens, 8)} /></g>}
          {odo && <g><Board x={960} y={460} w={1100} h={300} c="#0A1E2A"><text x={0} y={-80} textAnchor="middle" style={BB(44)} fill="#9AF0E0">TOKENS HANDLED · EVERY MINUTE</text><text x={0} y={70} textAnchor="middle" style={BB(130)} fill={C.gold}>{Math.round(lerp(0, 15, span(f, q.handle, q.minute)) * 1e9).toLocaleString('en-US')}+</text></Board>{Array.from({ length: 20 }, (_, k) => { const t = ((f - q.s84) / 24 + k / 20) % 1; return <rect key={k} x={lerp(-100, 2000, t)} y={820 + (k % 4) * 50} width={90} height={36} rx={8} fill={['#FFE8A0', '#C8E8FF', '#E8FFE0'][k % 3]} stroke={INK} strokeWidth={3} /> })}</g>}
        </g>
      })()}
      {shot === 'share' && (() => {
        // # a revenue pie: business slice grows from 30% (a year earlier) to 40% (March 2026)
        const p = lerp(0.3, 0.4, on(f, q.forty, 24))
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(760 540)"><circle r={300} fill="#9AC8E8" stroke={INK} strokeWidth={8} /><path d={`M0 0 L0 -300 A300 300 0 0 1 ${300 * Math.sin(p * 2 * Math.PI)} ${-300 * Math.cos(p * 2 * Math.PI)} Z`} fill={C.gold} stroke={INK} strokeWidth={8} /><text x={140} y={-80} textAnchor="middle" style={BB(80)} fill={INK}>{Math.round(p * 100)}%</text></g>
          <Board x={1460} y={420} w={620} h={240} c="#0A1E2A"><text x={0} y={-60} textAnchor="middle" style={BB(36)} fill="#9AF0E0">BUSINESSES' SHARE OF REVENUE</text><text x={0} y={60} textAnchor="middle" style={BB(90)} fill={C.gold}>30% → 40%</text></Board>
          <Calendar x={1460} y={760} top="BY MARCH" big="2026" c={C.red} s={0.7} />
        </g>
      })()}
      {shot === 'ads' && (() => {
        // # 3 ADS: the free chat window gets a little ad banner under the answer; a pace meter $100M+ A YEAR within 6 weeks
        const pace = f >= q.s88
        return <g>
          <rect width={W} height={H} fill="#EEF6F2" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8C0B4" />
          <Board x={960} y={100} w={480} h={100} c={C.navy}><text x={0} y={34} textAnchor="middle" style={BB(50)} fill={C.gold}>3 · ADS</text></Board>
          <ChatWin x={700} y={520} s={1} q="BEST RUNNING SHOES?" a={1} title="CHATGPT · FREE" />
          <g transform={`translate(700 ${lerp(900, 680, on(f, q.showing, 16))})`}><rect x={-300} y={-40} width={600} height={80} rx={12} fill="#FFE08A" stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(40)} fill={INK}>SPONSORED · SHOES 20% OFF</text></g>
          <Calendar x={1500} y={260} top="EARLY" big="2026" c={C.red} s={0.7} />
          {pace && <Board x={1440} y={640} w={620} h={240} c="#0A1E2A"><text x={0} y={-60} textAnchor="middle" style={BB(36)} fill="#9AF0E0">AD PACE · UNDER 6 WEEKS IN</text><text x={0} y={60} textAnchor="middle" style={BB(90)} fill={C.gold}>${Math.round(lerp(0, 100, span(f, q.bringing, q.year)))}M+/YR</text></Board>}
        </g>
      })()}
      <WGrade id="ocm" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s75 - 4} /><Flash f={f} at={q.s78 - 4} /><Flash f={f} at={q.s80} /><Flash f={f} at={q.s81 - 4} /><Flash f={f} at={q.s83 - 4} /><Flash f={f} at={q.s84} /><Flash f={f} at={q.s85 - 4} /><Flash f={f} at={q.s86 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ oa-growth (s89–s93)
const KG = {
  s89: 's89', put: 's89:put', together: 's89:together', fast: 's89:fast', grew: 's89:grew',
  s90: 's90', end: 's90:end', twentyfour: 's90:twentyfour', earning: 's90:earning', billion: 's90:billion', three: 's90:three', months: 's90:months',
  s91: 's91', march: 's91:march', twentysix: 's91:twentysix', earning91: 's91:earning', two: 's91:two', billion91: 's91:billion', month: 's91:month',
  s92: 's92', six: 's92:six', times: 's92:times', pace: 's92:pace', year: 's92:year',
  s93: 's93', works: 's93:works', sixtysix: 's93:sixtysix', million: 's93:million', day: 's93:day',
}
const Growth: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KG)
  const shot = cut(f, [[0, 'taps'], [q.s93 - 4, 'truck']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'taps' && (() => {
        // # two money taps side by side over buckets: END 2024 a slow drip $1B per 3 months; MARCH 2026 a gushing tap $2B every
        //   month; a 6× badge pops
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C0" />
          {[[q.s90, 'END OF 2024', '$1B / 3 MONTHS', 0.35, 1], [q.s91, 'MARCH 2026', '$2B / MONTH', 1, 6]].map(([at, t, sub, rate, n], k) => <g key={k} transform={`translate(${560 + k * 800} 0)`} opacity={on(f, at as number, 8)}><rect x={-60} y={180} width={180} height={80} rx={12} fill="#9AA4B0" stroke={INK} strokeWidth={5} /><path d="M80 260 V320" stroke={INK} strokeWidth={36} />{Array.from({ length: n as number }, (_, j) => { const tt = ((f - (at as number)) / (40 / (rate as number)) + j / (n as number)) % 1; return <Coin key={j} x={80} y={340 + tt * 380} s={0.5} /> })}<g transform="translate(80 900)"><path d="M-200 -200 L-160 0 H160 L200 -200 Z" fill="#E8C84A" stroke={INK} strokeWidth={6} /></g><text x={80} y={130} textAnchor="middle" style={BB(46)} fill={INK}>{t as string}</text><g transform="translate(80 1020)"><text textAnchor="middle" style={BB(46)} fill="#FFFFFF">{sub as string}</text></g></g>)}
          <g transform={`translate(960 520) scale(${pop(f, q.six)})`}><circle r={120} fill={C.red} stroke={INK} strokeWidth={8} /><text y={36} textAnchor="middle" style={BB(110)} fill="#FFFFFF">6×</text></g>
          <Tag x={960} y={720} t="IN JUST OVER A YEAR" s={0.7} fill={C.paper} o={on(f, q.year, 8)} />
          <Tag x={960} y={60} t="HOW FAST IT GREW" s={0.8} fill={C.paper} o={on(f, q.fast, 8) * (1 - on(f, q.s90, 8))} />
        </g>
      })()}
      {shot === 'truck' && (() => {
        // # a cash truck pulls up each morning: a sunrise clock + ~$66M A DAY
        return <g>
          <Grad id="ocg-sky" top="#FFB88A" bottom="#FFF0D8" />
          <circle cx={1560} cy={360} r={120} fill="#FFE08A" />
          <rect x={0} y={FL - 60} width={W} height={H - FL + 60} fill="#8A8A90" />
          <g transform={`translate(${lerp(-400, 760, on(f, q.s93, 30))} ${FL - 60})`}><rect x={-300} y={-300} width={440} height={260} rx={16} fill="#2A6A3A" stroke={INK} strokeWidth={6} /><text x={-80} y={-150} textAnchor="middle" style={BB(70)} fill={C.gold}>$</text><rect x={140} y={-220} width={180} height={180} rx={16} fill="#3A8A4A" stroke={INK} strokeWidth={6} /><rect x={180} y={-200} width={110} height={70} fill="#BDE6FF" stroke={INK} strokeWidth={4} /><circle cx={-200} cy={-30} r={44} fill={INK} /><circle cx={220} cy={-30} r={44} fill={INK} /></g>
          <Board x={1300} y={700} w={600} h={220} c="#0A1E2A" o={on(f, q.works, 8)}><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#9AF0E0">$2B A MONTH WORKS OUT TO</text><text x={0} y={60} textAnchor="middle" style={BB(100)} fill={C.gold}>~$66M A DAY</text></Board>
        </g>
      })()}
      <WGrade id="ocg" tint="#FFB86A" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s91} /><Flash f={f} at={q.s93 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ oa-catch (s94–s109)
const KX = {
  s94: 's94', catch: 's94:catch', same: 's94:same', thing: 's94:thing', started: 's94:started', story: 's94:story',
  s95: 's95', catch95: 's95:catch', computer: 's95:computer', power: 's95:power',
  s96: 's96', train: 's96:train', run: 's96:run', models: 's96:models', rents: 's96:rents', enormous: 's96:enormous', data: 's96:data', centers: 's96:centers', special: 's96:special', chips: 's96:chips',
  s97: 's97', building: 's97:building', size: 's97:size', warehouse: 's97:warehouse', packed: 's97:packed', day: 's97:day', night: 's97:night',
  s98: 's98', question: 's98:question', ask: 's98:ask', answered: 's98:answered', chips98: 's98:chips', buildings: 's98:buildings', answer: 's98:answer', electricity: 's98:electricity', time: 's98:time',
  s99: 's99', twentyfive: 's99:twentyfive', brought: 's99:brought', thirteen: 's99:thirteen', billion: 's99:billion',
  s100: 's100', reports: 's100:reports', spent: 's100:spent', nineteen: 's100:nineteen', research: 's100:research', alone: 's100:alone',
  s101: 's101', every: 's101:every', hundred: 's101:hundred', came: 's101:came', fortyseven: 's101:fortyseven', went: 's101:went', out: 's101:out',
  s102: 's102', plans: 's102:plans', spend: 's102:spend', more: 's102:more',
  s103: 's103', january: 's103:january', openai103: 's103:openai', partners: 's103:partners', announced: 's103:announced', project: 's103:project', stargate: 's103:stargate', giant: 's103:giant', america: 's103:america', estimated: 's103:estimated', five: 's103:five', billion103: 's103:billion',
  s104: 's104', computer104: 's104:computer', reports104: 's104:reports', signed: 's104:signed', deals: 's104:deals', point: 's104:point', trillion: 's104:trillion', eight: 's104:eight', years: 's104:years',
  s105: 's105', picture: 's105:picture', thirteen105: 's105:thirteen', revenue: 's105:revenue', ask105: 's105:ask', long: 's105:long', pay: 's105:pay', trillion105: 's105:trillion',
  s106: 's106', pace: 's106:pace', hundred106: 's106:hundred', years106: 's106:years',
  s107: 's107', keeps: 's107:keeps', raising: 's107:raising', money: 's107:money', deals107: 's107:deals', growing: 's107:growing',
  s108: 's108', plain: 's108:plain', betting: 's108:betting', revenue108: 's108:revenue', grow: 's108:grow', faster: 's108:faster', bills: 's108:bills',
  s109: 's109', fortune: 's109:fortune', expects: 's109:expects', losing: 's109:losing', until: 's109:until', twentyeight: 's109:twentyeight',
}
const Catch: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KX)
  const shot = cut(f, [[0, 'catch'], [q.s96 - 4, 'dc'], [q.s98 - 4, 'question'], [q.s99 - 4, 'scale'], [q.s102 - 4, 'stargate'], [q.s105 - 4, 'calendar'], [q.s107 - 4, 'race']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'catch' && (() => {
        // # a fishing line: the big money fish on the hook — but the hook is tied to a heavy anchor COMPUTER POWER
        return <g>
          <Grad id="oxc-sky" top="#2A4A7A" bottom="#5A8AC0" />
          <rect x={0} y={420} width={W} height={H - 420} fill="#1E3A5A" />
          <path d="M400 0 V420" stroke={INK} strokeWidth={4} /><path d={`M400 420 Q${420 + Math.sin(f / 10) * 20} 600 400 700`} stroke={INK} strokeWidth={4} fill="none" />
          <g transform={`translate(${400 + Math.sin(f / 12) * 20} 700)`}><path d="M-160 0 Q-60 -90 80 0 Q-60 90 -160 0 Z M80 0 L160 -60 V60 Z" fill={C.gold} stroke={INK} strokeWidth={6} /><text x={-50} y={14} textAnchor="middle" style={BB(40)} fill={INK}>$</text></g>
          <path d="M400 760 Q800 900 1200 900" stroke={INK} strokeWidth={4} fill="none" opacity={on(f, q.s95, 8)} />
          <g transform={`translate(1300 ${lerp(1200, 860, on(f, q.computer, 20))})`}><path d="M0 -160 V60 M-120 0 Q0 140 120 0" stroke="#3A3A44" strokeWidth={36} fill="none" strokeLinecap="round" /><circle cx={0} cy={-180} r={36} fill="none" stroke="#3A3A44" strokeWidth={20} /><Tag x={0} y={-280} t="COMPUTER POWER" s={0.8} fill={C.red} ink="#FFFFFF" o={on(f, q.power, 6)} /></g>
          <Tag x={960} y={110} t="BUT THERE'S A CATCH" s={1} fill={C.paper} o={on(f, q.catch, 8)} />
          <Tag x={960} y={220} t="THE SAME THING THAT STARTED THIS STORY" s={0.6} fill="#FFF0D8" o={on(f, q.same, 8) * (1 - on(f, q.s95, 8))} />
        </g>
      })()}
      {shot === 'dc' && (() => {
        // # a warehouse-sized hall; sun and moon arc over it in a loop while it keeps humming; inside rows of chip racks
        const t = ((f - q.s96) / 120) % 1
        return <g>
          <Grad id="oxd-sky" top={t > 0.5 ? '#141A3A' : '#8AC0F0'} bottom={t > 0.5 ? '#3A3A6A' : '#E8F4FF'} />
          <circle cx={lerp(200, 1720, (t * 2) % 1)} cy={260 - Math.sin(((t * 2) % 1) * Math.PI) * 160} r={60} fill={t > 0.5 ? '#F4F4E8' : '#FFE08A'} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#6A7A6A" />
          <g transform="translate(960 960)"><rect x={-820} y={-460} width={1640} height={460} fill="#C8D0DC" stroke={INK} strokeWidth={8} />{Array.from({ length: 10 }, (_, k) => <Rack key={k} x={-720 + k * 160} y={-20} n={6} f={f + k} s={0.62} />)}<rect x={-840} y={-500} width={1680} height={50} fill="#8A9AB0" stroke={INK} strokeWidth={6} /></g>
          <Tag x={960} y={120} t="ENORMOUS RENTED DATA CENTERS · SPECIAL CHIPS" s={0.7} fill={C.paper} o={on(f, q.rents, 8) * (1 - on(f, q.s97, 8))} />
          <Tag x={960} y={120} t="A WAREHOUSE OF COMPUTERS, DAY AND NIGHT" s={0.75} fill="#FFF0D8" o={on(f, q.warehouse, 8)} />
        </g>
      })()}
      {shot === 'question' && (() => {
        // # your question travels as a glowing dot from your phone along a wire into a rack; a power plug sparks; a little
        //   ELECTRICITY + COMPUTER TIME meter clicks per answer
        const t = span(f, q.ask, q.answered)
        return <g>
          <rect width={W} height={H} fill="#141A26" />
          <g transform="translate(300 600)"><Phone x={0} y={0} s={2}><Bubble x={0} y={0} s={0.3} f={f} /></Phone></g>
          <path d="M380 600 Q960 300 1460 560" stroke="#3A4A62" strokeWidth={12} fill="none" />
          <circle cx={lerp(380, 1460, t)} cy={600 - Math.sin(t * Math.PI) * 220} r={22} fill="#9AF0E0" />
          <Rack x={1560} y={960} n={9} f={f} s={1.2} />
          <g transform="translate(1100 860)" opacity={on(f, q.electricity, 8)}><path d="M-30 -60 L10 -10 L-10 -10 L30 50" stroke={C.sun} strokeWidth={14} fill="none" /><text x={60} y={0} style={BB(40)} fill={C.sun}>ELECTRICITY</text><text x={60} y={50} style={BB(40)} fill="#9AF0E0" opacity={on(f, q.time, 8)}>+ COMPUTER TIME</text></g>
          <Tag x={960} y={120} t="EVERY QUESTION YOU ASK" s={0.9} fill={C.paper} o={on(f, q.question, 8)} />
        </g>
      })()}
      {shot === 'scale' && (() => {
        // # 2025: a balance scale — $13B IN on one pan, $19B ON RESEARCH ALONE on the other, tipping hard; then per $100:
        //   $100 in, $147 out
        const per = f >= q.s101
        const tilt = on(f, q.nineteen, 20) * 14
        return <g>
          <rect width={W} height={H} fill="#F4F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <Calendar x={220} y={200} top="YEAR" big="2025" c={C.red} s={0.8} />
          {!per && <g transform="translate(960 300)"><path d="M0 0 V600" stroke={INK} strokeWidth={14} /><path d="M-120 620 H120" stroke={INK} strokeWidth={20} /><g transform={`rotate(${tilt})`}><path d="M-520 0 H520" stroke={INK} strokeWidth={14} />{[[-520, '$13B IN', '#B8F0A0', q.thirteen], [520, '$19B RESEARCH', '#FFD0C8', q.nineteen]].map(([x, t, col, at], k) => <g key={k} transform={`translate(${x} 0) rotate(${-tilt})`} opacity={on(f, at as number, 8)}><path d="M-120 0 L0 -0 M0 0 L-160 200 M0 0 L160 200" stroke={INK} strokeWidth={5} /><path d="M-200 200 H200 Q160 280 0 280 Q-160 280 -200 200 Z" fill={col as string} stroke={INK} strokeWidth={6} /><text y={250} textAnchor="middle" style={BB(46)} fill={INK}>{t as string}</text></g>)}</g></g>}
          {per && <g><g transform="translate(560 520)"><rect x={-280} y={-150} width={560} height={300} rx={20} fill="#9ACF8A" stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(130)} fill="#2A5A2A">$100</text><text y={-170} textAnchor="middle" style={BB(46)} fill={INK}>CAME IN</text></g><path d="M880 520 H1040" stroke={INK} strokeWidth={14} /><path d="M1040 490 L1090 520 L1040 550 Z" fill={INK} /><g transform={`translate(1420 520) scale(${pop(f, q.fortyseven)})`}><rect x={-320} y={-160} width={640} height={320} rx={20} fill="#FF9A8A" stroke={INK} strokeWidth={8} /><text y={46} textAnchor="middle" style={BB(140)} fill="#8A1A1A">$147</text><text y={-180} textAnchor="middle" style={BB(46)} fill={INK}>WENT OUT ON RESEARCH</text></g></g>}
        </g>
      })()}
      {shot === 'stargate' && (() => {
        // # plans to spend much more: Jan 2025 a giant arched gate rises over a map of America labelled STARGATE, a $500B price
        //   tag; then a long contract scroll unrolls ~$1.4T OF COMPUTER POWER over ~8 YEARS
        const deals = f >= q.s104
        return <g>
          <Grad id="oxs-sky" top="#2A2050" bottom="#FF9A6A" />
          <rect x={0} y={FL - 80} width={W} height={H - FL + 80} fill="#3A3048" />
          {/* # a dusk city skyline with blinking lights so the shot is never empty before the gate rises */}
          {Array.from({ length: 16 }, (_, k) => <rect key={k} x={k * 124 - 10} y={FL - 80 - 120 - rr(k + 9) * 220} width={110} height={400} fill="#2A2440" stroke={INK} strokeWidth={3} />)}
          {Array.from({ length: 60 }, (_, k) => <rect key={`l${k}`} x={(k * 61) % 1900 + 10} y={FL - 100 - ((k * 37) % 260)} width={12} height={14} fill="#FFE08A" opacity={0.4 + 0.4 * Math.sin(f / 7 + k)} />)}
          {!deals && <g>
            <g transform="translate(960 880)"><path d={`M-500 0 V-300 A500 500 0 0 1 500 -300 V0`} stroke="#9AF0E0" strokeWidth={50} fill="none" opacity={0.35 + 0.65 * on(f, q.stargate, 20)} strokeDasharray="2400" strokeDashoffset={2400 - (0.35 + 0.65 * on(f, q.stargate, 30)) * 2400} />{Array.from({ length: 5 }, (_, k) => <g key={k} opacity={on(f, q.giant + k * 4, 8)}><Rack x={-360 + k * 180} y={0} n={7} f={f + k} s={0.7} /></g>)}</g>
            <Calendar x={220} y={200} top="JANUARY" big="2025" c={C.red} s={0.8} />
            <Tag x={960} y={120} t="PROJECT STARGATE · GIANT AI DATA CENTERS IN AMERICA" s={0.6} fill={C.paper} o={on(f, q.project, 8)} />
            <g transform={`translate(1560 300) rotate(6) scale(${pop(f, q.five)})`}><rect x={-180} y={-80} width={360} height={160} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><circle cx={-140} cy={0} r={12} fill={INK} /><text y={-10} textAnchor="middle" style={BB(30)} fill={INK}>EST. COST</text><text y={56} textAnchor="middle" style={BB(70)} fill={C.red}>$500B</text></g>
          </g>}
          {deals && <g>
            <g transform="translate(960 560)"><rect x={-700} y={-200} width={1400 * on(f, q.signed, 30)} height={400} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><circle cx={-700} cy={0} r={200} fill="#E8DCC0" stroke={INK} strokeWidth={6} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-460 + k * 150} y={-140} width={100} height={260} rx={6} fill="#E8EEF4" stroke={INK} strokeWidth={3} opacity={on(f, q.signed + k * 4, 6)} />)}</g>
            <Board x={960} y={160} w={760} h={200} c="#0A1E2A"><text x={0} y={-40} textAnchor="middle" style={BB(40)} fill="#9AF0E0">COMPUTER DEALS · ~8 YEARS</text><text x={0} y={66} textAnchor="middle" style={BB(100)} fill={C.gold}>~$1.4 TRILLION</text></Board>
          </g>}
        </g>
      })()}
      {shot === 'calendar' && (() => {
        // # $13B a year coins drop into a $1.4T bucket that barely fills; a calendar flips years 1, 2, 3 … 100+
        const yrs = Math.round(lerp(1, 107, span(f, q.long, q.years106)))
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C0" />
          <g transform="translate(700 960)"><rect x={-300} y={-760} width={600} height={760} rx={20} fill="#FFFFFF" opacity={0.4} stroke={INK} strokeWidth={8} /><rect x={-294} y={-740 * (yrs / 107)} width={588} height={740 * (yrs / 107)} fill="#5AAF6A" /><text y={-680} textAnchor="middle" style={BB(56)} fill={INK}>$1.4T BILL</text></g>
          {Array.from({ length: 3 }, (_, k) => { const t = ((f - q.s105) / 20 + k / 3) % 1; return <Coin key={k} x={700} y={lerp(40, 260, t)} s={0.6} /> })}
          <Tag x={700} y={70} t="$13B OF REVENUE A YEAR" s={0.6} fill="#B8F0A0" o={on(f, q.thirteen105, 8)} />
          <g transform="translate(1440 520)"><Calendar x={0} y={0} top="YEARS TO PAY" big={yrs >= 100 ? '100+' : String(yrs)} c={C.red} s={1.4} /></g>
        </g>
      })()}
      {shot === 'race' && (() => {
        // # a race: a REVENUE runner vs a BILLS runner; revenue must sprint faster; a FORTUNE magazine forecast: LOSSES UNTIL
        //   2028; investors keep throwing money bags to the runner
        const b = f >= q.s108
        return <g>
          <Grad id="oxr-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={700} width={W} height={H - 700} fill="#C8643A" />
          {[0, 1].map((k) => <path key={k} d={`M0 ${800 + k * 140} H${W}`} stroke="#FFFFFF" strokeWidth={6} />)}
          <Cast who="hero" pose={act(f, [[q.s107, 'runA', 'smiling', 'runB', 8]])} at={P(lerp(200, b ? 1200 : 700, span(f, q.s107, q.s109)), 860, 0.6)} f={f} />
          <Cast who="lawyer" pose={act(f, [[q.s107, 'runA', 'worried', 'runB', 8]])} at={P(lerp(320, b ? 1100 : 820, span(f, q.s107, q.s109)), 1000, 0.6)} f={f} seed={4} />
          <Tag x={lerp(200, b ? 1200 : 700, span(f, q.s107, q.s109))} y={560} t="REVENUE" s={0.55} fill="#B8F0A0" o={on(f, q.s107, 8)} />
          <Tag x={lerp(320, b ? 1100 : 820, span(f, q.s107, q.s109)) + 160} y={1010} t="BILLS" s={0.55} fill="#FFD0C8" o={on(f, q.s107, 8)} />
          {f < q.s108 && Array.from({ length: 3 }, (_, k) => { const t = span(f, q.raising + k * 14, q.raising + k * 14 + 20); return <g key={k} transform={`translate(${lerp(1800, 760, t)} ${560 - Math.sin(t * Math.PI) * 200})`} opacity={t > 0 && t < 1 ? 1 : 0}><path d="M-40 0 Q-50 -60 -14 -70 H14 Q50 -60 40 0 Z" fill="#C8A86A" stroke={INK} strokeWidth={4} /><text y={-20} textAnchor="middle" style={BB(30)} fill={INK}>$</text></g> })}
          <Tag x={960} y={110} t={b ? 'BETTING REVENUE GROWS FASTER THAN BILLS' : 'KEEPS RAISING MONEY · DEALS KEEP GROWING'} s={0.7} fill={C.paper} o={on(f, q.s107, 8)} />
          {f >= q.s109 && <g transform={`translate(1600 340) rotate(4) scale(${pop(f, q.expects)})`}><rect x={-200} y={-130} width={400} height={260} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-200} y={-130} width={400} height={60} fill={C.red} /><text y={-86} textAnchor="middle" style={BB(36)} fill="#FFFFFF">FORTUNE REPORTS</text><text y={0} textAnchor="middle" style={BB(36)} fill={INK}>EXPECTS LOSSES</text><text y={70} textAnchor="middle" style={BB(60)} fill={C.red} opacity={on(f, q.twentyeight, 6)}>UNTIL 2028</text></g>}
        </g>
      })()}
      <WGrade id="ocx" tint="#FFB86A" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s96 - 4} /><Flash f={f} at={q.s98 - 4} /><Flash f={f} at={q.s99 - 4} /><Flash f={f} at={q.s101} /><Flash f={f} at={q.s102 - 4} /><Flash f={f} at={q.s104} /><Flash f={f} at={q.s105 - 4} /><Flash f={f} at={q.s107 - 4} /><Flash f={f} at={q.s109} />
    </g>
  )
}

export const OAX_C = [
  makePiece('oa-products', 'Alive redraw, s66–s73: a busy workshop conveyor of coloured product boxes with three workers, CHATGPT WAS NEVER THE ONLY THING; 2021 A FOX IN A SPACE SUIT typed while an easel paints a starry night and a fox in a helmet, A PROGRAM THAT DRAWS PICTURES; 2024 a chat bubble slides into a giant phone, A PHONE MAKER BUILDS CHATGPT INTO ITS PHONES; a purple VIDEO APP booth whose shutter rolls down SHUT in MARCH 2026, an arrow to a red WORK TOOLS toolbox; a dark code screen filling with coloured lines from a little helper bot, CODEX · WRITES CODE, USERS EVERY WEEK 2.0M+; a full shelf CHAT / PICTURES / CODE / WORK / PHONES / API beside a till, HOW IT TURNS INTO MONEY →', {
    mood: 'light', Component: Products, beats: Object.values(KP), sfx: [['s70:shut', 'tick', 0.05], ['s72:million', 'pop', 0.05]] }),
  makePiece('oa-money', 'Alive redraw, s74–s88: three numbered taps pour coins into one OPENAI\'S MONEY bucket, THREE MAIN WAYS; 1 · SUBSCRIPTIONS doors FREE (ANYONE), MONTHLY FEE (50M+ PAY), PRO ($200 / MONTH) as a line streams in; 50M ÷ 900M ≈ 1/18, then a row of 18 people where one gold figure lifts a coin, FOR EVERY 18 USERS, ONLY ABOUT 1 PAYS; 2 · BUSINESSES — office buildings run dashed cables into a central chat socket, PAY FOR EVERY BIT OF TEXT; UN · BELIEV · ABLE chopped apart, TOKENS = SHORT PIECES OF A WORD, then TOKENS HANDLED · EVERY MINUTE 15,000,000,000+ with token chips streaming; a pie slice growing 30% → 40% BUSINESSES\' SHARE; 3 · ADS — a SPONSORED · SHOES 20% OFF banner slides under a free answer, AD PACE $100M+/YR', {
    mood: 'light', Component: Money, beats: Object.values(KM), sfx: [['s80:pays', 'pop', 0.05], ['s88:hundred', 'pop', 0.05]] }),
  makePiece('oa-growth', 'Alive redraw, s89–s93: two money taps — END OF 2024 a slow drip $1B / 3 MONTHS, MARCH 2026 a gushing $2B / MONTH — and a red 6× badge, IN JUST OVER A YEAR; a green cash truck rolls in at sunrise, $2B A MONTH WORKS OUT TO ~$66M A DAY', {
    mood: 'light', Component: Growth, beats: Object.values(KG), sfx: [['s92:six', 'pop', 0.05]] }),
  makePiece('oa-catch', 'Alive redraw, s94–s109: a gold money fish on a line whose hook is tied to a heavy anchor, BUT THERE\'S A CATCH — COMPUTER POWER; a warehouse hall of blinking racks as sun and moon loop overhead, A WAREHOUSE OF COMPUTERS, DAY AND NIGHT; your question flies as a glowing dot from your phone into a rack, sparking ELECTRICITY + COMPUTER TIME; 2025 a scale tipping under $19B RESEARCH vs $13B IN, then $100 CAME IN → $147 WENT OUT ON RESEARCH; JANUARY 2025 a glowing arch over rack rows, PROJECT STARGATE, EST. COST $500B; an unrolling contract scroll, COMPUTER DEALS · ~8 YEARS ~$1.4 TRILLION; a tall $1.4T BILL tube barely filling with $13B a year while a calendar spins to 100+ YEARS TO PAY; a running race REVENUE vs BILLS with investors tossing money bags, a FORTUNE REPORTS card EXPECTS LOSSES UNTIL 2028', {
    mood: 'light', Component: Catch, beats: Object.values(KX), sfx: [['s101:fortyseven', 'tick', 0.05], ['s104:trillion', 'pop', 0.05], ['s106:years', 'tick', 0.05]] }),
]
