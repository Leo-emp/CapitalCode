// ============================================================
// OAX part d — s110–s164.
// oa-shape (s110–s122): the old capped jar can't hold that much money; Oct 2025 the building is rebuilt: the company
//   underneath becomes a normal company with shares — a PUBLIC BENEFIT CORPORATION (a scale weighing MISSION + PROFITS);
//   the charity renamed OPENAI FOUNDATION stays on top; who owns what — a 100-slice pizza: foundation 26, Microsoft 27,
//   staff + other investors 47; the foundation still picks the board; Microsoft's key until 2032; the charity that once
//   had no shares now holds a stake worth ~$130B.
// oa-value (s123–s134): money pours in; a price elevator climbs: Oct 2024 $157B → Apr 2025 $300B → Oct 2025 $500B (staff
//   share sale) → Mar 2026 raised $122B at $852B; Amazon, Nvidia, SoftBank, Microsoft drop in bags; SoftBank $30B ≈ 3.5%
//   (3.5¢ of every dollar); $852B ÷ 900M weekly users ≈ $947 per user.
// oa-critics (s135–s148): critics gather; a founder (Musk) sues in 2024 — BROKEN PROMISE; Feb 2025 a $97.4B offer to buy
//   control, the board turns it down; May 2026 a jury rules against him — not on who was right but too late (an
//   hourglass past a 3-year line); he plans to appeal; every big model raises IS IT SAFE?; Sept 2026 GPT-6 "Astra", the
//   first rated CRITICAL for cyber-security risk by its own rules; two races — build bigger vs keep it safe — a tug-of-war.
// oa-today (s149–s156): June 2026 quiet IPO papers (selling shares on the stock market lets anyone buy a piece); Sept
//   2026 no IPO this year, pointing to 2027; rival lab Anthropic set to list first, trading reported Nov 19 2026; for now
//   privately owned — foundation, Microsoft, staff, investors; why it matters: public companies must publish full
//   accounts — until then many numbers come from reports.
// oa-end (s157–s164): the whole story as a quick replay: charity, 13¢ per dollar; capped company → Microsoft → full
//   company with shares; ChatGPT → ~$2B a month; fired and rehired its boss, won a court fight; promised to spend far more
//   than it earns on computer power; charity still on top owning ~a quarter; the open question: can one company build
//   the most powerful AI, pay for it, and keep it working for everyone.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag, Tiles } from '../msx/a'
import { Bubble, ChatWin, Rack } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>
// # a pizza of 100 slices split into owner wedges (fractions, colours, labels)
const Pizza: React.FC<{ x: number; y: number; r: number; parts: [number, string, string, number][] }> = ({ x, y, r, parts }) => {
  let a0 = 0
  return <g transform={`translate(${x} ${y})`}>
    <circle r={r + 18} fill="#D89A4A" stroke={INK} strokeWidth={8} />
    {parts.map(([v, col, label, o], k) => { const a1 = a0 + v * 2 * Math.PI; const mid = (a0 + a1) / 2; const d = `M0 0 L${r * Math.sin(a0)} ${-r * Math.cos(a0)} A${r} ${r} 0 ${v > 0.5 ? 1 : 0} 1 ${r * Math.sin(a1)} ${-r * Math.cos(a1)} Z`; a0 = a1; return <g key={k} opacity={0.25 + 0.75 * o} transform={`translate(${Math.sin(mid) * 20 * o} ${-Math.cos(mid) * 20 * o})`}><path d={d} fill={col} stroke={INK} strokeWidth={6} />{Array.from({ length: 4 }, (_, j) => <circle key={j} cx={Math.sin(mid + (j - 1.5) * 0.18) * r * (0.45 + (j % 2) * 0.25)} cy={-Math.cos(mid + (j - 1.5) * 0.18) * r * (0.45 + (j % 2) * 0.25)} r={14} fill="#C8443A" opacity={0.7} />)}<text x={Math.sin(mid) * r * 0.62} y={-Math.cos(mid) * r * 0.62 + 16} textAnchor="middle" style={BB(44)} fill={INK}>{label}</text></g> })}
  </g>
}

// ------------------------------------------------------------ oa-shape (s110–s122)
const KS = {
  s110: 's110', raise: 's110:raise', much: 's110:much', old: 's110:old', capped: 's110:capped', structure: 's110:structure', way: 's110:way',
  s111: 's111', october: 's111:october', twentyfive: 's111:twentyfive', changed: 's111:changed', shape: 's111:shape', again: 's111:again',
  s112: 's112', underneath: 's112:underneath', became: 's112:became', normal: 's112:normal', shares: 's112:shares', public: 's112:public', benefit: 's112:benefit', corporation: 's112:corporation',
  s113: 's113', must: 's113:must', weigh: 's113:weigh', mission: 's113:mission', profits: 's113:profits',
  s114: 's114', charity: 's114:charity', renamed: 's114:renamed', foundation: 's114:foundation', stayed: 's114:stayed', top: 's114:top',
  s115: 's115', owns: 's115:owns', what: 's115:what',
  s116: 's116', foundation116: 's116:foundation', twentysix: 's116:twentysix', percent: 's116:percent',
  s117: 's117', microsoft: 's117:microsoft', twentyseven: 's117:twentyseven',
  s118: 's118', employees: 's118:employees', investors: 's118:investors', rest: 's118:rest', fortyseven: 's118:fortyseven',
  s119: 's119', picture: 's119:picture', pizza: 's119:pizza', slices: 's119:slices', has: 's119:has', microsoft119: 's119:microsoft', everyone: 's119:everyone', else: 's119:else',
  s120: 's120', still: 's120:still', chooses: 's120:chooses', board: 's120:board',
  s121: 's121', keeps: 's121:keeps', right: 's121:right', technology: 's121:technology', thirtytwo: 's121:thirtytwo',
  s122: 's122', once: 's122:once', holds: 's122:holds', stake: 's122:stake', worth: 's122:worth', billion: 's122:billion',
}
const Shape: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'jar'], [q.s111 - 4, 'rebuild'], [q.s113 - 4, 'scale'], [q.s114 - 4, 'sign'], [q.s115 - 4, 'pizza'], [q.s120 - 4, 'board'], [q.s122 - 4, 'stake']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'jar' && (() => {
        // # investors queue with huge money bags but the CAPPED jar's narrow neck jams — bags pile up outside
        return <g>
          <rect width={W} height={H} fill="#F4F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <g transform="translate(760 960)"><path d="M-260 0 V-420 Q-260 -480 -120 -500 V-600 H120 V-500 Q260 -480 260 -420 V0 Z" fill="#FFFFFF" opacity={0.4} stroke={INK} strokeWidth={8} /><rect x={-150} y={-640} width={300} height={60} rx={10} fill={C.red} stroke={INK} strokeWidth={6} /><text y={-596} textAnchor="middle" style={BB(40)} fill="#FFFFFF">CAPPED</text></g>
          {Array.from({ length: 6 }, (_, k) => { const x = lerp(1800, 960 + k * 120, on(f, q.raise + k * 6, 20)); return <g key={k} transform={`translate(${x} ${FL - 20 - (k % 2) * 140})`}><path d="M-90 0 Q-110 -170 -40 -200 H40 Q110 -170 90 0 Z" fill="#C8A86A" stroke={INK} strokeWidth={5} /><text y={-70} textAnchor="middle" style={BB(70)} fill={INK}>$</text></g> })}
          <Tag x={960} y={120} t="THE OLD CAPPED STRUCTURE GOT IN THE WAY" s={0.8} fill={C.paper} o={on(f, q.capped, 8)} />
        </g>
      })()}
      {shot === 'rebuild' && (() => {
        // # Oct 2025: the cutaway building again — cranes swap the ground floor for a bigger floor stamped SHARES and a plaque
        //   PUBLIC BENEFIT CORPORATION
        const sw = on(f, q.became, 30)
        return <g>
          <Grad id="ods-sky" top="#9AC8F0" bottom="#F0F6FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B898" />
          <Calendar x={220} y={200} top="OCTOBER" big="2025" c={C.red} s={0.8} />
          <path d="M1680 960 V200 H1100 M1180 200 V300" stroke={C.sun} strokeWidth={14} fill="none" />
          <g transform="translate(860 960)"><rect x={-420} y={-760} width={840} height={360} fill="#FFE8EE" stroke={INK} strokeWidth={8} /><text y={-560} textAnchor="middle" style={BB(50)} fill={INK}>CHARITY</text>
            <g opacity={1 - sw}><rect x={-420} y={-400} width={840} height={400} fill="#DDE8F4" stroke={INK} strokeWidth={8} /><text y={-200} textAnchor="middle" style={BB(46)} fill={INK}>CAPPED COMPANY</text></g>
            <g opacity={sw}><rect x={-480} y={-400} width={960} height={400} fill="#C8E8D8" stroke={INK} strokeWidth={8} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-440 + k * 112} y={-360} width={90} height={60} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}<text y={-200} textAnchor="middle" style={BB(50)} fill={INK}>NORMAL COMPANY · SHARES</text><g transform={`translate(0 -80) scale(${pop(f, q.public)})`}><rect x={-340} y={-40} width={680} height={80} rx={12} fill={C.gold} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(40)} fill={INK}>PUBLIC BENEFIT CORPORATION</text></g></g></g>
          <Tag x={960} y={110} t="IT CHANGED SHAPE AGAIN" s={0.8} fill={C.paper} o={on(f, q.shape, 8)} />
        </g>
      })()}
      {shot === 'scale' && (() => {
        // # a balance with two pans that must both be weighed: PUBLIC MISSION (globe) and PROFITS (coins)
        const t = Math.sin(f / 14) * 6
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C0" />
          <g transform="translate(960 300)"><path d="M0 0 V620" stroke={INK} strokeWidth={14} /><path d="M-160 640 H160" stroke={INK} strokeWidth={24} /><g transform={`rotate(${t})`}><path d="M-480 0 H480" stroke={INK} strokeWidth={14} />
            <g transform={`translate(-480 0) rotate(${-t})`} opacity={on(f, q.mission, 8)}><path d="M0 0 L-160 200 M0 0 L160 200" stroke={INK} strokeWidth={5} /><path d="M-200 200 H200 Q160 280 0 280 Q-160 280 -200 200 Z" fill="#BDE6FF" stroke={INK} strokeWidth={6} /><circle cx={0} cy={130} r={70} fill="#5AA8E8" stroke={INK} strokeWidth={5} /><text y={340} textAnchor="middle" style={BB(46)} fill={INK}>PUBLIC MISSION</text></g>
            <g transform={`translate(480 0) rotate(${-t})`} opacity={on(f, q.profits, 8)}><path d="M0 0 L-160 200 M0 0 L160 200" stroke={INK} strokeWidth={5} /><path d="M-200 200 H200 Q160 280 0 280 Q-160 280 -200 200 Z" fill="#FFE8A0" stroke={INK} strokeWidth={6} />{[-60, 0, 60].map((x) => <Coin key={x} x={x} y={170} s={0.5} />)}<text y={340} textAnchor="middle" style={BB(46)} fill={INK}>PROFITS</text></g></g></g>
          <Tag x={960} y={110} t="MUST WEIGH A PUBLIC MISSION, NOT ONLY PROFITS" s={0.7} fill={C.paper} o={on(f, q.weigh, 8)} />
        </g>
      })()}
      {shot === 'sign' && (() => {
        // # the top-floor sign is repainted: CHARITY → OPENAI FOUNDATION, still on top
        const p = on(f, q.renamed, 24)
        return <g>
          <Grad id="odn-sky" top="#FFC89A" bottom="#FFF4E0" />
          <g transform="translate(960 520)"><rect x={-560} y={-160} width={1120} height={320} rx={24} fill="#FFE8EE" stroke={INK} strokeWidth={10} /><text y={40} textAnchor="middle" style={BB(110)} fill={INK} opacity={1 - p}>CHARITY</text><g opacity={p}><text y={-10} textAnchor="middle" style={BB(100)} fill={INK}>OPENAI</text><text y={100} textAnchor="middle" style={BB(80)} fill="#C8443A">FOUNDATION</text></g><rect x={-560 + p * 1120} y={-160} width={40} height={320} fill="#FFFFFF" opacity={p < 1 ? 0.9 : 0} /></g>
          <Cast who="ikWorker" pose={act(f, [[q.s114, 'reachUp', 'smiling'], [q.stayed, 'thumbsUp', 'smiling']])} at={P(lerp(400, 1520, p), 1060, 0.6)} f={f} seed={5} />
          <Tag x={960} y={880} t="STILL ON TOP" s={0.9} fill="#B8F0A0" o={on(f, q.top, 8)} />
        </g>
      })()}
      {shot === 'pizza' && (() => {
        // # WHO OWNS WHAT: a pizza cut into 100 slices; wedges slide out in turn — FOUNDATION 26, MICROSOFT 27, STAFF +
        //   INVESTORS 47
        return <g>
          <rect width={W} height={H} fill="#FFF4E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8A87A" />
          <Pizza x={760} y={540} r={360} parts={[[0.26, '#FFE8EE', '26', on(f, q.s116, 10)], [0.27, '#BDE6FF', '27', on(f, q.s117, 10)], [0.47, '#E8F0C8', '47', on(f, q.s118, 10)]]} />
          {[['OPENAI FOUNDATION', '#FFE8EE', q.s116], ['MICROSOFT', '#BDE6FF', q.s117], ['STAFF + OTHER INVESTORS', '#E8F0C8', q.s118]].map(([t, col, at], k) => <g key={t as string} transform={`translate(1500 ${320 + k * 170})`} opacity={on(f, at as number, 8)}><rect x={-280} y={-60} width={560} height={120} rx={16} fill={col as string} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(38)} fill={INK}>{t as string}</text></g>)}
          <Tag x={960} y={100} t="WHO OWNS WHAT · 100 SLICES" s={0.8} fill={C.paper} o={on(f, q.owns, 8)} />
        </g>
      })()}
      {shot === 'board' && (() => {
        // # the foundation's hand places name cards on board chairs; then Microsoft's golden key tagged UNTIL 2032
        const key = f >= q.s121
        return <g>
          <rect width={W} height={H} fill="#F0ECE4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A090" />
          {!key && <g><rect x={300} y={700} width={1320} height={36} fill={C.wood} stroke={INK} strokeWidth={6} />{Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${420 + k * 216} 700)`}><rect x={-60} y={-200} width={120} height={200} rx={20} fill="#5A6A88" stroke={INK} strokeWidth={5} /><rect x={-50} y={-250} width={100} height={40} rx={6} fill="#FFFDF0" stroke={INK} strokeWidth={3} opacity={on(f, q.chooses + k * 4, 6)} /></g>)}<g transform="translate(960 260)"><rect x={-300} y={-60} width={600} height={120} rx={16} fill="#FFE8EE" stroke={INK} strokeWidth={6} /><text y={18} textAnchor="middle" style={BB(44)} fill={INK}>FOUNDATION CHOOSES THE BOARD</text></g></g>}
          {key && <g><g transform={`translate(960 480) rotate(${Math.sin(f / 18) * 6}) scale(${pop(f, q.s121)})`}><path d="M0 -300 V-180" stroke="#9AA4B0" strokeWidth={10} /><circle cx={0} cy={-120} r={80} fill="none" stroke={C.gold} strokeWidth={36} /><rect x={-20} y={-40} width={40} height={360} fill={C.gold} stroke={INK} strokeWidth={4} /><rect x={20} y={220} width={80} height={36} fill={C.gold} /><Tiles x={0} y={-120} s={0.35} /><g transform="translate(-220 120) rotate(-10)"><rect x={-110} y={-56} width={220} height={112} rx={12} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-10} textAnchor="middle" style={BB(30)} fill={INK}>UNTIL</text><text y={38} textAnchor="middle" style={BB(56)} fill={C.red} opacity={on(f, q.thirtytwo, 6)}>2032</text></g></g><Tag x={960} y={950} t="MICROSOFT KEEPS THE RIGHT TO USE THE TECH" s={0.7} fill={C.paper} o={on(f, q.right, 8)} /></g>}
        </g>
      })()}
      {shot === 'stake' && (() => {
        // # the little charity tin from the start transforms into a vault door with $130B on it
        const t = on(f, q.holds, 30)
        return <g>
          <rect width={W} height={H} fill="#1E2A3A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A3448" />
          <g transform="translate(960 560)"><g opacity={1 - t} transform={`scale(${1 - t * 0.5})`}><rect x={-140} y={-200} width={280} height={300} rx={30} fill="#E8C84A" stroke={INK} strokeWidth={8} /><text y={-40} textAnchor="middle" style={BB(40)} fill={INK}>NO SHARES</text></g><g opacity={t} transform={`scale(${0.5 + t * 0.5})`}><circle r={300} fill="#8A9AB0" stroke={INK} strokeWidth={12} /><circle r={240} fill="#6A7A90" stroke={INK} strokeWidth={6} />{[0, 60, 120].map((a) => <path key={a} d="M-180 0 H180" stroke={INK} strokeWidth={16} transform={`rotate(${a + f})`} />)}<circle r={60} fill={C.gold} stroke={INK} strokeWidth={6} /></g></g>
          <Board x={960} y={950} w={720} h={160} c="#0A1E2A" o={on(f, q.worth, 8)}><text x={0} y={-24} textAnchor="middle" style={BB(36)} fill="#9AF0E0">THE CHARITY'S STAKE · WORTH ABOUT</text><text x={0} y={52} textAnchor="middle" style={BB(70)} fill={C.gold}>$130B</text></Board>
        </g>
      })()}
      <WGrade id="ods" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s111 - 4} /><Flash f={f} at={q.s113 - 4} /><Flash f={f} at={q.s114 - 4} /><Flash f={f} at={q.s115 - 4} /><Flash f={f} at={q.s120 - 4} /><Flash f={f} at={q.s121} /><Flash f={f} at={q.s122 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ oa-value (s123–s134)
const KV = {
  s123: 's123', new: 's123:new', shape: 's123:shape', money: 's123:money', poured: 's123:poured',
  s124: 's124', look: 's124:look', price: 's124:price', whole: 's124:whole', climbed: 's124:climbed',
  s125: 's125', october: 's125:october', twentyfour: 's125:twentyfour', valued: 's125:valued', fiftyseven: 's125:fiftyseven', billion: 's125:billion',
  s126: 's126', april: 's126:april', twentyfive: 's126:twentyfive', three: 's126:three', billion126: 's126:billion',
  s127: 's127', october127: 's127:october', staff: 's127:staff', five: 's127:five', billion127: 's127:billion',
  s128: 's128', march: 's128:march', raised: 's128:raised', twentytwo: 's128:twentytwo', value: 's128:value', eight: 's128:eight', fiftytwo: 's128:fiftytwo',
  s129: 's129', amazon: 's129:amazon', nvidia: 's129:nvidia', softbank: 's129:softbank', biggest: 's129:biggest', pieces: 's129:pieces', microsoft: 's129:microsoft', joined: 's129:joined',
  s130: 's130', thirty: 's130:thirty', came: 's130:came', softbank130: 's130:softbank', alone: 's130:alone',
  s131: 's131', divided: 's131:divided', eight131: 's131:eight', about: 's131:about', half: 's131:half', percent: 's131:percent',
  s132: 's132', bought: 's132:bought', cents: 's132:cents', every: 's132:every', dollar: 's132:dollar', worth: 's132:worth',
  s133: 's133', perspective: 's133:perspective', divide: 's133:divide', nine: 's133:nine', weekly: 's133:weekly', users: 's133:users',
  s134: 's134', fortyseven: 's134:fortyseven', dollars: 's134:dollars', company: 's134:company', user: 's134:user',
}
const Value: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KV)
  const shot = cut(f, [[0, 'lift'], [q.s129 - 4, 'bags'], [q.s131 - 4, 'slice'], [q.s133 - 4, 'per']] as [number, string][])
  const FL = 960
  const stops = [['OCT 2024', 157, q.s125], ['APR 2025', 300, q.s126], ['OCT 2025', 500, q.s127], ['MAR 2026', 852, q.s128]] as [string, number, number][]
  return (
    <g>
      {shot === 'lift' && (() => {
        // # a glass elevator climbing a skyscraper's floors labelled by value; each stop pings with the date + value
        const idx = stops.filter(([, , at]) => f >= at).length - 1
        const v = idx < 0 ? 0 : stops[idx][1]
        const y = lerp(900, 160, v / 900)
        return <g>
          <Grad id="odv-sky" top="#5A8AD0" bottom="#E8F0FA" />
          <g transform="translate(860 0)"><rect x={-260} y={100} width={520} height={880} fill="#C8D4E4" stroke={INK} strokeWidth={8} />{Array.from({ length: 10 }, (_, k) => <path key={k} d={`M-260 ${180 + k * 80} H260`} stroke="#8A9AB0" strokeWidth={3} />)}
            {stops.map(([d, val], k) => <g key={d} opacity={idx >= k ? 1 : 0.3}><path d={`M260 ${lerp(900, 160, val / 900)} H340`} stroke={INK} strokeWidth={5} /><text x={360} y={lerp(900, 160, val / 900) + 16} style={BB(46)} fill={INK}>{d} · ${val}B</text></g>)}
            <g transform={`translate(0 ${y})`}><rect x={-120} y={-70} width={240} height={140} rx={12} fill="#BDE6FF" opacity={0.8} stroke={INK} strokeWidth={6} /><Bubble x={0} y={0} s={0.35} f={f} /></g></g>
          <rect x={0} y={FL + 20} width={W} height={H - FL} fill="#8A8A90" />
          <Tag x={960} y={60} t="THE PRICE OF THE WHOLE COMPANY CLIMBED" s={0.7} fill={C.paper} o={on(f, q.price, 8)} />
          {f >= q.s127 && f < q.s128 && <Tag x={320} y={600} t="STAFF SOLD SOME SHARES" s={0.6} fill="#FFF0D8" o={on(f, q.staff, 8)} />}
          {f >= q.s128 && <Tag x={320} y={600} t="RAISED $122B" s={0.8} fill="#B8F0A0" o={on(f, q.raised, 8)} />}
        </g>
      })()}
      {shot === 'bags' && (() => {
        // # four big investors toss money bags into a funnel: AMAZON, NVIDIA, SOFTBANK (biggest), MICROSOFT; SoftBank's bag
        //   is the giant one — $30B
        const who = [['AMAZON', q.amazon], ['NVIDIA', q.nvidia], ['SOFTBANK', q.softbank], ['MICROSOFT', q.microsoft]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#F4F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <g transform="translate(960 900)"><path d="M-300 -300 L-80 0 H80 L300 -300 Z" fill="#9AA4B0" stroke={INK} strokeWidth={8} /><Bubble x={0} y={-160} s={0.5} f={f} /></g>
          {who.map(([n, at], k) => { const big = k === 2; const t = span(f, at, at + 24); return <g key={n}><g transform={`translate(${lerp([260, 600, 1320, 1660][k], 960, t)} ${lerp(500, 640, t) - Math.sin(t * Math.PI) * 200}) scale(${big ? 1.7 : 1})`} opacity={1 - clamp01(t * 2 - 1.6)}><path d="M-60 0 Q-70 -110 -24 -130 H24 Q70 -110 60 0 Z" fill="#C8A86A" stroke={INK} strokeWidth={4} /><text y={-44} textAnchor="middle" style={BB(40)} fill={INK}>$</text></g><Tag x={[260, 600, 1320, 1660][k]} y={340} t={n} s={0.6} fill={big ? C.gold : C.paper} o={on(f, at, 6)} /></g> })}
          {f >= q.s130 && <Board x={960} y={150} w={620} h={160} c="#0A1E2A"><text x={0} y={-24} textAnchor="middle" style={BB(36)} fill="#9AF0E0">FROM SOFTBANK ALONE</text><text x={0} y={52} textAnchor="middle" style={BB(70)} fill={C.gold}>$30B</text></Board>}
        </g>
      })()}
      {shot === 'slice' && (() => {
        // # $30B ÷ $852B ≈ 3.5% → a dollar coin with a 3.5¢ sliver
        const coin = f >= q.s132
        return <g>
          <rect width={W} height={H} fill="#FFF6EC" />
          {!coin && <g transform="translate(960 480)"><text x={-440} y={40} textAnchor="middle" style={BB(130)} fill={INK}>$30B</text><text x={-180} y={40} textAnchor="middle" style={BB(130)} fill={C.red} opacity={on(f, q.divided, 8)}>÷</text><text x={120} y={40} textAnchor="middle" style={BB(130)} fill={INK} opacity={on(f, q.eight131, 8)}>$852B</text><text x={500} y={40} textAnchor="middle" style={BB(130)} fill={C.green2} opacity={on(f, q.half, 8)}>≈ 3.5%</text></g>}
          {coin && <g><g transform="translate(760 540)"><circle r={300} fill="#E8E8E8" stroke={INK} strokeWidth={10} /><path d={`M0 0 L0 -300 A300 300 0 0 1 ${300 * Math.sin(0.035 * 2 * Math.PI)} ${-300 * Math.cos(0.035 * 2 * Math.PI)} Z`} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(110)} fill={C.grey}>$1</text></g><g transform={`translate(1460 420) scale(${pop(f, q.cents)})`}><circle r={150} fill={C.gold} stroke={INK} strokeWidth={8} /><text y={36} textAnchor="middle" style={BB(100)} fill={INK}>3.5¢</text></g><Tag x={1460} y={700} t="SOFTBANK'S PART OF EVERY OPENAI DOLLAR" s={0.6} fill={C.paper} o={on(f, q.every, 8)} /></g>}
        </g>
      })()}
      {shot === 'per' && (() => {
        // # $852B split across a crowd of 900M weekly users → each little figure carries a ~$947 tag
        const per = f >= q.s134
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          {Array.from({ length: 30 }, (_, k) => <Mini key={k} x={120 + (k % 15) * 120} y={720 + Math.floor(k / 15) * 180} s={2.4} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={on(f, q.nine + k, 4)} bob={-Math.abs(Math.sin(f / 6 + k)) * 6} />)}
          {per && Array.from({ length: 30 }, (_, k) => <g key={k} transform={`translate(${120 + (k % 15) * 120} ${600 + Math.floor(k / 15) * 180}) scale(${pop(f, q.fortyseven + k)})`}><rect x={-50} y={-22} width={100} height={44} rx={8} fill={C.gold} stroke={INK} strokeWidth={3} /><text y={12} textAnchor="middle" style={BB(28)} fill={INK}>$947</text></g>)}
          <Board x={960} y={220} w={860} h={220} c="#0A1E2A"><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#9AF0E0">$852B ÷ 900M WEEKLY USERS</text><text x={0} y={66} textAnchor="middle" style={BB(100)} fill={C.gold} opacity={on(f, q.s134, 8)}>≈ $947 PER USER</text></Board>
        </g>
      })()}
      <WGrade id="odv" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s126} /><Flash f={f} at={q.s127} /><Flash f={f} at={q.s128} /><Flash f={f} at={q.s129 - 4} /><Flash f={f} at={q.s131 - 4} /><Flash f={f} at={q.s132} /><Flash f={f} at={q.s133 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ oa-critics (s135–s148)
const KR = {
  s135: 's135', course: 's135:course', change: 's135:change', big: 's135:big', drew: 's135:drew', critics: 's135:critics',
  s136: 's136', loudest: 's136:loudest', own: 's136:own', founders: 's136:founders', elon: 's136:elon', musk: 's136:musk',
  s137: 's137', twentyfour: 's137:twentyfour', sued: 's137:sued', saying: 's137:saying', broken: 's137:broken', promise: 's137:promise', charity: 's137:charity',
  s138: 's138', february: 's138:february', group: 's138:group', offered: 's138:offered', ninetyseven: 's138:ninetyseven', point: 's138:point', billion: 's138:billion', buy: 's138:buy', control: 's138:control',
  s139: 's139', board: 's139:board', turned: 's139:turned', down: 's139:down',
  s140: 's140', may: 's140:may', jury: 's140:jury', ruled: 's140:ruled', against: 's140:against',
  s141: 's141', didn: "s141:didn't", decide: 's141:decide', right: 's141:right',
  s142: 's142', found: 's142:found', waited: 's142:waited', long: 's142:long', sue: 's142:sue', threeyear: 's142:threeyear', limit: 's142:limit',
  s143: 's143', said: 's143:said', appeal: 's143:appeal', decision: 's143:decision',
  s144: 's144', trial: 's144:trial', only: 's144:only', pressure: 's144:pressure',
  s145: 's145', started145: 's145:started', every: 's145:every', model: 's145:model', raises: 's145:raises', question: 's145:question', safe: 's145:safe',
  s146: 's146', september: 's146:september', released: 's146:released', astra: 's146:astra', capable: 's146:capable', yet: 's146:yet',
  s147: 's147', first: 's147:first', rated: 's147:rated', critical: 's147:critical', cyber: 's147:cyber', security: 's147:security', rules: 's147:rules',
  s148: 's148', race: 's148:race', bigger: 's148:bigger', pulling: 's148:pulling', against148: 's148:against', keep: 's148:keep', safe148: 's148:safe',
}
const Critics: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'crowd'], [q.s137 - 4, 'sue'], [q.s138 - 4, 'offer'], [q.s140 - 4, 'jury'], [q.s144 - 4, 'safe'], [q.s146 - 4, 'astra'], [q.s148 - 4, 'tug']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'crowd' && (() => {
        // # protest signs pop up outside the building; the loudest megaphone belongs to a founder — ELON MUSK
        return <g>
          <Grad id="odc-sky" top="#C8B8D8" bottom="#F4F0F4" />
          <rect x={0} y={FL - 40} width={W} height={H - FL + 40} fill="#A8A0B0" />
          <g transform="translate(960 900)"><rect x={-360} y={-560} width={720} height={560} fill="#E8F4F0" stroke={INK} strokeWidth={8} /><Bubble x={0} y={-640} s={0.6} f={f} /></g>
          {Array.from({ length: 6 }, (_, k) => <g key={k} transform={`translate(${160 + k * 300 + (k > 2 ? 160 : -100)} ${FL - 60}) rotate(${Math.sin(f / 8 + k) * 4})`} opacity={on(f, q.critics + k * 3, 6)}><path d="M0 0 V-200" stroke={C.wood2} strokeWidth={8} /><rect x={-80} y={-290} width={160} height={100} fill="#FFFDF0" stroke={INK} strokeWidth={4} /><text y={-228} textAnchor="middle" style={BB(30)} fill={INK}>{['WHY?', 'NOT FAIR', '?!', 'STOP', 'HMM', 'RULES!'][k]}</text></g>)}
          <Cast who="plDad" pose={act(f, [[q.s136, 'idle', 'angry'], [q.loudest, 'point', 'angry'], [q.musk, 'angry', 'angry']])} at={P(1600, FL + 80, 0.8)} f={f} flip seed={7} />
          <Tag x={1600} y={560} t="ELON MUSK · A FOUNDER" s={0.6} fill={C.paper} o={on(f, q.elon, 8)} />
          <Tag x={760} y={110} t="A CHANGE THIS BIG DREW CRITICS" s={0.8} fill={C.paper} o={on(f, q.drew, 8)} />
        </g>
      })()}
      {shot === 'sue' && (() => {
        // # 2024: a lawsuit envelope stamped BROKEN PROMISE — the pinky-promise hands breaking apart
        const br = on(f, q.broken, 16)
        return <g>
          <rect width={W} height={H} fill="#F4EEE4" />
          <Calendar x={220} y={200} top="YEAR" big="2024" c={C.red} s={0.8} />
          <g transform={`translate(760 520) scale(${pop(f, q.sued)})`}><rect x={-360} y={-240} width={720} height={480} fill="#FFFDF0" stroke={INK} strokeWidth={8} /><text y={-160} textAnchor="middle" style={BB(56)} fill={INK}>LAWSUIT</text><text y={-90} textAnchor="middle" style={BB(36)} fill={C.grey}>MUSK v. OPENAI</text><g transform="translate(0 80)">{[-1, 1].map((s) => <g key={s} transform={`translate(${s * (60 + br * 80)} 0) rotate(${s * br * 20})`}><path d={`M${s * -40} 0 Q${s * -140} -30 ${s * -200} 40`} stroke={MINI_SKIN[1]} strokeWidth={50} fill="none" strokeLinecap="round" /></g>)}</g></g>
          <g transform="translate(1460 520) rotate(-8)" opacity={on(f, q.promise, 8)}><rect x={-300} y={-70} width={600} height={140} rx={14} fill="none" stroke={C.red} strokeWidth={10} /><text y={24} textAnchor="middle" style={BB(60)} fill={C.red}>BROKEN PROMISE</text></g>
          <Tag x={1460} y={720} t="TO STAY A CHARITY" s={0.7} fill="#FFF0D8" o={on(f, q.charity, 8)} />
        </g>
      })()}
      {shot === 'offer' && (() => {
        // # Feb 2025: a briefcase snaps open on the boardroom table — $97.4B TO BUY CONTROL; the board slides it back: NO
        const no = f >= q.s139
        return <g>
          <rect width={W} height={H} fill="#EAE6F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A0B8" />
          <Calendar x={220} y={200} top="FEBRUARY" big="2025" c={C.red} s={0.8} />
          <rect x={300} y={640} width={1320} height={36} fill={C.wood} stroke={INK} strokeWidth={6} />
          <g transform={`translate(${no ? lerp(960, 500, on(f, q.turned, 20)) : 960} 560)`}><rect x={-280} y={-100} width={560} height={180} rx={16} fill="#3A3A44" stroke={INK} strokeWidth={6} /><rect x={-260} y={-260} width={520} height={160} fill="#5AAF6A" stroke={INK} strokeWidth={5} opacity={on(f, q.offered, 12)} /><text y={-160} textAnchor="middle" style={BB(80)} fill="#FFFFFF" opacity={on(f, q.offered, 12)}>$97.4B</text></g>
          <Tag x={960} y={140} t="AN OFFER TO BUY CONTROL OF OPENAI" s={0.75} fill={C.paper} o={on(f, q.control, 8)} />
          {no && <g transform={`translate(1460 380) rotate(-8) scale(${pop(f, q.down)})`}><rect x={-200} y={-70} width={400} height={140} rx={14} fill="none" stroke={C.red} strokeWidth={10} /><text y={26} textAnchor="middle" style={BB(70)} fill={C.red}>TURNED DOWN</text></g>}
        </g>
      })()}
      {shot === 'jury' && (() => {
        // # May 2026 a jury box; verdict card AGAINST HIM; then an hourglass with a red 3-YEAR LIMIT line — he waited too long;
        //   an APPEAL arrow points up
        const late = f >= q.s142
        return <g>
          <rect width={W} height={H} fill="#F0E8DC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          {!late && <g><Calendar x={220} y={200} top="MAY" big="2026" c={C.red} s={0.8} /><g transform="translate(760 760)"><rect x={-480} y={-120} width={960} height={120} fill={C.wood} stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, k) => <Mini key={k} x={-440 + k * 80} y={-120} s={2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} />)}</g><g transform={`translate(1460 460) scale(${pop(f, q.ruled)})`}><rect x={-240} y={-130} width={480} height={260} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={-50} textAnchor="middle" style={BB(40)} fill={INK}>VERDICT</text><text y={40} textAnchor="middle" style={BB(60)} fill={C.red}>AGAINST MUSK</text></g><Tag x={1460} y={720} t="NOT A RULING ON WHO WAS RIGHT" s={0.6} fill="#FFF0D8" o={on(f, q.decide, 8)} /></g>}
          {late && <g><g transform="translate(760 540)"><path d="M-180 -300 H180 L20 0 L180 300 H-180 L-20 0 Z" fill="#BDE6FF" opacity={0.5} stroke={INK} strokeWidth={8} /><path d={`M${-150 * (1 - span(f, q.s142, q.limit))} -270 H${150 * (1 - span(f, q.s142, q.limit))} L0 -20 Z`} fill="#E8C84A" /><path d={`M-160 280 H160 L${80 * span(f, q.s142, q.limit)} ${280 - 200 * span(f, q.s142, q.limit)} H${-80 * span(f, q.s142, q.limit)} Z`} fill="#E8C84A" /></g><Tag x={1400} y={420} t="WAITED PAST THE 3-YEAR TIME LIMIT" s={0.65} fill="#FFD0C8" o={on(f, q.threeyear, 8)} />{f >= q.s143 && <g transform="translate(1400 700)" opacity={on(f, q.appeal, 8)}><path d="M0 120 V-60 M-50 -10 L0 -70 L50 -10" stroke={C.blue} strokeWidth={18} fill="none" /><text y={180} textAnchor="middle" style={BB(46)} fill={C.blue}>HE WILL APPEAL</text></g>}</g>}
        </g>
      })()}
      {shot === 'safe' && (() => {
        // # not the only pressure: each new model card hangs on a line with a big question tag IS IT SAFE?
        return <g>
          <rect width={W} height={H} fill="#EEF2F6" />
          <path d="M0 260 Q960 380 1920 260" stroke={INK} strokeWidth={5} fill="none" />
          {['GPT-2', 'GPT-3', 'GPT-4', 'NEXT'].map((t, k) => <g key={t} transform={`translate(${300 + k * 440} ${320 + Math.sin((k + 0.5) / 4 * Math.PI) * 60}) rotate(${Math.sin(f / 16 + k) * 4})`} opacity={on(f, q.every + k * 6, 8)}><path d="M0 -60 V0" stroke={INK} strokeWidth={4} /><rect x={-150} y={0} width={300} height={220} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={90} textAnchor="middle" style={BB(56)} fill={INK}>{t}</text><g transform="translate(0 260)" opacity={on(f, q.safe, 8)}><rect x={-140} y={-30} width={280} height={60} rx={12} fill="#FFE08A" stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(32)} fill={INK}>IS IT SAFE?</text></g></g>)}
          <Tag x={960} y={110} t="THE TRIAL WASN'T THE ONLY PRESSURE" s={0.8} fill={C.paper} o={on(f, q.pressure, 8)} />
        </g>
      })()}
      {shot === 'astra' && (() => {
        // # Sept 2026 a new star model GPT-6 "ASTRA" on stage; then a safety dashboard gauge swings to CRITICAL · CYBER-SECURITY
        const crit = f >= q.s147
        return <g>
          <rect width={W} height={H} fill="#1A1A2E" />
          <Calendar x={220} y={200} top="SEPTEMBER" big="2026" c={C.red} s={0.8} />
          {!crit && <g transform={`translate(960 540) scale(${lerp(0.3, 1, on(f, q.released, 24))})`}><path d="M0 -260 L70 -80 L260 -80 L110 30 L170 220 L0 110 L-170 220 L-110 30 L-260 -80 L-70 -80 Z" fill={C.gold} stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(70)} fill={INK}>GPT-6</text><text y={340} textAnchor="middle" style={BB(70)} fill="#FFFFFF">"ASTRA" · MOST CAPABLE YET</text></g>}
          {crit && <g><g transform="translate(760 600)"><path d="M-300 0 A300 300 0 0 1 300 0" stroke="#5AE08A" strokeWidth={50} fill="none" strokeDasharray="300 1000" /><path d="M-300 0 A300 300 0 0 1 300 0" stroke="#FFD21A" strokeWidth={50} fill="none" strokeDasharray="0 310 300 1000" /><path d="M-300 0 A300 300 0 0 1 300 0" stroke={C.red} strokeWidth={50} fill="none" strokeDasharray="0 620 400 1000" /><path d="M0 0 L0 -260" stroke="#FFFFFF" strokeWidth={14} transform={`rotate(${lerp(-80, 70, on(f, q.critical, 20))})`} /><circle r={30} fill="#FFFFFF" /></g><Board x={1440} y={460} w={640} h={260} c="#2A0A0A"><text x={0} y={-60} textAnchor="middle" style={BB(40)} fill="#FF9A8A">OPENAI'S OWN SAFETY RULES</text><text x={0} y={50} textAnchor="middle" style={BB(90)} fill={C.red}>CRITICAL</text><text x={0} y={110} textAnchor="middle" style={BB(36)} fill="#FFFFFF" opacity={on(f, q.cyber, 8)}>CYBER-SECURITY RISK · A FIRST</text></Board></g>}
        </g>
      })()}
      {shot === 'tug' && (() => {
        // # a tug-of-war over a chat bubble: one team BUILD BIGGER AI, the other KEEP IT SAFE
        const t = Math.sin(f / 20) * 60
        return <g>
          <Grad id="odt-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8AB86A" />
          <path d={`M200 780 H1720`} stroke={C.wood2} strokeWidth={16} transform={`translate(${t} 0)`} />
          <Bubble x={960 + t} y={700} s={0.6} f={f} />
          {[0, 1, 2].map((k) => <Cast key={`a${k}`} who={['coder', 'bbHost', 'ubFriendA'][k]} pose={act(f, [[q.s148, 'push', 'angry']])} at={P(300 + k * 150 + t, FL + 80, 0.6)} f={f} flip seed={k + 2} />)}
          {[0, 1, 2].map((k) => <Cast key={`b${k}`} who={['bbSara', 'aiGran', 'lawyer'][k]} pose={act(f, [[q.s148, 'push', 'worried']])} at={P(1620 - k * 150 + t, FL + 80, 0.6)} f={f} seed={k + 5} />)}
          <Tag x={450} y={460} t="RACE TO BUILD BIGGER AI" s={0.65} fill="#FFE8A0" o={on(f, q.bigger, 8)} />
          <Tag x={1470} y={460} t="RACE TO KEEP IT SAFE" s={0.65} fill="#B8F0A0" o={on(f, q.keep, 8)} />
        </g>
      })()}
      <WGrade id="odr" tint="#B89AFF" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s137 - 4} /><Flash f={f} at={q.s138 - 4} /><Flash f={f} at={q.s139} /><Flash f={f} at={q.s140 - 4} /><Flash f={f} at={q.s142} /><Flash f={f} at={q.s144 - 4} /><Flash f={f} at={q.s146 - 4} /><Flash f={f} at={q.s147} /><Flash f={f} at={q.s148 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ oa-today (s149–s156)
const KD = {
  s149: 's149', where: 's149:where', leave: 's149:leave', today: 's149:today',
  s150: 's150', june: 's150:june', quietly: 's150:quietly', filed: 's150:filed', papers: 's150:papers', sell: 's150:sell', stock: 's150:stock', market: 's150:market', ipo: 's150:ipo',
  s151: 's151', let: 's151:let', anyone: 's151:anyone', buy: 's151:buy', small: 's151:small', piece: 's151:piece',
  s152: 's152', september: 's152:september', sam: 's152:sam', said: 's152:said', no: 's152:no', year: 's152:year', pointed: 's152:pointed', twentyseven: 's152:twentyseven', instead: 's152:instead',
  s153: 's153', rival: 's153:rival', anthropic: 's153:anthropic', lab: 's153:lab', left: 's153:left', plans: 's153:plans', list: 's153:list', first: 's153:first', trading: 's153:trading', november: 's153:november', nineteenth: 's153:nineteenth',
  s154: 's154', now: 's154:now', owned: 's154:owned', privately: 's154:privately', foundation: 's154:foundation', microsoft: 's154:microsoft', staff: 's154:staff', investors: 's154:investors',
  s155: 's155', matters: 's155:matters', you: 's155:you', sells: 's155:sells', public: 's155:public', publish: 's155:publish', full: 's155:full', accounts: 's155:accounts',
  s156: 's156', until: 's156:until', numbers: 's156:numbers', reports: 's156:reports', chooses: 's156:chooses', share: 's156:share',
}
const Today: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KD)
  const shot = cut(f, [[0, 'ipo'], [q.s152 - 4, 'nope'], [q.s153 - 4, 'rival'], [q.s154 - 4, 'private'], [q.s155 - 4, 'books']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'ipo' && (() => {
        // # June 2026: a folder slid quietly under a stock-exchange door; then a stall where anyone buys a slice
        const stall = f >= q.s151
        return <g>
          <rect width={W} height={H} fill="#EEF2F8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          {!stall && <g><g transform="translate(1200 960)"><rect x={-420} y={-620} width={840} height={620} fill="#E8E0D0" stroke={INK} strokeWidth={8} />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={-380 + k * 170} y={-520} width={60} height={520} fill="#F4ECDC" stroke={INK} strokeWidth={4} />)}<text y={-650} textAnchor="middle" style={BB(46)} fill={INK}>STOCK MARKET</text><rect x={-100} y={-260} width={200} height={260} fill="#5A3A2A" stroke={INK} strokeWidth={5} /></g><g transform={`translate(${lerp(400, 1150, on(f, q.filed, 30))} 930)`}><rect x={-120} y={-20} width={240} height={36} fill="#F2C84A" stroke={INK} strokeWidth={4} /><text y={8} textAnchor="middle" style={BB(24)} fill={INK}>IPO PAPERS</text></g><Calendar x={240} y={220} top="JUNE" big="2026" c={C.red} s={0.8} /><Tag x={600} y={560} t="QUIETLY FILED" s={0.7} fill={C.paper} o={on(f, q.quietly, 8)} /></g>}
          {stall && <g><g transform="translate(960 960)"><rect x={-360} y={-360} width={720} height={360} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><path d="M-400 -360 L-360 -460 H360 L400 -360 Z" fill="#10A37F" stroke={INK} strokeWidth={6} /><text y={-400} textAnchor="middle" style={BB(40)} fill="#FFFFFF">SHARES FOR ANYONE</text><Bubble x={0} y={-180} s={0.8} f={f} /></g>{Array.from({ length: 6 }, (_, k) => <Cast key={k} who={['plMum', 'arTeen', 'aiGran', 'coder', 'bbSara', 'plDad'][k]} pose={act(f, [[q.s151, 'walkA', 'smiling', 'walkB', 10], [q.buy + k * 4, 'offer', 'smiling']])} at={P(k < 3 ? 160 + k * 140 : 1440 + (k - 3) * 140, FL + 80, 0.5)} f={f} flip={k >= 3} seed={k + 2} />)}<Tag x={960} y={120} t="ANYONE COULD BUY A SMALL PIECE" s={0.8} fill={C.paper} o={on(f, q.anyone, 8)} /></g>}
        </g>
      })()}
      {shot === 'nope' && (() => {
        // # Sept 2026: the 2026 calendar page gets a NO IPO stamp; an arrow points to a 2027 page
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <g transform="translate(700 520)"><Calendar x={0} y={0} top="THIS YEAR" big="2026" c={C.grey} s={1.6} /><g transform={`rotate(-10) scale(${pop(f, q.no)})`}><rect x={-240} y={-70} width={480} height={140} rx={14} fill="none" stroke={C.red} strokeWidth={12} /><text y={26} textAnchor="middle" style={BB(80)} fill={C.red}>NO IPO</text></g></g>
          <path d="M1000 520 H1200" stroke={INK} strokeWidth={14} opacity={on(f, q.pointed, 8)} /><path d="M1200 490 L1250 520 L1200 550 Z" fill={INK} opacity={on(f, q.pointed, 8)} />
          <g transform="translate(1480 520)" opacity={on(f, q.twentyseven, 8)}><Calendar x={0} y={0} top="INSTEAD" big="2027" c={C.green2} s={1.6} /></g>
          <Tag x={960} y={120} t="SEPTEMBER: SAM ALTMAN SAYS NOT THIS YEAR" s={0.75} fill={C.paper} o={on(f, q.sam, 8)} />
        </g>
      })()}
      {shot === 'rival' && (() => {
        // # a running race to the stock exchange door: the rival lab (Anthropic — started by people who left OpenAI) crosses
        //   first; a ribbon tag TRADING REPORTED NOV 19 2026
        const t = span(f, q.s153, q.nineteenth + 30)
        return <g>
          <Grad id="odr2-sky" top="#9AD4FF" bottom="#FFF4E0" />
          <rect x={0} y={700} width={W} height={H - 700} fill="#C8643A" />
          <g transform="translate(1700 700)"><rect x={-140} y={-460} width={280} height={460} fill="#E8E0D0" stroke={INK} strokeWidth={6} /><text y={-480} textAnchor="middle" style={BB(32)} fill={INK}>STOCK MARKET</text></g>
          <path d="M1540 700 V900" stroke={INK} strokeWidth={8} /><path d="M1540 760 H1560" stroke={C.red} strokeWidth={14} />
          <g transform={`translate(${lerp(200, 1460, t)} 800)`}><rect x={-80} y={-150} width={160} height={150} rx={20} fill="#D8A27A" stroke={INK} strokeWidth={6} /><text y={-60} textAnchor="middle" style={BB(28)} fill={INK}>RIVAL LAB</text></g>
          <g transform={`translate(${lerp(120, 1000, t)} 960)`}><rect x={-80} y={-150} width={160} height={150} rx={20} fill="#10A37F" stroke={INK} strokeWidth={6} /><Bubble x={0} y={-75} s={0.3} f={f} /></g>
          <Tag x={760} y={140} t="RIVAL ANTHROPIC — STARTED BY PEOPLE WHO LEFT OPENAI" s={0.6} fill={C.paper} o={on(f, q.anthropic, 8)} />
          <Tag x={760} y={260} t="PLANS TO LIST FIRST · TRADING REPORTED NOV 19, 2026" s={0.55} fill="#FFF0D8" o={on(f, q.trading, 8)} />
        </g>
      })()}
      {shot === 'private' && (() => {
        // # a gated garden with a PRIVATE sign; inside four owners sit around the chat bubble: FOUNDATION, MICROSOFT, STAFF,
        //   INVESTORS
        return <g>
          <Grad id="odp-sky" top="#9AD4FF" bottom="#E8F8E8" />
          <rect x={0} y={700} width={W} height={H - 700} fill="#8AC86A" />
          <Bubble x={960} y={640} s={0.9} f={f} />
          {[['FOUNDATION', '#FFE8EE', q.foundation], ['MICROSOFT', '#BDE6FF', q.microsoft], ['STAFF', '#E8F0C8', q.staff], ['INVESTORS', '#FFE8A0', q.investors]].map(([t, col, at], k) => <g key={t as string} transform={`translate(${[480, 760, 1160, 1440][k]} ${[820, 900, 900, 820][k]})`} opacity={on(f, at as number, 8)}><rect x={-120} y={-40} width={240} height={80} rx={14} fill={col as string} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(32)} fill={INK}>{t as string}</text></g>)}
          {Array.from({ length: 24 }, (_, k) => <rect key={k} x={k * 82} y={920} width={20} height={160} fill="#5A5A60" stroke={INK} strokeWidth={3} />)}<rect x={0} y={940} width={W} height={16} fill="#5A5A60" />
          <g transform="translate(960 300)"><rect x={-220} y={-60} width={440} height={120} rx={12} fill="#FFFDF0" stroke={INK} strokeWidth={6} /><text y={20} textAnchor="middle" style={BB(56)} fill={INK}>STILL PRIVATE</text></g>
        </g>
      })()}
      {shot === 'books' && (() => {
        // # why it matters to you: a locked ledger (private) vs an open glass ledger (public companies must publish full
        //   accounts); until then, numbers arrive as newspaper clippings and company press notes
        const until = f >= q.s156
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          {!until && <g>
            <g transform="translate(560 540)"><rect x={-260} y={-300} width={520} height={600} rx={16} fill="#5A3A2A" stroke={INK} strokeWidth={8} /><rect x={-60} y={-40} width={120} height={100} rx={10} fill={C.gold} stroke={INK} strokeWidth={6} /><path d="M-40 -40 V-90 Q0 -130 40 -90 V-40" stroke={INK} strokeWidth={10} fill="none" /><text y={240} textAnchor="middle" style={BB(46)} fill="#FFFFFF">PRIVATE</text></g>
            <g transform="translate(1360 540)" opacity={on(f, q.public, 8)}><rect x={-260} y={-300} width={520} height={600} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={8} />{Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-220} y={-240 + k * 60} width={260} height={26} rx={6} fill="#E8EEF4" /><rect x={80} y={-240 + k * 60} width={140} height={26} rx={6} fill="#B8F0A0" opacity={on(f, q.publish + k * 3, 4)} /></g>)}<text y={260} textAnchor="middle" style={BB(40)} fill={INK}>PUBLIC: FULL ACCOUNTS</text></g>
            <Tag x={960} y={110} t="WHY IT MATTERS FOR YOU" s={0.9} fill={C.paper} o={on(f, q.matters, 8)} />
          </g>}
          {until && <g>
            {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${320 + k * 320} ${440 + (k % 2) * 160}) rotate(${(k % 2 ? 4 : -5)}) scale(${pop(f, q.numbers + k * 6)})`}><rect x={-140} y={-110} width={280} height={220} fill={k % 2 ? '#FFFFFF' : '#F4F4EC'} stroke={INK} strokeWidth={4} /><text y={-60} textAnchor="middle" style={BB(30)} fill={INK}>{k % 2 ? 'COMPANY NOTE' : 'REPORT'}</text>{Array.from({ length: 3 }, (_, j) => <rect key={j} x={-110} y={-20 + j * 36} width={220 - j * 40} height={18} rx={4} fill="#C8CCD8" />)}</g>)}
            <Tag x={960} y={120} t="UNTIL THEN: REPORTS + WHAT IT CHOOSES TO SHARE" s={0.7} fill="#FFF0D8" o={on(f, q.reports, 8)} />
          </g>}
        </g>
      })()}
      <WGrade id="odd" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s151} /><Flash f={f} at={q.s152 - 4} /><Flash f={f} at={q.s153 - 4} /><Flash f={f} at={q.s154 - 4} /><Flash f={f} at={q.s155 - 4} /><Flash f={f} at={q.s156} />
    </g>
  )
}

// ------------------------------------------------------------ oa-end (s157–s164)
const KE = {
  s157: 's157', put: "s157:let's", whole: 's157:whole', story: 's157:story', together: 's157:together',
  s158: 's158', started: 's158:started', charity: 's158:charity', owners: 's158:owners', thirteen: 's158:thirteen', cents: 's158:cents', promised: 's158:promised',
  s159: 's159', pay: 's159:pay', computer: 's159:computer', added: 's159:added', capped: 's159:capped', microsoft: 's159:microsoft', full: 's159:full', shares: 's159:shares',
  s160: 's160', chatgpt: 's160:chatgpt', turned: 's160:turned', business: 's160:business', two: 's160:two', billion: 's160:billion', month: 's160:month',
  s161: 's161', along: 's161:along', fired: 's161:fired', rehired: 's161:rehired', boss: 's161:boss', won: 's161:won', court: 's161:court', fight: 's161:fight', founders: 's161:founders',
  s162: 's162', promised162: 's162:promised', spend: 's162:spend', far: 's162:far', earns: 's162:earns', needed: 's162:needed', start: 's162:start', power: 's162:power',
  s163: 's163', still: 's163:still', top: 's163:top', owns: 's163:owns', quarter: 's163:quarter', company: 's163:company',
  s164: 's164', question: 's164:question', open: 's164:open', one: 's164:one', build: 's164:build', powerful: 's164:powerful', pay164: 's164:pay', keep: 's164:keep', working: 's164:working', everyone: 's164:everyone',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'road'], [q.s162 - 4, 'scale'], [q.s163 - 4, 'house'], [q.s164 - 4, 'question']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'road' && (() => {
        // # the storybook road again; you walk past lit stops: CHARITY 13¢ · CAPPED CO. · MICROSOFT · SHARES · CHATGPT $2B/MO ·
        //   FIRED + REHIRED · COURT WIN
        const stops = [['CHARITY · 13¢', q.s158], ['CAPPED CO.', q.capped], ['MICROSOFT', q.microsoft], ['SHARES', q.shares], ['$2B / MONTH', q.s160], ['FIRED + REHIRED', q.fired], ['COURT WIN', q.won]] as [string, number][]
        return <g>
          <Grad id="oer-sky" top="#FFC89A" bottom="#FFF4E0" />
          <rect x={0} y={560} width={W} height={H - 560} fill="#B8D88A" />
          <path d="M80 980 C400 980 300 760 640 760 S960 920 1180 820 S1500 600 1840 640" stroke="#D8B070" strokeWidth={70} fill="none" strokeLinecap="round" />
          <path d="M80 980 C400 980 300 760 640 760 S960 920 1180 820 S1500 600 1840 640" stroke="#FFF0C0" strokeWidth={6} fill="none" strokeDasharray="24 20" />
          {stops.map(([t, at], k) => { const x = 160 + k * 270; const y = [960, 860, 770, 850, 800, 690, 640][k]; return <g key={t} transform={`translate(${x} ${y - 70})`} opacity={0.3 + 0.7 * on(f, at, 8)}><path d="M0 70 V-40" stroke={INK} strokeWidth={6} /><g transform={`scale(${0.8 + 0.2 * pop(f, at)})`}><rect x={-120} y={-110} width={240} height={70} rx={10} fill={k === 5 ? '#FFD0C8' : C.paper} stroke={INK} strokeWidth={4} /><text y={-64} textAnchor="middle" style={BB(t.length > 12 ? 24 : 30)} fill={INK}>{t}</text></g></g> })}
          <Cast who="hero" pose={act(f, [[q.s157, 'walkA', 'smiling', 'walkB', 10]])} at={P(lerp(140, 1700, span(f, q.s157, q.s162)), 1000, 0.5)} f={f} />
          <Tag x={960} y={120} t="THE WHOLE STORY, TOGETHER" s={0.8} fill={C.paper} o={on(f, q.whole, 8)} />
        </g>
      })()}
      {shot === 'scale' && (() => {
        // # the money fish and the anchor again — the promised spending dwarfs the earnings: COMPUTER POWER, like at the start
        return <g>
          <rect width={W} height={H} fill="#141A26" />
          {Array.from({ length: 9 }, (_, k) => <Rack key={k} x={160 + k * 200} y={960} n={Math.round(4 + k * 1.2 * on(f, q.far, 30))} f={f + k} s={0.8} />)}
          <Board x={960} y={160} w={900} h={200} c="#0A1E2A"><text x={0} y={-40} textAnchor="middle" style={BB(40)} fill="#9AF0E0">PROMISED TO SPEND FAR MORE THAN IT EARNS</text><text x={0} y={60} textAnchor="middle" style={BB(70)} fill={C.gold} opacity={on(f, q.power, 8)}>ON COMPUTER POWER</text></Board>
          <Tag x={960} y={380} t="THE SAME THING IT NEEDED FROM THE START" s={0.6} fill="#FFF0D8" o={on(f, q.needed, 8)} />
        </g>
      })()}
      {shot === 'house' && (() => {
        // # the two-storey building one last time: FOUNDATION on top, a quarter of the pizza glowing on its sign
        return <g>
          <Grad id="oeh-sky" top="#FFB88A" bottom="#FFF0D8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B898" />
          <g transform="translate(760 960)"><rect x={-420} y={-760} width={840} height={360} fill="#FFE8EE" stroke={INK} strokeWidth={8} /><text y={-560} textAnchor="middle" style={BB(56)} fill={INK}>FOUNDATION · ON TOP</text><rect x={-480} y={-400} width={960} height={400} fill="#C8E8D8" stroke={INK} strokeWidth={8} /><text y={-200} textAnchor="middle" style={BB(50)} fill={INK}>THE COMPANY</text></g>
          <Pizza x={1520} y={500} r={200} parts={[[0.26, '#FFE8EE', '¼', on(f, q.quarter, 10)], [0.74, '#E8EEF4', '', 0]]} />
          <Tag x={1520} y={780} t="OWNS ABOUT A QUARTER" s={0.7} fill={C.paper} o={on(f, q.owns, 8)} />
        </g>
      })()}
      {shot === 'question' && (() => {
        // # the evening room from the opening: you at the laptop, the chat bubble glowing; three question cards hover — BUILD
        //   THE MOST POWERFUL AI? · PAY FOR IT? · KEEP IT WORKING FOR EVERYONE?
        const cards = [['BUILD THE MOST POWERFUL AI?', q.build], ['PAY FOR IT?', q.pay164], ['KEEP IT WORKING FOR EVERYONE?', q.keep]] as [string, number][]
        return <g>
          <rect width={W} height={H} fill="#2A2440" />
          <Window id="oeq-w" x={120} y={90} w={420} h={320} night={1} />
          <Lamp x={700} y={0} on={1} len={200} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#5A3A2A" />
          <rect x={260} y={760} width={760} height={28} fill={C.wood} stroke={INK} strokeWidth={5} />
          <g transform="translate(640 760)"><rect x={-130} y={-150} width={260} height={150} rx={10} fill="#2A2E3A" stroke={INK} strokeWidth={5} /><rect x={-118} y={-138} width={236} height={126} fill="#E8FFF6" /><Bubble x={0} y={-76} s={0.32} f={f} /></g>
          <Cast who="hero" pose={act(f, [[q.s164, 'typeSit', 'smiling'], [q.question, 'think', 'neutral'], [q.everyone, 'lookFar', 'smiling']])} at={P(440, FL + 70, 0.8)} f={f} />
          {cards.map(([t, at], k) => <g key={t} transform={`translate(1420 ${260 + k * 200 + Math.sin(f / 14 + k) * 8}) scale(${pop(f, at)})`}><rect x={-380} y={-60} width={760} height={120} rx={18} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(t.length > 20 ? 38 : 50)} fill={INK}>{t}</text></g>)}
          <Tag x={1420} y={900} t="STILL AN OPEN QUESTION" s={0.8} fill={C.gold} o={on(f, q.open, 8)} />
        </g>
      })()}
      <WGrade id="oen" tint="#FFB86A" tintO={0.06} vig={0.36} />
      <Flash f={f} at={q.s162 - 4} /><Flash f={f} at={q.s163 - 4} /><Flash f={f} at={q.s164 - 4} />
    </g>
  )
}

export const OAX_D = [
  makePiece('oa-shape', 'Alive redraw, s110–s122: investors\' money bags jam at the narrow neck of a CAPPED jar, THE OLD CAPPED STRUCTURE GOT IN THE WAY; OCTOBER 2025 a crane swaps the CAPPED COMPANY floor for NORMAL COMPANY · SHARES with a gold PUBLIC BENEFIT CORPORATION plaque under the CHARITY top floor; a balance weighing PUBLIC MISSION (globe) and PROFITS (coins); a painter repaints CHARITY into OPENAI FOUNDATION, STILL ON TOP; WHO OWNS WHAT · 100 SLICES — a pizza with 26 FOUNDATION, 27 MICROSOFT, 47 STAFF + OTHER INVESTORS; FOUNDATION CHOOSES THE BOARD as name cards land on chairs; a gold key with window tiles tagged UNTIL 2032; a little NO SHARES tin becomes a vault, THE CHARITY\'S STAKE · WORTH ABOUT $130B', {
    mood: 'light', Component: Shape, beats: Object.values(KS), sfx: [['s112:public', 'pop', 0.05], ['s122:billion', 'pop', 0.05]] }),
  makePiece('oa-value', 'Alive redraw, s123–s134: a glass elevator with a chat bubble rides a skyscraper past OCT 2024 · $157B, APR 2025 · $300B, OCT 2025 · $500B (STAFF SOLD SOME SHARES), MAR 2026 · $852B (RAISED $122B); AMAZON, NVIDIA, a giant SOFTBANK bag and MICROSOFT toss money bags into a funnel, FROM SOFTBANK ALONE $30B; $30B ÷ $852B ≈ 3.5% and a $1 coin with a 3.5¢ gold sliver; a crowd of 30 figures each popping a gold $947 tag, $852B ÷ 900M WEEKLY USERS ≈ $947 PER USER', {
    mood: 'light', Component: Value, beats: Object.values(KV), sfx: [['s128:fiftytwo', 'pop', 0.05], ['s134:fortyseven', 'pop', 0.05]] }),
  makePiece('oa-critics', 'Alive redraw, s135–s148: protest signs pop up outside the lab as an angry founder points, ELON MUSK · A FOUNDER; 2024 a LAWSUIT MUSK v. OPENAI with pinky-promise hands pulling apart, BROKEN PROMISE TO STAY A CHARITY; FEBRUARY 2025 a briefcase of $97.4B on the board table, AN OFFER TO BUY CONTROL, stamped TURNED DOWN; MAY 2026 a jury box and VERDICT AGAINST MUSK, NOT A RULING ON WHO WAS RIGHT, an hourglass run out, WAITED PAST THE 3-YEAR TIME LIMIT, HE WILL APPEAL; GPT-2 / GPT-3 / GPT-4 / NEXT cards each tagged IS IT SAFE?; SEPTEMBER 2026 a gold star GPT-6 "ASTRA" · MOST CAPABLE YET, then a gauge swinging to CRITICAL · CYBER-SECURITY RISK · A FIRST; a tug-of-war over a chat bubble, RACE TO BUILD BIGGER AI vs RACE TO KEEP IT SAFE', {
    mood: 'light', Component: Critics, beats: Object.values(KR), sfx: [['s139:down', 'tick', 0.05], ['s147:critical', 'tick', 0.06]] }),
  makePiece('oa-today', 'Alive redraw, s149–s156: JUNE 2026 yellow IPO PAPERS slide under a STOCK MARKET door, QUIETLY FILED; a SHARES FOR ANYONE stall with people lining up, ANYONE COULD BUY A SMALL PIECE; a grey 2026 calendar stamped NO IPO, an arrow to a green 2027, SEPTEMBER: SAM ALTMAN SAYS NOT THIS YEAR; a race to the stock market where the RIVAL LAB box runs ahead of the chat box, RIVAL ANTHROPIC — STARTED BY PEOPLE WHO LEFT OPENAI, TRADING REPORTED NOV 19, 2026; a fenced garden STILL PRIVATE with FOUNDATION / MICROSOFT / STAFF / INVESTORS around the bubble; a locked PRIVATE ledger beside an open PUBLIC: FULL ACCOUNTS ledger, WHY IT MATTERS FOR YOU, then scattered REPORT and COMPANY NOTE clippings', {
    mood: 'light', Component: Today, beats: Object.values(KD), sfx: [['s152:no', 'tick', 0.05]] }),
  makePiece('oa-end', 'Alive redraw, s157–s164: you walk the storybook road past lit stops CHARITY · 13¢, CAPPED CO., MICROSOFT, SHARES, $2B / MONTH, FIRED + REHIRED, COURT WIN; rows of server racks growing under PROMISED TO SPEND FAR MORE THAN IT EARNS — ON COMPUTER POWER; the building with FOUNDATION · ON TOP over THE COMPANY and a pizza with a glowing quarter, OWNS ABOUT A QUARTER; back in the cosy evening room at the laptop, three floating cards BUILD THE MOST POWERFUL AI? / PAY FOR IT? / KEEP IT WORKING FOR EVERYONE?, STILL AN OPEN QUESTION', {
    mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s164:everyone', 'pop', 0.05]] }),
]
