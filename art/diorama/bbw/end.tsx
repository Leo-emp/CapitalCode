// ============================================================
// BBW — s81–s90: the recap walk, the odds, the payoff and the Apple teaser (16:9, alive).
// bw-recap (s81–s85): a city building site at dawn — four floors go up, one per idea:
//   s82 the giant "billion idea" bulb is crossed out, white trousers on a line + a woman frowning = a felt problem (floor 1);
//   s83 one phone video beams over a map of the country and millions of windows light (floor 2);
//   s84 a month calendar flips as coins drop into a jar again and again (floor 3);
//   s85 the MULTIPLIER crane lifts the gold top floor while a buyer pushes a wagon of cash up front (floor 4).
// bw-odds2 (s86–s88): Main Street of ten shops; by YEAR 5 half the shutters are down; the three lit survivors carry the
//   three pictures (trousers, megaphone, coin loop) and customers keep walking back in; then the $5,000 jar + scissors
//   on a table, the camera rises as a gold $1.2B tower grows out of them, confetti.
// bw-next (s89–s90): a dark stage — a spotlight finds one phone on a pedestal; it opens into a whirring money machine
//   (a red apple on top, NEXT); then the hero waves goodbye under a ringing bell.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, Phone, PriceTag, Board, Plant, Lamp, Pool, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from './kit'
import { Machine, Crate, CashBag } from './value'
import { Scissors } from './hook'
import { Megaphone } from './reach'
import { ShopFront } from './sara'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # one floor of the tower being built (fills with colour when done)
const Floor: React.FC<{ x: number; y: number; w: number; h: number; done: number; c: string; children?: React.ReactNode }> = ({ x, y, w, h, done, c, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="none" stroke="#8A92A6" strokeWidth={5} strokeDasharray="16 10" />
    <g opacity={done} transform={`translate(0 ${-30 * (1 - done)})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-w / 2 + 20 + k * ((w - 40) / 6)} y={-h + 20} width={(w - 40) / 6 - 14} height={h - 40} fill="#FFF6C8" stroke={INK} strokeWidth={3} opacity={0.5} />)}
      {children}
    </g>
  </g>
)

// ------------------------------------------------------------ bw-recap (s81–s85)
const KR = {
  s81: 's81', build: 's81:build', business: 's81:business',
  s82: 's82', dont: "s82:don't", idea: 's82:idea', problem: 's82:problem', feel: 's82:feel', white: 's82:white', trousers: 's82:trousers',
  s83: 's83', cheap: 's83:cheap', reach: 's83:reach', millions: 's83:millions', once: 's83:once', funny: 's83:funny', video: 's83:video',
  s84: 's84', paying: 's84:paying', again: 's84:again', again2: 's84:again#2', few: 's84:few', month: 's84:month',
  s85: 's85', multiplier: 's85:multiplier', rest: 's85:rest', buyers: 's85:buyers', profit: 's85:profit', pay: 's85:pay', many: 's85:many', up: 's85:up', front: 's85:front',
}
const Recap: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'site'], [q.s82 - 4, 'problem'], [q.s83 - 4, 'reach'], [q.s84 - 4, 'month'], [q.s85 - 4, 'crane']] as [number, string][])
  const FL = 960
  // # the tower on the building site: one floor per recap line (also reused small in each shot's corner)
  const floors = [on(f, q.trousers, 14), on(f, q.video, 14), on(f, q.month, 14), on(f, q.front, 14)]
  return (
    <g>
      {shot === 'site' && (() => {
        const cam = camAt(f, [[0, 960, 540, 1.0], [q.business, 960, 500, 1.08]], 30)
        return <WShot cam={cam}>
          <Grad id="rc-sky" top="#FFB88A" bottom="#FFE8C8" />
          <circle cx={960} cy={720} r={200} fill="#FFD27A" opacity={0.8} />
          {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 140} y={420 + rr(k) * 220} width={120} height={600} fill={['#C8A8B8', '#B8A0C0', '#D0B0A8'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          {/* empty site: the foundation + four dashed floors waiting */}
          <rect x={660} y={FL - 30} width={600} height={30} fill="#8A92A6" stroke={INK} strokeWidth={5} />
          {[0, 1, 2, 3].map((k) => <Floor key={k} x={960} y={FL - 30 - k * 150} w={540} h={150} done={0} c={C.coral} />)}
          {/* crane */}
          <rect x={1400} y={160} width={40} height={FL - 160} fill={C.sun} stroke={INK} strokeWidth={5} />
          <rect x={900} y={150} width={760} height={30} fill={C.sun} stroke={INK} strokeWidth={5} />
          <path d={`M1000 180 V${400 + 40 * Math.sin(f / 20)}`} stroke={INK} strokeWidth={4} />
          <Board x={960} y={100} w={520} h={70} c={C.navy} o={on(f, q.build, 8)}><text x={0} y={24} textAnchor="middle" style={BB(52)} fill={C.gold}>BILLION-DOLLAR BUSINESS</text></Board>
          <Cast who="hero" pose={act(f, [[q.s81, 'walkA', 'smiling', 'walkB', 10], [q.build, 'scratchHead', 'thinking'], [q.business, 'lookFar', 'thinking']])} at={P(lerp(200, 420, on(f, q.s81, 40)), FL + 80, 0.85)} f={f} />
          <Cast who="ikWorker" pose={act(f, [[q.s81, 'waveA', 'smiling', 'waveB', 12]])} at={P(1600, FL + 70, 0.75)} f={f} flip seed={3} />
        </WShot>
      })()}
      {shot === 'problem' && (() => {
        // # the giant "billion idea" bulb crossed out → white trousers on a washing line, Sara frowning in the mirror
        const x = on(f, q.dont + 10, 10)
        const bulbOut = on(f, q.problem, 14)
        return <g>
          <Grad id="pr-bg" top="#FFE4EC" bottom="#FFF8F0" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#FFD8E2" strokeWidth={30} />)}
          <g transform={`translate(560 420) scale(${1 - 0.6 * bulbOut})`} opacity={1 - bulbOut}>
            <circle cx={0} cy={-40} r={190} fill="#FFF0A0" stroke={INK} strokeWidth={8} /><rect x={-70} y={140} width={140} height={90} rx={12} fill="#B8BCC8" stroke={INK} strokeWidth={6} />
            <text x={0} y={-10} textAnchor="middle" style={BB(80)} fill={INK}>$1B IDEA</text>
            <circle cx={0} cy={0} r={290} fill="none" stroke={C.red} strokeWidth={20} opacity={x} /><path d={`M-200 -200 L${-200 + 400 * x} ${-200 + 400 * x}`} stroke={C.red} strokeWidth={20} strokeLinecap="round" />
          </g>
          {/* washing line with the white trousers */}
          <g opacity={bulbOut}>
            <path d="M120 230 Q960 320 1800 230" fill="none" stroke={INK} strokeWidth={5} />
            {[0, 1, 2].map((k) => <g key={k} transform={`translate(${520 + k * 360} ${290 + Math.sin(f / 14 + k) * 6}) rotate(${Math.sin(f / 18 + k) * 4})`}><path d="M-60 0 H60 L70 260 H14 L0 90 L-14 260 H-70 Z" fill={k === 1 ? '#FFFFFF' : MINI_C[k + 2]} stroke={INK} strokeWidth={5} /><rect x={-14} y={-14} width={10} height={24} fill={C.wood} /><rect x={6} y={-14} width={10} height={24} fill={C.wood} /></g>)}
            <g transform="translate(1500 640)"><rect x={-120} y={-260} width={240} height={360} rx={110} fill="#CDEBFF" stroke={INK} strokeWidth={8} /><Sparkle x={60} y={-180} s={0.8} c="#FFFFFF" /></g>
          </g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#E8C8D0" />
          <Cast who="bbSara" pose={act(f, [[q.s82, 'idle', 'neutral'], [q.problem, 'scratchHead', 'worried'], [q.feel, 'facepalm', 'worried'], [q.trousers, 'point', 'smiling']])} at={P(1180, FL + 80, 0.92)} f={f} flip />
          <Cast who="hero" pose={act(f, [[q.s82, 'crossNoA', 'neutral', 'crossNoB', 12], [q.problem, 'point', 'smiling']])} at={P(200, FL + 80, 0.85)} f={f} />
        </g>
      })()}
      {shot === 'reach' && (() => {
        // # one funny video beams out of a phone over a map of the country; windows light by the thousand
        const lit = span(f, q.reach, q.once + 20)
        return <g>
          <rect width={W} height={H} fill="#1E2A4A" />
          {Array.from({ length: 60 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={rr(k + 1) * 300} r={2 + rr(k + 2) * 2} fill="#FFFFFF" opacity={0.6} />)}
          {/* the map: a big land shape full of tiny houses */}
          <path d="M260 520 Q420 380 760 420 Q1080 360 1360 420 Q1680 400 1760 560 Q1720 780 1400 860 Q1000 940 600 880 Q300 820 260 520 Z" fill="#2E4A6A" stroke="#5A7AA0" strokeWidth={6} />
          {Array.from({ length: 140 }, (_, k) => { const x = 360 + rr(k + 11) * 1300, y = 470 + rr(k + 31) * 360; const on1 = rr(k + 5) < lit; return <g key={k}><rect x={x - 10} y={y - 10} width={20} height={16} fill={on1 ? '#FFE08A' : '#3A5070'} /><path d={`M${x - 13} ${y - 10} L${x} ${y - 22} L${x + 13} ${y - 10} Z`} fill="#4A6A90" /></g> })}
          {/* the phone with the funny video, beams fanning out */}
          {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M960 260 L${300 + k * 220} 700`} stroke="#FFF0A0" strokeWidth={24} opacity={0.12 * on(f, q.video - 20, 10) + 0.1 * on(f, q.reach, 10)} />)}
          <Phone x={960} y={240} s={1.5} r={Math.sin(f / 10) * 3}><rect x={-34} y={-50} width={68} height={100} fill="#8ED2FF" /><circle cx={0} cy={-6} r={18} fill={MINI_SKIN[1]} stroke={INK} strokeWidth={3} /><path d="M-8 2 Q0 10 8 2" stroke={INK} strokeWidth={3} fill="none" /><path d="M-6 30 L8 38 L-6 46 Z" fill="#FFFFFF" /></Phone>
          <Board x={960} y={980} w={520} h={80} c={C.paper} o={on(f, q.millions, 8)}><text x={0} y={26} textAnchor="middle" style={BB(60)} fill={INK}>MILLIONS AT ONCE</text></Board>
          <Megaphone x={300} y={220} s={0.6} r={-14} />
          <Cast who="bbDubin" pose={act(f, [[q.s83, 'present', 'smiling'], [q.video, 'celebrate', 'smiling']])} at={P(1700, 1040, 0.72)} f={f} flip />
        </g>
      })()}
      {shot === 'month' && (() => {
        // # a calendar flips month after month; each page drops a few coins into a jar that fills
        const mi = Math.floor(span(f, q.paying, q.month + 20) * 8)
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP']
        return <g>
          <rect width={W} height={H} fill="#EAF6EE" />
          {Array.from({ length: 12 }, (_, i) => Array.from({ length: 7 }, (_, j) => <rect key={`${i}-${j}`} x={i * 160} y={j * 160} width={160} height={160} fill="none" stroke="#D8EEDE" strokeWidth={4} />))}
          <Calendar x={620} y={380} top="MONTH" big={months[Math.min(8, mi)]} c={C.green} s={1.4} />
          {[0, 1, 2].map((k) => { const t = ((f - q.paying) / 22 + k / 3) % 1; return f > q.paying && <Coin key={k} x={620 + (k - 1) * 40 + t * 520} y={560 + t * 240 - Math.sin(t * Math.PI) * 220} s={1.1} /> })}
          {/* the jar filling */}
          <g transform="translate(1260 900)">
            <path d="M-130 -360 H130 V-340 Q170 -320 170 -280 V-30 Q170 0 130 0 H-130 Q-170 0 -170 -30 V-280 Q-170 -320 -130 -340 Z" fill="#DFF4FF" fillOpacity={0.6} stroke={INK} strokeWidth={6} />
            {Array.from({ length: Math.round(lerp(0, 30, span(f, q.paying, q.month + 20))) }, (_, k) => <Coin key={k} x={-120 + (k % 6) * 48} y={-30 - Math.floor(k / 6) * 44} s={0.9} />)}
          </g>
          <PriceTag x={1260} y={420} text="A FEW $ / MONTH" c={C.green} ink="#FFFFFF" s={0.8} o={on(f, q.few, 8)} />
          <Cast who="plMum" pose={act(f, [[q.s84, 'offer', 'smiling'], [q.again, 'waveA', 'smiling', 'waveB', 12]])} at={P(200, FL + 80, 0.82)} f={f} seed={2} />
          <Cast who="hero" pose={act(f, [[q.s84, 'receive', 'smiling'], [q.again2, 'celebrate', 'smiling']])} at={P(1700, FL + 80, 0.82)} f={f} flip />
        </g>
      })()}
      {shot === 'crane' && (() => {
        // # the building site again: three floors are done; the MULTIPLIER crane lifts the gold top floor; buyer pays up front
        const lift = easeInOut(span(f, q.multiplier, q.rest + 30))
        const wagon = span(f, q.pay, q.front + 30)
        return <g>
          <Grad id="cr-sky" top="#7AC8FF" bottom="#FFF0D0" />
          {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 140} y={420 + rr(k) * 220} width={120} height={600} fill={['#C8D8F0', '#D8E8C8', '#E8D8C8'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          <rect x={560} y={FL - 30} width={600} height={30} fill="#8A92A6" stroke={INK} strokeWidth={5} />
          {[C.coral, C.blue, C.green].map((col, k) => <Floor key={k} x={860} y={FL - 30 - k * 150} w={540} h={150} done={1} c={col} />)}
          {/* the gold top floor hanging from the crane */}
          <g transform={`translate(${lerp(1300, 860, lift)} ${lerp(FL - 120, FL - 480, lift)})`}>
            <path d={`M0 -150 V${-150 - lerp(500, 200, lift)}`} stroke={INK} strokeWidth={5} />
            <Floor x={0} y={0} w={540} h={150} done={1} c={C.gold}><text x={0} y={-50} textAnchor="middle" style={BB(70)} fill={INK}>$1B</text></Floor>
          </g>
          <rect x={1500} y={120} width={40} height={FL - 120} fill={C.sun} stroke={INK} strokeWidth={5} />
          <rect x={700} y={110} width={960} height={36} fill={C.sun} stroke={INK} strokeWidth={5} />
          <Board x={1520} y={260} w={300} h={70} c={C.gold}><text x={0} y={24} textAnchor="middle" style={BB(44)} fill={INK}>MULTIPLIER</text></Board>
          <Machine x={1700} y={FL} s={0.32} mult={18} f={f} run={1} />
          {/* the buyer looks at the profit crate and pushes a wagon of cash up front */}
          <Crate x={340} y={FL + 20} s={1} gold label="PROFIT" o={on(f, q.profit, 8)} />
          <g transform={`translate(${lerp(-200, 260, wagon)} ${FL + 100})`} opacity={on(f, q.pay - 10, 8)}>
            <rect x={-110} y={-120} width={220} height={90} rx={8} fill={C.wood} stroke={INK} strokeWidth={5} />
            {[0, 1, 2, 3, 4].map((k) => <CashBag key={k} x={-80 + k * 40} y={-110 - (k % 2) * 30} s={0.6} />)}
            <circle cx={-70} cy={-20} r={26} fill="#2A2E3A" stroke={INK} strokeWidth={4} /><circle cx={70} cy={-20} r={26} fill="#2A2E3A" stroke={INK} strokeWidth={4} />
          </g>
          <Cast who="investor" pose={act(f, [[q.s85, 'idle', 'neutral'], [q.buyers, 'lookFar', 'thinking'], [q.profit, 'read', 'thinking'], [q.pay, 'push', 'smiling'], [q.front, 'offer', 'smiling']])} at={P(lerp(-80, 100, wagon), FL + 110, 0.8)} f={f} seed={7} />
          <Burst f={f} at={q.rest} x={860} y={FL - 560} r={200} n={8} />
        </g>
      })()}
      {/* little progress tower in the corner (floors added per recap line) */}
      {shot !== 'site' && shot !== 'crane' && <g transform="translate(1820 300) scale(0.22)">
        {[C.coral, C.blue, C.green, C.gold].map((col, k) => <Floor key={k} x={0} y={-k * 150} w={540} h={150} done={floors[k]} c={col} />)}
      </g>}
      <WGrade id="rc" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s82 - 4} /><Flash f={f} at={q.s83 - 4} /><Flash f={f} at={q.s84 - 4} /><Flash f={f} at={q.s85 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bw-odds2 (s86–s88)
const KO = {
  s86: 's86', odds: 's86:odds', half: 's86:half', businesses: 's86:businesses', year: 's86:year', five: 's86:five',
  s87: 's87', last: 's87:last', cleverest: 's87:cleverest', problem: 's87:problem', cheap: 's87:cheap', reach: 's87:reach', customers: 's87:customers', come: 's87:come', back: 's87:back',
  s88: 's88', five88: 's88:five', scissors: 's88:scissors', became: 's88:became', two: 's88:two', billion: 's88:billion',
}
const Odds2: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KO)
  const shot = cut(f, [[0, 'street'], [q.s88 - 4, 'tower']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'street' && (() => {
        // # ten shops; by YEAR 5 half shut; the 3 lit survivors get the three pictures and customers walk back in
        const shutOrder = [1, 3, 4, 6, 8]
        const yr = Math.min(5, 1 + Math.floor(span(f, q.odds, q.five + 10) * 5))
        const survivors = f >= q.s87
        const names = ['BAKERY', 'GIFTS', 'SOCKS', 'TOYS', 'LAMPS', 'BOOKS', 'HATS', 'TEA', 'CANDLES', 'SHOES']
        const cam = camAt(f, [[0, 960, 540, 1.0], [q.s87, 960, 560, 1.04]], 30)
        return <WShot cam={cam}>
          <Grad id="o2-sky" top="#86CCFF" bottom="#E8F4FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          {names.map((n, k) => {
            const si = shutOrder.indexOf(k)
            const shut = si >= 0 ? on(f, q.odds + 16 + si * Math.max(8, (q.five - q.odds) / 6), 12) : 0
            return <g key={n}><ShopFront x={110 + k * 190} y={FL} c={MINI_C[k % 8]} shut={shut} name={n} open={0} f={f} />
              {si < 0 && survivors && <Glow id={`o2g${k}`} x={110 + k * 190} y={FL - 160} r={160} o={0.45} />}</g>
          })}
          <Calendar x={960} y={160} top="YEAR" big={`${yr}`} c={C.red} s={0.9} />
          <Board x={1560} y={150} w={420} h={90} c={C.paper} o={on(f, q.half, 8) * (1 - on(f, q.s87, 8))}><text x={0} y={30} textAnchor="middle" style={BB(70)} fill={C.red}>ONLY HALF</text></Board>
          {/* survivors' three pictures pop above three open shops */}
          {survivors && [[0, q.problem], [2, q.cheap], [5, q.customers]].map(([k, at], j) => <g key={j} transform={`translate(${110 + k * 190} ${FL - 440}) scale(${pop(f, at)})`}>
            <circle r={60} fill={C.paper} stroke={INK} strokeWidth={5} />
            {j === 0 && <path d="M-26 -40 h52 l8 80 h-24 l-10 -60 l-10 60 h-24 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} />}
            {j === 1 && <Megaphone x={-24} y={0} s={0.25} />}
            {j === 2 && <g><path d="M-34 0 A34 34 0 1 1 0 34" fill="none" stroke={C.green} strokeWidth={8} /><Coin x={0} y={0} s={0.7} /></g>}
          </g>)}
          {/* customers walking back into the lit shops */}
          {survivors && Array.from({ length: 7 }, (_, k) => { const t = ((f - q.customers + 40) / 110 + k / 7) % 1; return <Mini key={k} x={lerp(-60, 1980, t)} y={FL + 60} s={2} c={MINI_C[(k + 3) % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 6 + k)) * 6} /> })}
          <Cast who="hero" pose={act(f, [[q.s86, 'explain', 'neutral'], [q.half, 'countOne', 'worried'], [q.five, 'shrug', 'worried'], [q.s87, 'point', 'smiling'], [q.cleverest, 'crossNoA', 'smiling', 'crossNoB', 12], [q.back, 'thumbsUp', 'smiling']])} at={P(1840, FL + 110, 0.72)} f={f} flip />
        </WShot>
      })()}
      {shot === 'tower' && (() => {
        // # $5,000 jar + scissors on a table; a gold $1.2B tower grows out of them as the camera rises; confetti
        const grow = easeOut(span(f, q.became, q.billion + 20))
        const camY = lerp(540, 300, grow)
        return <WShot cam={{ x: 960, y: camY, z: lerp(1.15, 1.0, grow) }}>
          <Grad id="o2t-sky" top="#FFC8A0" bottom="#FFF4E0" />
          {Array.from({ length: 30 }, (_, k) => <Sparkle key={k} x={rr(k) * W} y={rr(k + 3) * 600} s={0.4 + rr(k + 6) * 0.5} c="#FFFFFF" o={0.7 * grow} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8C0A0" />
          <rect x={460} y={FL - 140} width={1000} height={40} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} />
          <rect x={520} y={FL - 100} width={30} height={100} fill={C.wood2} /><rect x={1370} y={FL - 100} width={30} height={100} fill={C.wood2} />
          <g transform={`translate(700 ${FL - 140})`}><path d="M-50 -120 H50 V-110 Q66 -100 66 -80 V-14 Q66 0 50 0 H-50 Q-66 0 -66 -14 V-80 Q-66 -100 -50 -110 Z" fill="#DFF4FF" fillOpacity={0.7} stroke={INK} strokeWidth={5} />{Array.from({ length: 6 }, (_, k) => <Bill key={k} x={-24 + (k % 2) * 48} y={-24 - Math.floor(k / 2) * 30} s={0.5} r={(rr(k) - 0.5) * 30} />)}<rect x={-50} y={-84} width={100} height={36} rx={6} fill={C.paper} stroke={INK} strokeWidth={3} /><text x={0} y={-58} textAnchor="middle" style={BB(28)} fill={INK}>$5,000</text></g>
          <Scissors x={1220} y={FL - 170} s={1.1} open={0.5 + 0.5 * Math.sin(f / 5) * (1 - grow)} r={-10} />
          {/* the tower */}
          <g transform={`translate(960 ${FL - 140}) scale(1 ${grow})`}>
            <rect x={-150} y={-760} width={300} height={760} fill={C.gold} stroke={INK} strokeWidth={8} />
            {Array.from({ length: 10 }, (_, j) => [0, 1].map((i) => <rect key={`${j}-${i}`} x={-120 + i * 130} y={-730 + j * 72} width={110} height={40} fill="#FFF6C8" stroke={INK} strokeWidth={3} />))}
          </g>
          <PriceTag x={960} y={FL - 980} text="$1.2B" s={1.3} o={on(f, q.billion, 8)} />
          <Confetti f={f} at={q.billion} />
          <Cast who="bbSara" pose={act(f, [[q.s88, 'present', 'smiling'], [q.became, 'lookFar', 'shocked'], [q.billion, 'celebrate', 'smiling']])} at={P(300, FL + 80, 0.86)} f={f} />
          <Cast who="hero" pose={act(f, [[q.s88, 'point', 'smiling'], [q.billion, 'fistPump', 'smiling']])} at={P(1640, FL + 80, 0.86)} f={f} flip />
        </WShot>
      })()}
      <WGrade id="o2" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s88 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bw-next (s89–s90)
const KN = {
  s89: 's89', next: 's89:next', taking: 's89:taking', apart: 's89:apart', phone: 's89:phone', biggest: 's89:biggest', money: 's89:money', machines: 's89:machines', earth: 's89:earth', apple: 's89:apple',
  s90: 's90', see: 's90:see', money90: 's90:money', works: 's90:works', subscribe: 's90:subscribe', miss: 's90:miss',
}
const Next: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KN)
  const shot = cut(f, [[0, 'stage'], [q.s90 - 4, 'bye']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'stage' && (() => {
        // # a dark stage: a spotlight finds one phone on a pedestal; panels unfold into a whirring money machine; a red apple on top
        const spot = on(f, q.next, 14)
        const unfold = easeInOut(span(f, q.machines - 30, q.earth + 10))
        const apple = on(f, q.apple, 10)
        return <g>
          <rect width={W} height={H} fill="#121424" />
          <path d={`M960 0 L${960 - 380} ${FL} H${960 + 380} Z`} fill="#FFF4C8" opacity={0.18 * spot} />
          <ellipse cx={960} cy={FL} rx={420} ry={60} fill="#FFF4C8" opacity={0.25 * spot} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E2034" />
          <rect x={860} y={FL - 220} width={200} height={220} fill="#3A3E5A" stroke={INK} strokeWidth={6} />
          {/* the phone, growing a machine around it */}
          <g transform={`translate(960 ${FL - 380})`}>
            <g opacity={unfold}>
              <rect x={-360 * unfold} y={-200} width={720 * unfold} height={320} rx={24} fill={C.gold} stroke={INK} strokeWidth={8} />
              {[-260, 260].map((gx, k) => <g key={gx} transform={`rotate(${f * 5 * (k ? -1 : 1)} ${gx * unfold} -40)`}>{Array.from({ length: 8 }, (_, t) => <rect key={t} x={gx * unfold - 10} y={-110} width={20} height={28} fill={C.gold2} stroke={INK} strokeWidth={3} transform={`rotate(${t * 45} ${gx * unfold} -40)`} />)}<circle cx={gx * unfold} cy={-40} r={60} fill={C.gold2} stroke={INK} strokeWidth={5} /></g>)}
              {Array.from({ length: 4 }, (_, k) => { const t = ((f / 24) + k / 4) % 1; return <Coin key={k} x={360 * unfold + t * 300} y={60 - Math.sin(t * Math.PI) * 160} s={1} /> })}
            </g>
            <Phone x={0} y={0} s={2} r={0}><rect x={-34} y={-50} width={68} height={100} fill={spot > 0.5 ? '#8ED2FF' : '#222'} /></Phone>
            <g transform={`translate(0 ${-260 - 40 * (1 - apple)}) scale(${pop(f, q.apple)})`} opacity={apple}><circle cx={-20} cy={0} r={52} fill={C.red} stroke={INK} strokeWidth={6} /><circle cx={24} cy={0} r={52} fill={C.red} stroke={INK} strokeWidth={6} /><path d="M2 -46 Q10 -80 30 -88" stroke="#6A4A2A" strokeWidth={8} fill="none" /><path d="M14 -70 Q40 -100 64 -76 Q40 -60 14 -70 Z" fill="#4CB86A" stroke={INK} strokeWidth={4} /></g>
          </g>
          <Board x={960} y={100} w={300} h={80} c={C.red} o={on(f, q.next, 8)}><text x={0} y={28} textAnchor="middle" style={BB(66)} fill="#FFFFFF">NEXT</text></Board>
          <Cast who="hero" pose={act(f, [[q.s89, 'pointUp', 'smiling'], [q.phone, 'point', 'smiling'], [q.biggest, 'shock', 'shocked'], [q.apple, 'taDa', 'smiling']])} at={P(1580, FL + 80, 0.84)} f={f} flip />
        </g>
      })()}
      {shot === 'bye' && (() => {
        // # the hero at the finished gold tower, a bell rings and swings, he waves goodbye
        const ring = Math.sin((f - q.subscribe) / 2) * 18 * clamp01(1 - (f - q.subscribe) / 40) * (f > q.subscribe ? 1 : 0)
        return <g>
          <Grad id="by-sky" top="#FFB88A" bottom="#FFF0D8" />
          {Array.from({ length: 14 }, (_, k) => <rect key={k} x={k * 140} y={420 + rr(k) * 220} width={120} height={600} fill={['#C8A8B8', '#B8A0C0', '#D0B0A8'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          <rect x={1220} y={160} width={340} height={FL - 160} fill={C.gold} stroke={INK} strokeWidth={8} />
          {Array.from({ length: 10 }, (_, j) => [0, 1].map((i) => <rect key={`${j}-${i}`} x={1250 + i * 150} y={190 + j * 72} width={130} height={40} fill="#FFF6C8" stroke={INK} strokeWidth={3} />))}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B090" />
          {/* gears of money turning quietly (how the money works) */}
          <g opacity={on(f, q.works, 10)}>{[[400, 300, 70], [520, 380, 50]].map(([gx, gy, r], k) => <g key={k} transform={`rotate(${f * 3 * (k ? -1 : 1)} ${gx} ${gy})`}>{Array.from({ length: 8 }, (_, t) => <rect key={t} x={gx - 12} y={gy - r - 16} width={24} height={32} fill={C.gold2} stroke={INK} strokeWidth={3} transform={`rotate(${t * 45} ${gx} ${gy})`} />)}<circle cx={gx} cy={gy} r={r} fill={C.gold2} stroke={INK} strokeWidth={5} /><text x={gx} y={gy + 14} textAnchor="middle" style={BB(40)} fill={INK}>$</text></g>)}</g>
          <g transform={`translate(860 260) rotate(${ring})`} opacity={on(f, q.subscribe - 6, 6)}><path d="M-70 60 Q-70 -60 0 -70 Q70 -60 70 60 L90 80 H-90 Z" fill={C.gold} stroke={INK} strokeWidth={7} /><circle cx={0} cy={96} r={18} fill={C.gold2} stroke={INK} strokeWidth={5} /></g>
          <Cast who="hero" pose={act(f, [[q.s90, 'explain', 'smiling'], [q.subscribe, 'waveA', 'smiling', 'waveB', 10]])} at={P(860, FL + 80, 0.9)} f={f} />
        </g>
      })()}
      <WGrade id="nx" tint="#FFC27A" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s90 - 4} />
    </g>
  )
}

export const BW_END = [
  makePiece('bw-recap', 'Alive redraw, s81–s85: a dawn building site (BILLION-DOLLAR BUSINESS) with four dashed floors waiting; a giant $1B IDEA bulb crossed out, white trousers on a washing line and Sara frowning by a mirror; one phone video beaming over a night map as thousands of windows light (MILLIONS AT ONCE); a month calendar flipping while coins drop into a filling jar (A FEW $ / MONTH); the MULTIPLIER crane lifts the gold $1B top floor onto three finished floors while a buyer pushes a wagon of cash bags to the PROFIT crate; a small progress tower in the corner gains a floor per idea', {
    mood: 'light', Component: Recap, beats: Object.values(KR), sfx: [['s82:trousers', 'pop', 0.05], ['s85:rest', 'swish', 0.06]] }),
  makePiece('bw-odds2', 'Alive redraw, s86–s88: Main Street of ten shops where a YEAR calendar counts to 5 as half the shutters slam (ONLY HALF); the three lit survivors get their pictures (trousers, megaphone, coin loop) and customers stream back in; then the $5,000 jar and snipping scissors on a table as a gold $1.2B tower grows out of them, confetti, Sara and you cheering', {
    mood: 'light', Component: Odds2, beats: Object.values(KO), sfx: [['s86:five', 'swish', 0.05], ['s88:billion', 'pop', 0.06]] }),
  makePiece('bw-next', 'Alive redraw, s89–s90: a dark stage — NEXT — a spotlight finds one phone on a pedestal, gold panels and gears unfold into a coin-spitting money machine and a red apple pops on top; then you at the gold tower at sunset, money gears turning, a bell rings and swings as you wave', {
    mood: 'light', Component: Next, beats: Object.values(KN), sfx: [['s89:apple', 'pop', 0.05], ['s90:subscribe', 'pop', 0.05]] }),
]
