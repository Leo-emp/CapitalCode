// ============================================================
// BUB — s59–s91: the pop, the losses, who survived, the lesson (16:9, alive; colours cool to rainy greys then warm back).
// bub-pop (s59–s66): an empty NEXT BUYER chair under a spotlight; a giant bubble with no single pin — instead dozens of
//   tiny leaks; a startup office burning cash (bills fed into a furnace) and a CASH IN box refilled by investors every
//   few months; investors at the door asking "WHEN PROFIT?"; the cheque book snaps shut; SELL slips flutter; the loop
//   wheel turns BACKWARDS (PRICES DOWN → SCARY HEADLINES → SELLERS).
// bub-loss (s67–s73): you in the $10M bakery, a lone buyer offers $1M; nine of ten bills fly out the window, the bread
//   unchanged; the sock puppet in a "CLOSED" box, a 268-day calendar; the NASDAQ board slides 5,049 → 1,114 (−78%),
//   a $100 note shrinks to $22; $5 trillion of share value evaporates as bubbles over a city.
// bub-amazon (s74–s85): a warehouse shop whose price board falls $106 → under $6; a 2000 → 2015 calendar; a "FAD?"
//   sign; the internet cables really did light the world; Amazon trucks and a $202B quarter (to Sept 2026); the Cisco
//   router factory still busy (+55% SALES), a real company with real customers; its price only back in Dec 2025.
// bub-lesson (s86–s91): the bakery one last time — profit doubles to $100K (two crates) but the $10M still needs 100
//   years; a split screen: BUSINESS WON (trophy) / BUYER AT THE TOP LOST (empty wallet); the people who bought near the
//   top carrying the losses; a museum plaque: A GREAT COMPANY CAN BE A TERRIBLE INVESTMENT IF YOU PAY TOO MUCH.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, Laptop, Phone, PriceTag, Board, Plant, Lamp, Pool, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from '../bbw/kit'
import { SoapBubble, Bakery, Jar, Crt, Ticker } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// ------------------------------------------------------------ bub-pop (s59–s66)
const KP = {
  s59: 's59', happens: 's59:happens', next: 's59:next', buyer: 's59:buyer', stops: 's59:stops', showing: 's59:showing',
  s60: 's60', single: 's60:single', pin: 's60:pin', burst: 's60:burst',
  s61: 's61', dotcom: 's61:dotcom', spending: 's61:spending', more: 's61:more', made: 's61:made',
  s62: 's62', needed: 's62:needed', fresh: 's62:fresh', cash: 's62:cash', investors: 's62:investors', months: 's62:months', lights: 's62:lights',
  s63: 's63', two: 's63:two', asking: 's63:asking', question: 's63:question', when: 's63:when', make: 's63:make', profit: 's63:profit',
  s64: 's64', answers: 's64:answers', come: 's64:come', stopped: 's64:stopped', handing: 's64:handing', money: 's64:money', selling: 's64:selling',
  s65: 's65', down: 's65:down', falling: 's65:falling', scary: 's65:scary', headlines: 's65:headlines', scary2: 's65:scary#2', more65: 's65:more', sell: 's65:sell',
  s66: 's66', same: 's66:same', loop: 's66:loop', spinning: 's66:spinning', backwards: 's66:backwards',
}
const Pop: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'chair'], [q.s61 - 4, 'furnace'], [q.s63 - 4, 'door'], [q.s65 - 4, 'reverse']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'chair' && (() => {
        // # a huge bubble over the dot-com street; no single pin — dozens of tiny leaks hiss air out at once
        const leak = on(f, q.s60 + 10, 30)
        return <g>
          <Grad id="pc-sky" top="#3A2A6A" bottom="#C88AB8" />
          {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={480 + rr(k) * 160} width={150} height={600} fill={['#5A4A8A', '#6A4A7A', '#4A4A7A'][k % 3]} stroke={INK} strokeOpacity={0.4} strokeWidth={3} />)}
          <SoapBubble id="pc" x={960} y={400} r={lerp(360, 330, leak)} f={f} label=".COM" lsize={110} />
          {Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2; const x = 960 + Math.cos(a) * 345, y = 400 + Math.sin(a) * 345; return <g key={k} opacity={on(f, q.s60 + 10 + k * 2, 6)}><circle cx={x} cy={y} r={7} fill={INK} />{[0, 1].map((j) => <path key={j} d={`M${x} ${y} l${Math.cos(a) * (30 + j * 20 + (f % 8) * 3)} ${Math.sin(a) * (30 + j * 20 + (f % 8) * 3)}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />)}</g> })}
          <g transform="translate(960 260)" opacity={on(f, q.pin, 8) * (1 - on(f, q.s60 + 20, 8))}><path d="M-200 -40 L100 0" stroke="#C8CCD8" strokeWidth={10} /><circle cx={-210} cy={-42} r={20} fill={C.red} stroke={INK} strokeWidth={4} /><path d="M-260 -110 L60 60 M60 -110 L-260 60" stroke={C.red} strokeWidth={14} strokeLinecap="round" /></g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#3A2A5A" />
          {/* the empty NEXT BUYER chair under a spotlight */}
          <path d="M1600 0 L1440 960 H1760 Z" fill="#FFF4C8" opacity={0.15} />
          <g transform={`translate(1600 ${FL})`}><rect x={-60} y={-160} width={14} height={160} fill={C.wood2} /><rect x={-60} y={-90} width={120} height={16} fill={C.wood} stroke={INK} strokeWidth={4} /><rect x={46} y={-90} width={14} height={90} fill={C.wood2} /><rect x={-60} y={-180} width={120} height={70} rx={6} fill={C.wood} stroke={INK} strokeWidth={4} /><text y={-130} textAnchor="middle" style={BB(28)} fill="#FFFFFF">NEXT BUYER</text></g>
          <Cast who="trA" pose={act(f, [[q.s59, 'lookFar', 'thinking'], [q.stops, 'scratchHead', 'worried'], [q.s60, 'shrug', 'worried']])} at={P(300, FL + 90, 0.82)} f={f} seed={2} />
        </g>
      })()}
      {shot === 'furnace' && (() => {
        // # a startup loft: staff feed bills into a roaring furnace labelled SPENDING; a small till labelled MADE; an investor
        //   truck tips a fresh load of cash into a CASH IN hopper every few months (calendar flips) to keep the lights on
        const loads = Math.floor(span(f, q.fresh, q.lights + 20) * 4)
        return <g>
          <rect width={W} height={H} fill="#3A3048" />
          {Array.from({ length: 6 }, (_, k) => <rect key={k} x={k * 340 + 40} y={60} width={280} height={300} fill="#5A6A9A" stroke={INK} strokeWidth={4} />)}
          {[300, 960, 1620].map((x, k) => <g key={x}><Lamp x={x} y={0} len={60} /><circle cx={x} cy={110} r={50} fill="#FFE8A0" opacity={(f > q.lights && (Math.floor(f / 5) + k) % 7 === 0) ? 0.1 : 0.45} /></g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A2238" />
          <g transform="translate(700 960)"><rect x={-180} y={-400} width={360} height={400} rx={30} fill="#4A4A54" stroke={INK} strokeWidth={6} /><rect x={-120} y={-260} width={240} height={160} rx={20} fill="#2A1A14" /><path d={`M-100 -110 Q0 ${-260 - 20 * Math.sin(f / 3)} 100 -110 Z`} fill="#FF7A2A" /><path d={`M-60 -110 Q0 ${-200 - 14 * Math.sin(f / 2)} 60 -110 Z`} fill={C.sun} /><text y={-330} textAnchor="middle" style={BB(46)} fill="#FFFFFF">SPENDING</text></g>
          {Array.from({ length: 5 }, (_, k) => { const t = ((f - q.spending) / 30 + k / 5) % 1; return f > q.spending && <Bill key={k} x={lerp(380, 640, t)} y={720 - Math.sin(t * Math.PI) * 140} s={0.8} r={t * 200} /> })}
          <g transform="translate(260 800)"><rect x={-90} y={-60} width={180} height={120} rx={10} fill={C.mint} stroke={INK} strokeWidth={5} /><CoinStack x={0} y={40} n={2} /><text y={-20} textAnchor="middle" style={BB(36)} fill={INK} opacity={on(f, q.made, 8)}>MADE</text></g>
          {/* the CASH IN hopper refilled by an investor van */}
          <g transform="translate(1260 960)" opacity={on(f, q.s62, 8)}><path d="M-140 -420 H140 L60 -220 H-60 Z" fill={C.gold} stroke={INK} strokeWidth={6} /><text y={-370} textAnchor="middle" style={BB(40)} fill={INK}>CASH IN</text><rect x={-40} y={-220} width={80} height={220} fill={C.gold2} stroke={INK} strokeWidth={5} />
            {Array.from({ length: loads * 3 }, (_, k) => <Bill key={k} x={-80 + (k % 6) * 30} y={-300 - Math.floor(k / 6) * 16} s={0.5} />)}</g>
          <Calendar x={1700} y={300} top="MONTH" big={['JAN', 'APR', 'JUL', 'OCT', 'JAN'][Math.min(4, loads)]} c={C.coral} s={0.8} />
          <Cast who="investor" pose={act(f, [[q.s62, 'carry', 'smiling'], [q.fresh, 'carryHeavy', 'neutral'], [q.months, 'push', 'neutral']])} at={P(1580, FL + 90, 0.84)} f={f} flip seed={7} />
          {['coder', 'emB'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s61, 'carry', 'neutral'], [q.more + k * 4, 'offer', 'neutral']])} at={P(420 + k * 70, FL + 90, 0.78)} f={f} seed={k + 2} />)}
        </g>
      })()}
      {shot === 'door' && (() => {
        // # 2000: investors at the startup's door asking WHEN WILL YOU MAKE A PROFIT? — no answer; the cheque book snaps shut, SELL slips fly
        const shut = on(f, q.stopped, 10)
        return <g>
          <Grad id="pd-sky" top="#8A9AB8" bottom="#E4E8F0" />
          <rect x={300} y={120} width={900} height={820} fill="#E0D8F0" stroke={INK} strokeWidth={6} />
          <rect x={300} y={120} width={900} height={70} fill={C.lilac} stroke={INK} strokeWidth={5} /><text x={750} y={172} textAnchor="middle" style={BB(50)} fill="#FFFFFF">CLICKS.COM</text>
          <rect x={620} y={500} width={260} height={440} fill={C.teal} stroke={INK} strokeWidth={6} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0D0" />
          <Calendar x={180} y={260} top="YEAR" big="2000" c={C.red} s={0.8} />
          <g transform="translate(1100 330)" opacity={on(f, q.when, 8)}><path d="M-300 -110 H300 V90 H40 L0 150 L-10 90 H-300 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-30} textAnchor="middle" style={BB(56)} fill={INK}>WHEN WILL YOU</text><text y={40} textAnchor="middle" style={BB(56)} fill={C.red} opacity={on(f, q.profit, 6)}>MAKE A PROFIT?</text></g>
          {/* the startup founder at the door: no answer */}
          <Cast who="coder" pose={act(f, [[q.s63, 'idle', 'neutral'], [q.question, 'nervous', 'worried'], [q.answers, 'shrug', 'worried'], [q.selling, 'despair', 'worried']])} at={P(750, FL + 90, 0.86)} f={f} seed={2} />
          {/* the cheque book */}
          <g transform="translate(1420 760)"><g transform={`rotate(${-80 * (1 - shut)} -100 0)`}><rect x={-100} y={-60} width={200} height={120} rx={6} fill="#E8F8E8" stroke={INK} strokeWidth={4} /></g><rect x={-100} y={-60} width={200} height={120} rx={6} fill={C.green2} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" style={BB(30)} fill="#FFFFFF">NEW MONEY</text></g>
          {['investor', 'blInvB', 'investorF'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s63, 'armsCrossed', 'thinking'], [q.asking + k * 4, 'explain', 'thinking'], [q.stopped, 'crossNoA', 'angry', 'crossNoB', 12], [q.selling, 'walkA', 'neutral', 'walkB', 10]])} at={P(1300 + k * 200 + (f > q.selling ? (f - q.selling) * 6 : 0), FL + 90, 0.82)} f={f} flip seed={k + 4} />)}
          {Array.from({ length: 10 }, (_, k) => { const t = on(f, q.selling + k * 3, 30); return <g key={k} transform={`translate(${1400 + k * 50 + t * 200} ${600 - t * 500 + Math.sin(k + f / 10) * 30}) rotate(${t * 180 + k * 20})`} opacity={on(f, q.selling + k * 3, 6) * (1 - t * 0.5)}><rect x={-36} y={-22} width={72} height={44} rx={4} fill={C.paper} stroke={INK} strokeWidth={3} /><text y={8} textAnchor="middle" style={BB(24)} fill={C.red}>SELL</text></g> })}
        </g>
      })()}
      {shot === 'reverse' && (() => {
        // # the fairground loop again, lights going red, turning BACKWARDS: PRICES DOWN → SCARY HEADLINES → MORE SELLERS
        const ang = -((f - q.s65) * (1 + 2 * on(f, q.s66, 20))) % 360
        const lit = [on(f, q.down, 8), on(f, q.scary, 8), on(f, q.sell, 8)]
        return <g>
          <Grad id="pr-sky" top="#1A1426" bottom="#5A2A3A" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A1A24" />
          <g transform="translate(860 520)">
            <path d="M-260 440 L0 0 L260 440" stroke="#8A6A7A" strokeWidth={20} fill="none" />
            <g transform={`rotate(${ang})`}><circle r={340} fill="none" stroke="#8A6A7A" strokeWidth={14} />{Array.from({ length: 12 }, (_, k) => <path key={k} d="M0 0 L0 -340" stroke="#8A6A7A" strokeWidth={6} transform={`rotate(${k * 30})`} />)}{Array.from({ length: 24 }, (_, k) => <circle key={k} cx={Math.cos(k / 24 * Math.PI * 2) * 340} cy={Math.sin(k / 24 * Math.PI * 2) * 340} r={8} fill={(k + Math.floor(f / 5)) % 3 ? '#FF5A4A' : '#6A2A2A'} />)}</g>
            {[0, 1, 2].map((k) => { const a = (ang + k * 120 - 90) * Math.PI / 180; const x = Math.cos(a) * 340, y = Math.sin(a) * 340; return <g key={k} transform={`translate(${x} ${y + 60})`}>
              <path d="M0 -60 V-10" stroke={INK} strokeWidth={4} /><rect x={-130} y={-10} width={260} height={140} rx={20} fill={lit[k] > 0.5 ? C.red : '#5A3A4A'} stroke={INK} strokeWidth={5} />
              <text y={40} textAnchor="middle" style={BB(32)} fill="#FFFFFF">{['PRICES DOWN', 'SCARY HEADLINES', 'MORE SELLERS'][k]}</text>
              {k === 0 && <path d="M-50 70 L-10 100 L20 84 L60 120" stroke="#FFFFFF" strokeWidth={8} fill="none" />}
            </g> })}
          </g>
          <g transform="translate(1540 560) rotate(5)" opacity={on(f, q.headlines, 8)}><rect x={-180} y={-120} width={360} height={240} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={-56} textAnchor="middle" style={BB(50)} fill={C.red}>DOT-COM CRASH!</text>{[0, 1, 2, 3].map((k) => <path key={k} d={`M-150 ${-10 + k * 28} H150`} stroke={C.grey} strokeWidth={6} />)}</g>
          <Board x={360} y={140} w={560} h={80} c={C.paper} o={on(f, q.backwards, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.red}>THE LOOP, BACKWARDS</text></Board>
          {Array.from({ length: 6 }, (_, k) => <Mini key={k} x={lerp(600, 2100 + k * 80, clamp01(span(f, q.more65, q.s66 + 40) * 1.3 - k * 0.06))} y={FL + 60} s={2.2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 8} />)}
          <Cast who="nwB" pose={act(f, [[q.s65, 'holdUp', 'worried'], [q.scary, 'shock', 'shocked']])} at={P(1760, FL + 90, 0.78)} f={f} flip seed={3} />
        </g>
      })()}
      <WGrade id="pp" tint="#8A9AFF" tintO={0.05} vig={0.4} />
      <Flash f={f} at={q.s61 - 4} /><Flash f={f} at={q.s63 - 4} /><Flash f={f} at={q.s65 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-loss (s67–s73)
const KL = {
  s67: 's67', bakery: 's67:bakery', buyer: 's67:buyer', paid: 's67:paid', ten: 's67:ten', next: 's67:next', never: 's67:never', comes: 's67:comes',
  s68: 's68', best: 's68:best', offer: 's68:offer', old: 's68:old', one: 's68:one#2', million: 's68:million', twenty: 's68:twenty', years: 's68:years',
  s69: 's69', lost: 's69:lost', nine: 's69:nine', ten69: 's69:ten', paid69: 's69:paid', bakery69: 's69:bakery', sell: 's69:sell', loaf: 's69:loaf', less: 's69:less',
  s70: 's70', petscom: 's70:petscom', shut: 's70:shut', november: 's70:november', two: 's70:two', sixtyeight: 's70:sixtyeight', days: 's70:days', sale: 's70:sale',
  s71: 's71', october: 's71:october', nasdaq: 's71:nasdaq', fallen: 's71:fallen', one71: 's71:one', fourteen: 's71:fourteen', points: 's71:points',
  s72: 's72', drop: 's72:drop', seventyeight: 's72:seventyeight', percent: 's72:percent', hundred: 's72:hundred', invested: 's72:invested', top: 's72:top', twentytwo: 's72:twentytwo', left: 's72:left',
  s73: 's73', roughly: 's73:roughly', five: 's73:five', trillion: 's73:trillion', share: 's73:share', value: 's73:value', disappeared: 's73:disappeared',
}
const Loss: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'bakery'], [q.s70 - 4, 'closed'], [q.s71 - 4, 'board'], [q.s73 - 4, 'city']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'bakery' && (() => {
        // # you inside the $10M bakery; the queue is gone; one old buyer offers $1M; 9 of every 10 bills flap out the window
        const fly = span(f, q.nine, q.loaf)
        return <g>
          <rect width={W} height={H} fill="#E8DCD0" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 170} 0 V${H}`} stroke="#DDCFC0" strokeWidth={40} />)}
          <Window id="lb-w" x={1300} y={140} w={460} h={360} />
          {[0, 1, 2].map((r) => <g key={r}><rect x={160} y={300 + r * 150} width={640} height={14} fill={C.wood2} />{Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={210 + k * 105} cy={286 + r * 150} rx={40} ry={22} fill="#E8A65A" stroke={INK} strokeWidth={3} />)}</g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8906A" />
          {/* ten bills on the counter; nine fly to the window */}
          <rect x={860} y={720} width={420} height={40} fill={C.wood} stroke={INK} strokeWidth={5} />
          {Array.from({ length: 10 }, (_, k) => { const t = k < 9 ? clamp01(fly * 1.4 - k * 0.05) : 0; return <Bill key={k} x={lerp(900 + (k % 5) * 80, 1530, t)} y={lerp(700 - Math.floor(k / 5) * 30, 320, t) - Math.sin(t * Math.PI) * 160} s={0.8} r={t * 300} o={1 - (t > 0.95 ? 1 : 0)} /> })}
          <g transform="translate(1100 560)" opacity={on(f, q.offer, 8)}><rect x={-140} y={-60} width={280} height={120} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={-14} textAnchor="middle" style={BB(34)} fill={INK}>BEST OFFER</text><text y={44} textAnchor="middle" style={BB(60)} fill={C.red}>$1M</text></g>
          <Board x={480} y={140} w={420} h={90} c={C.navy} o={on(f, q.paid, 8)}><text x={0} y={32} textAnchor="middle" style={BB(60)} fill={C.gold}>YOU PAID $10M</text></Board>
          <Cast who="hero" pose={act(f, [[q.s67, 'idle', 'neutral'], [q.never, 'lookFar', 'worried'], [q.s68, 'read', 'worried'], [q.s69, 'despair', 'worried'], [q.loaf, 'shrug', 'worried']])} at={P(700, FL + 90, 0.88)} f={f} />
          <Cast who="rtRetired" pose={act(f, [[q.s68, 'offer', 'neutral']])} at={P(1500, FL + 90, 0.82)} f={f} flip seed={6} o={on(f, q.best - 6, 8)} />
        </g>
      })()}
      {shot === 'closed' && (() => {
        // # a shuttered pet-supply warehouse; the sock puppet slumped in a cardboard box; 268 days stamped on a calendar strip
        const days = Math.round(lerp(0, 268, span(f, q.two, q.days + 10)))
        return <g>
          <Grad id="lc-sky" top="#7A8090" bottom="#C8CCD4" />
          {Array.from({ length: 40 }, (_, k) => <path key={k} d={`M${(k * 53 + f * 5) % W} ${(k * 71 + f * 8) % 900} l-12 28`} stroke="#6A7A9A" strokeWidth={3} opacity={0.5} />)}
          <rect x={260} y={300} width={1400} height={640} fill="#8A8A9A" stroke={INK} strokeWidth={6} /><rect x={260} y={300} width={1400} height={80} fill="#6A6A7A" stroke={INK} strokeWidth={5} /><text x={960} y={360} textAnchor="middle" style={BB(56)} fill="#D8D8E0">PETS.COM</text>
          <rect x={420} y={460} width={1080} height={480} fill="#9AA0AE" stroke={INK} strokeWidth={5} />{Array.from({ length: 16 }, (_, k) => <path key={k} d={`M420 ${490 + k * 28} H1500`} stroke="#7A8090" strokeWidth={4} />)}
          <g transform="translate(960 640) rotate(-6)" opacity={on(f, q.shut, 8)}><rect x={-200} y={-60} width={400} height={120} rx={12} fill={C.paper} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(90)} fill={C.red}>CLOSED</text></g>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#6A6E78" />
          {/* the cardboard box with the slumped sock puppet */}
          <g transform="translate(1600 940)"><path d="M-120 0 V-160 H120 V0 Z" fill="#C8A06A" stroke={INK} strokeWidth={5} /><path d="M-120 -160 L-160 -200 M120 -160 L160 -200" stroke={INK} strokeWidth={5} /><path d="M-40 -150 Q-50 -240 0 -250 Q60 -250 60 -200 Q60 -170 30 -160" fill="#E8E8EC" stroke={INK} strokeWidth={5} /><path d="M-10 -215 h14 M24 -215 h14" stroke={INK} strokeWidth={6} /></g>
          <Calendar x={260} y={240} top="NOVEMBER" big="2000" c={C.grey} s={0.8} />
          <Board x={960} y={150} w={520} h={120} c="#1E2230" o={on(f, q.two, 8)}><text x={0} y={-6} textAnchor="middle" style={BB(80)} fill={C.gold}>{days} DAYS</text><text x={0} y={46} textAnchor="middle" style={BB(30)} fill="#9AEAD4">AFTER ITS SHARES WENT ON SALE</text></Board>
          <Cast who="emB" pose={act(f, [[q.s70, 'carryHeavy', 'worried'], [q.sale, 'slump', 'worried']])} at={P(420, FL + 90, 0.8)} f={f} seed={4} />
        </g>
      })()}
      {shot === 'board' && (() => {
        // # Oct 2002: the NASDAQ scoreboard slides 5,049 → 1,114; a $100 note shrinks to a $22 scrap
        const v = Math.round(lerp(5049, 1114, span(f, q.fallen, q.points)))
        const shrink = span(f, q.hundred, q.left)
        return <g>
          <rect width={W} height={H} fill="#141830" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={200 + rr(k) * 200} width={180} height={900} fill="#22284A" stroke="#3A4A7A" strokeWidth={3} />)}
          <rect x={300} y={120} width={1320} height={460} rx={20} fill="#0A0E1E" stroke="#FF6A5A" strokeWidth={8} />
          <text x={960} y={230} textAnchor="middle" style={BB(80, 8)} fill="#FF9A8A">NASDAQ</text>
          <text x={960} y={480} textAnchor="middle" style={BB(220)} fill="#FF6A5A">{v.toLocaleString('en-US')}</text>
          <Calendar x={200} y={260} top="OCTOBER" big="2002" c={C.red} s={0.8} />
          <g transform="translate(1660 520) rotate(8)" opacity={on(f, q.seventyeight, 8)}><circle r={120} fill={C.red} stroke={INK} strokeWidth={8} /><text y={36} textAnchor="middle" style={BB(100)} fill="#FFFFFF">−78%</text></g>
          {/* the shrinking $100 note */}
          <g transform="translate(760 820)" opacity={on(f, q.hundred - 6, 8)}><g transform={`scale(${lerp(1, 0.22, shrink) * 1.6} 1.6)`}><rect x={-160} y={-60} width={320} height={120} rx={8} fill="#9AD8A0" stroke={INK} strokeWidth={4} /><circle r={36} fill="#7AC88A" stroke={INK} strokeWidth={3} /></g><text y={20} x={lerp(0, -20, shrink)} textAnchor="middle" style={BB(70)} fill={INK}>${Math.round(lerp(100, 22, shrink))}</text></g>
          <text x={1220} y={850} textAnchor="middle" style={BB(56)} fill="#FFFFFF" opacity={on(f, q.left, 8)}>LEFT FROM EVERY $100</text>
          <Cast who="trB" pose={act(f, [[q.s71, 'shock', 'shocked'], [q.s72, 'despair', 'worried'], [q.left, 'slump', 'worried']])} at={P(1760, 1080, 0.76)} f={f} flip seed={4} />
        </g>
      })()}
      {shot === 'city' && (() => {
        // # over a skyline, hundreds of bubbles carrying $ pop one after another — $5 TRILLION disappears
        const t = span(f, q.five, q.disappeared + 20)
        return <g>
          <Grad id="lcy-sky" top="#4A5A8A" bottom="#E8C8B8" />
          {Array.from({ length: 16 }, (_, k) => <rect key={k} x={k * 125} y={540 + rr(k + 3) * 200} width={110} height={600} fill={['#6A7AA8', '#7A6A98', '#5A6A88'][k % 3]} stroke={INK} strokeOpacity={0.3} strokeWidth={3} />)}
          {Array.from({ length: 34 }, (_, k) => { const x = 80 + (k * 211) % 1760, y = 140 + (k * 97) % 360; const b = clamp01((t - rr(k) * 0.8) * 6); return <SoapBubble key={k} id={`lcy${k}`} x={x} y={y + Math.sin(f / 20 + k) * 10} r={34 + rr(k + 9) * 26} f={f} burst={b} label="$" lsize={30} o={b >= 1 ? 0 : 1} /> })}
          <Board x={960} y={720} w={720} h={140} c="#1E2230" o={on(f, q.trillion, 8)}><text x={0} y={-10} textAnchor="middle" style={BB(90)} fill={C.gold}>~$5 TRILLION</text><text x={0} y={52} textAnchor="middle" style={BB(40)} fill="#9AEAD4">OF SHARE VALUE · GONE</text></Board>
        </g>
      })()}
      <WGrade id="ls" tint="#8A9AFF" tintO={0.06} vig={0.42} />
      <Flash f={f} at={q.s70 - 4} /><Flash f={f} at={q.s71 - 4} /><Flash f={f} at={q.s73 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-amazon (s74–s85)
const KA = {
  s74: 's74', wasn: "s74:wasn't", silly: 's74:silly', companies: 's74:companies', fell: 's74:fell',
  s75: 's75', amazons: "s75:amazon's", dropped: 's75:dropped', six: 's75:six', under: 's75:under', six2: 's75:six#2',
  s76: 's76', nine: 's76:nine', gone: 's76:gone', change: 's76:change', shopping: 's76:shopping', forever: 's76:forever',
  s77: 's77', nasdaq: 's77:nasdaq', back: 's77:back', record: 's77:record', april: 's77:april', fifteen: 's77:fifteen#2', later: 's77:later',
  s78: 's78', internet: 's78:internet', fad: 's78:fad', right: 's78:right',
  s79: 's79', real: 's79:real', worth: 's79:worth', prices: 's79:prices', yet: 's79:yet',
  s80: 's80', amazon: 's80:amazon', survived: 's80:survived', growing: 's80:growing',
  s81: 's81', three: 's81:three', september: 's81:september', sold: 's81:sold', billion: 's81:billion', goods: 's81:goods', services: 's81:services',
  s82: 's82', cisco: 's82:cisco', business: 's82:business', growing82: 's82:growing', story: 's82:story', useful: 's82:useful',
  s83: 's83', july: 's83:july', sales: 's83:sales', fiftyfive: 's83:fiftyfive', percent: 's83:percent', before: 's83:before',
  s84: 's84', real84: 's84:real', products: 's84:products', customers: 's84:customers',
  s85: 's85', yet85: 's85:yet', share: 's85:share', close: 's85:close', record85: 's85:record', december: 's85:december', twentyfive: 's85:twentyfive',
}
const Amazon: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KA)
  const shot = cut(f, [[0, 'price'], [q.s77 - 4, 'years'], [q.s78 - 4, 'fad'], [q.s80 - 4, 'trucks'], [q.s82 - 4, 'factory'], [q.s85 - 4, 'cisco']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'price' && (() => {
        // # a bookshop-warehouse with an online cart sign; its price board falls $106 → under $6 — 9 of 10 dollars gone
        const p = lerp(106, 5.5, span(f, q.dropped, q.under + 20))
        return <g>
          <Grad id="ap-sky" top="#8A9AB8" bottom="#E8ECF4" />
          <rect x={160} y={300} width={1100} height={640} fill="#E8D8C0" stroke={INK} strokeWidth={6} /><rect x={160} y={300} width={1100} height={80} fill="#F2A23A" stroke={INK} strokeWidth={5} /><text x={710} y={360} textAnchor="middle" style={BB(56, 4)} fill={INK}>AMAZON · BOOKS ONLINE</text>
          {Array.from({ length: 3 }, (_, r) => <g key={r}><rect x={220} y={480 + r * 150} width={980} height={14} fill={C.wood2} />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={230 + k * 68} y={400 + r * 150} width={50} height={80} fill={MINI_C[(k + r) % 8]} stroke={INK} strokeWidth={2} />)}</g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8B8C4" />
          <Board x={1560} y={360} w={460} h={240} c="#0A0E1E"><text x={0} y={-60} textAnchor="middle" style={BB(40)} fill="#CFE6FF">SHARE PRICE</text><text x={0} y={60} textAnchor="middle" style={BB(140)} fill={p > 60 ? C.green : C.red}>${p < 6 ? '<6' : Math.round(p)}</text></Board>
          <g transform="translate(1560 700)" opacity={on(f, q.nine, 8)}>{Array.from({ length: 10 }, (_, k) => <Bill key={k} x={-200 + k * 44} y={0} s={0.5} o={k === 0 ? 1 : 1 - on(f, q.gone, 10)} />)}<text y={90} textAnchor="middle" style={BB(46)} fill={C.red}>9 OF EVERY 10 $ GONE</text></g>
          <Cast who="lyRegular" pose={act(f, [[q.s74, 'read', 'neutral'], [q.fell, 'shock', 'shocked'], [q.s76, 'despair', 'worried'], [q.forever, 'shrug', 'thinking']])} at={P(1100, FL + 90, 0.84)} f={f} flip seed={3} />
        </g>
      })()}
      {shot === 'years' && (() => {
        // # a wall calendar tears off year after year 2000 → 2015 until the NASDAQ board finally re-lights its record
        const y = Math.round(lerp(2000, 2015, span(f, q.back, q.fifteen)))
        return <g>
          <rect width={W} height={H} fill="#EEF2FA" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#DFE6F2" strokeWidth={4} />)}
          <Calendar x={620} y={500} top="APRIL" big={`${y}`} c={C.blue} s={2.2} />
          {Array.from({ length: Math.min(15, y - 2000) }, (_, k) => <g key={k} transform={`translate(${400 + k * 30} ${880 + (k % 3) * 20}) rotate(${(rr(k) - 0.5) * 60})`}><rect x={-50} y={-40} width={100} height={80} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><rect x={-50} y={-40} width={100} height={20} fill={C.blue} /></g>)}
          <Board x={1380} y={420} w={600} h={260} c="#0A0E1E"><text x={0} y={-60} textAnchor="middle" style={BB(56)} fill="#6AE0FF">NASDAQ</text><text x={0} y={70} textAnchor="middle" style={BB(110)} fill={y >= 2015 ? C.gold : '#4A5A7A'}>{y >= 2015 ? 'RECORD AGAIN' : 'STILL BELOW'}</text></Board>
          <Board x={1380} y={700} w={420} h={80} c={C.paper} o={on(f, q.later, 8)}><text x={0} y={28} textAnchor="middle" style={BB(60)} fill={C.red}>15 YEARS LATER</text></Board>
        </g>
      })()}
      {shot === 'fad' && (() => {
        // # a grumpy man holds a "JUST A FAD!" sign; it gets a big red X while a globe of cables keeps lighting up behind him
        return <g>
          <rect width={W} height={H} fill="#1A1E36" />
          <g transform="translate(1260 480)"><circle r={300} fill="#2E6AC8" stroke={INK} strokeWidth={8} /><path d="M-200 -140 q70 -50 140 0 q50 70 -40 130 q-80 20 -100 -130 Z M80 -70 q100 -50 160 50 q-20 110 -140 90 Z" fill="#5AC878" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2 + f / 80; return <g key={k}><path d={`M0 0 L${Math.cos(a) * 400} ${Math.sin(a) * 400}`} stroke="#6AE0FF" strokeWidth={4} opacity={on(f, q.real + k, 6)} /><circle cx={Math.cos(a) * 400} cy={Math.sin(a) * 400} r={16} fill="#FFF0A0" stroke={INK} strokeWidth={3} opacity={on(f, q.real + k, 6)} /></g> })}</g>
          <g transform="translate(420 380) rotate(-6)"><rect x={-200} y={-80} width={400} height={160} rx={12} fill={C.paper} stroke={INK} strokeWidth={6} /><text y={26} textAnchor="middle" style={BB(80)} fill={INK}>JUST A FAD!</text>
            <path d={`M-200 -80 L${-200 + 400 * on(f, q.s79, 10)} ${-80 + 160 * on(f, q.s79, 10)} M200 -80 L${200 - 400 * on(f, q.s79 + 6, 10)} ${-80 + 160 * on(f, q.s79 + 6, 10)}`} stroke={C.red} strokeWidth={16} strokeLinecap="round" /></g>
          <g transform="translate(420 700)" opacity={on(f, q.worth, 8)}><rect x={-240} y={-50} width={480} height={100} rx={12} fill={C.gold} stroke={INK} strokeWidth={5} /><text y={20} textAnchor="middle" style={BB(50)} fill={INK}>REAL · JUST NOT WORTH THAT YET</text></g>
          <Cast who="rtRetired" pose={act(f, [[q.s78, 'holdUp', 'angry'], [q.right, 'confident', 'smug'], [q.s79, 'shock', 'shocked'], [q.yet, 'scratchHead', 'thinking']])} at={P(420, 1060, 0.82)} f={f} seed={6} />
        </g>
      })()}
      {shot === 'trucks' && (() => {
        // # Amazon survived: a road of delivery vans and parcels on doorsteps; a board for the 3 months to Sept 2026: ~$202B
        const v = Math.round(lerp(0, 202, span(f, q.sold, q.billion + 10)))
        return <g>
          <Grad id="at-sky" top="#86CCFF" bottom="#FFF4E0" />
          {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(${120 + k * 250} 560)`}><rect x={-90} y={-160} width={180} height={160} fill={['#F0D0C0', '#D8E0F0', '#E0F0D8'][k % 3]} stroke={INK} strokeWidth={4} /><path d="M-100 -160 L0 -230 L100 -160 Z" fill={[C.coral, C.blue, C.teal][k % 3]} stroke={INK} strokeWidth={4} /><rect x={-20} y={-70} width={40} height={70} fill={C.wood2} />{on(f, q.goods + k * 3, 8) > 0.5 && <rect x={30} y={-36} width={40} height={36} fill="#C8A06A" stroke={INK} strokeWidth={3} />}</g>)}
          <rect x={0} y={600} width={W} height={H - 600} fill="#8A8A94" /><path d="M0 800 H1920" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="60 40" />
          {Array.from({ length: 4 }, (_, k) => { const x = ((f - q.s80) * 6 + k * 520) % 2400 - 240; return <g key={k} transform={`translate(${x} ${740 + (k % 2) * 110})`}><rect x={-130} y={-110} width={200} height={110} rx={8} fill="#2E3A54" stroke={INK} strokeWidth={5} /><rect x={70} y={-80} width={70} height={80} rx={8} fill="#2E3A54" stroke={INK} strokeWidth={5} /><path d="M-90 -50 Q-30 -20 30 -50" stroke="#F2A23A" strokeWidth={8} fill="none" /><circle cx={-80} cy={0} r={22} fill={INK} /><circle cx={90} cy={0} r={22} fill={INK} /></g> })}
          <Board x={1420} y={170} w={720} h={200} c="#0A0E1E" o={on(f, q.s81, 8)}><text x={0} y={-40} textAnchor="middle" style={BB(40)} fill="#CFE6FF">3 MONTHS TO SEPTEMBER 2026 · SALES</text><text x={0} y={70} textAnchor="middle" style={BB(120)} fill={C.gold}>${v}B</text></Board>
          <Cast who="ubDriver" pose={act(f, [[q.s80, 'carry', 'smiling'], [q.survived, 'thumbsUp', 'smiling'], [q.goods, 'offer', 'smiling']])} at={P(300, 1060, 0.82)} f={f} seed={3} />
        </g>
      })()}
      {shot === 'factory' && (() => {
        // # Cisco's router factory still humming: a conveyor of blue boxes out to trucks; SALES +55% board; real customers loading
        return <g>
          <rect width={W} height={H} fill="#DCE4F0" />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={k * 260} y={0} width={20} height={H} fill="#C8D4E4" />)}
          <rect x={0} y={700} width={W} height={60} fill="#5A6A88" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(k * 140 + (f * 4) % 140)} cy={760} r={16} fill="#3A4A68" />)}
          {Array.from({ length: 10 }, (_, k) => <g key={k} transform={`translate(${((f - q.s82) * 4 + k * 200) % 2100 - 100} 640)`}><rect x={-70} y={-60} width={140} height={60} rx={6} fill={C.blue} stroke={INK} strokeWidth={4} />{[0, 1, 2].map((l) => <circle key={l} cx={-40 + l * 26} cy={-30} r={6} fill="#5AE08A" />)}</g>)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C0CC" />
          <Board x={480} y={250} w={620} h={220} c="#0A0E1E" o={on(f, q.s83, 8)}><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#CFE6FF">CISCO · YEAR TO JULY 2000 · SALES</text><text x={0} y={70} textAnchor="middle" style={BB(140)} fill={C.green}>+55%</text></Board>
          <g transform="translate(1460 260)" opacity={on(f, q.s84, 8)}>{[['REAL PRODUCTS', q.products], ['REAL CUSTOMERS', q.customers]].map(([t, at], k) => <g key={t as string} transform={`translate(0 ${k * 110}) scale(${pop(f, at as number)})`}><rect x={-230} y={-44} width={460} height={88} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(52)} fill={C.green2}>✓ {t}</text></g>)}</g>
          {['ikLabA', 'ikWorker', 'bbPacker'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s82, k === 1 ? 'carry' : 'type', 'smiling'], [q.real84 + k * 4, k === 1 ? 'carryHeavy' : 'thumbsUp', 'smiling']])} at={P(300 + k * 620, FL + 90, 0.78)} f={f} seed={k + 2} />)}
        </g>
      })()}
      {shot === 'cisco' && (() => {
        // # yet its price: a long chart flat under the 2000 record line until a tiny tick crosses it in December 2025
        const t = span(f, q.close, q.twentyfive + 10)
        return <g>
          <rect width={W} height={H} fill="#EEF2FA" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#DFE6F2" strokeWidth={4} />)}
          <path d="M200 260 H1760" stroke={C.red} strokeWidth={6} strokeDasharray="20 14" /><text x={210} y={240} style={BB(40)} fill={C.red}>2000 RECORD</text>
          <path d={`M200 300 L320 760 ${Array.from({ length: 24 }, (_, k) => `L${340 + k * 60 * t} ${720 - k * 18 * t + Math.sin(k * 1.7) * 40 * t}`).join(' ')}`} fill="none" stroke={C.blue} strokeWidth={10} strokeLinejoin="round" />
          {t > 0.95 && <g transform={`translate(${340 + 23 * 60} 250)`}><circle r={20} fill={C.gold} stroke={INK} strokeWidth={4} /><Burst f={f} at={q.twentyfive} x={0} y={0} r={90} /></g>}
          <Calendar x={1700} y={600} top="DECEMBER" big={t > 0.95 ? '2025' : `${Math.round(lerp(2000, 2025, t))}`} c={C.blue} s={1} />
          <Cast who="lyAnalyst" pose={act(f, [[q.s85, 'point', 'thinking'], [q.record85, 'scratchHead', 'thinking'], [q.twentyfive, 'shock', 'shocked']])} at={P(200, 1060, 0.78)} f={f} seed={2} />
        </g>
      })()}
      <WGrade id="am" tint="#FFB86B" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s77 - 4} /><Flash f={f} at={q.s78 - 4} /><Flash f={f} at={q.s80 - 4} /><Flash f={f} at={q.s82 - 4} /><Flash f={f} at={q.s85 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-lesson (s86–s91)
const KS = {
  s86: 's86', why: 's86:why', bakery: 's86:bakery', last: 's86:last', time: 's86:time',
  s87: 's87', paid: 's87:paid', ten: 's87:ten', profit: 's87:profit', doubled: 's87:doubled', hundred: 's87:hundred', year: 's87:year',
  s88: 's88', great: 's88:great', news: 's88:news', still: 's88:still', hundred88: 's88:hundred', years: 's88:years', earn: 's88:earn', paid88: 's88:paid',
  s89: 's89', business: 's89:business', won: 's89:won', buyer: 's89:buyer', top: 's89:top', lost: 's89:lost',
  s90: 's90', losses: 's90:losses', landed: 's90:landed', bust: 's90:bust', people: 's90:people', bought: 's90:bought', near: 's90:near', top90: 's90:top',
  s91: 's91', biggest: 's91:biggest', lesson: 's91:lesson', great91: 's91:great', company: 's91:company', terrible: 's91:terrible', investment: 's91:investment', pay: 's91:pay', much: 's91:much',
}
const Lesson: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KS)
  const shot = cut(f, [[0, 'double'], [q.s89 - 4, 'split'], [q.s90 - 4, 'top'], [q.s91 - 4, 'museum']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'double' && (() => {
        // # the bakery has a great year: two profit crates ($100K) — but the $10M price still needs a 100-jar shelf
        const n = Math.round(lerp(0, 100, span(f, q.still, q.paid88 + 10)))
        return <g>
          <Grad id="sd-sky" top="#86CCFF" bottom="#FFF0D8" />
          <Bakery x={460} y={FL} s={0.8} f={f} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          {[0, 1].map((k) => <g key={k} transform={`translate(${860 + k * 200} ${FL})`} opacity={k ? on(f, q.doubled, 10) : 1}><rect x={-90} y={-100} width={180} height={100} fill={C.wood} stroke={INK} strokeWidth={5} /><text y={-38} textAnchor="middle" style={BB(40)} fill="#FFFFFF">$50K</text></g>)}
          <PriceTag x={960} y={FL - 200} text={f < q.doubled ? '$50K / YR' : '$100K / YR'} c={C.mint} s={0.9} />
          <Burst f={f} at={q.doubled} x={1060} y={FL - 120} r={120} />
          {Array.from({ length: n }, (_, k) => <Jar key={k} x={1260 + (k % 10) * 62} y={200 + Math.floor(k / 10) * 72} s={0.32} n={8} />)}
          <Board x={1560} y={110} w={520} h={90} c="#1E2230" o={on(f, q.still, 8)}><text x={0} y={32} textAnchor="middle" style={BB(56)} fill={C.gold}>$10M ÷ $100K = {n} YRS</text></Board>
          <Cast who="hero" pose={act(f, [[q.s86, 'present', 'smiling'], [q.doubled, 'celebrate', 'smiling'], [q.s88, 'thumbsUp', 'smiling'], [q.still, 'scratchHead', 'thinking'], [q.years, 'facepalm', 'worried']])} at={P(1100, FL + 100, 0.82)} f={f} flip />
        </g>
      })()}
      {shot === 'split' && (() => {
        // # split screen: the BUSINESS WON (trophy, queue at the bakery) | the BUYER AT THE TOP LOST (empty wallet in the rain)
        return <g>
          <Grad id="ss-l" top="#FFE08A" bottom="#FFF4D8" />
          <rect x={960} y={0} width={960} height={H} fill="#8A92A6" />
          {Array.from({ length: 30 }, (_, k) => <path key={k} d={`M${960 + (k * 53 + f * 5) % 960} ${(k * 71 + f * 8) % 900} l-12 28`} stroke="#5A6A8A" strokeWidth={3} opacity={0.6} />)}
          <line x1={960} y1={0} x2={960} y2={H} stroke={INK} strokeWidth={8} />
          <Bakery x={420} y={FL} s={0.6} f={f} />
          <g transform={`translate(720 ${520 - 20 * on(f, q.won, 10)}) scale(${pop(f, q.won)})`}><path d="M-60 -80 H60 V-20 Q60 40 0 40 Q-60 40 -60 -20 Z" fill={C.gold} stroke={INK} strokeWidth={6} /><rect x={-14} y={40} width={28} height={40} fill={C.gold2} /><rect x={-50} y={80} width={100} height={24} fill={C.gold2} stroke={INK} strokeWidth={4} /></g>
          <text x={480} y={140} textAnchor="middle" style={BB(80)} fill={C.green2} opacity={on(f, q.won, 8)}>BUSINESS WON</text>
          <text x={1440} y={140} textAnchor="middle" style={BB(70)} fill="#FFFFFF" opacity={on(f, q.lost, 8)}>BUYER AT THE TOP LOST</text>
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0B0" />
          <Cast who="stChef" pose={act(f, [[q.s89, 'celebrate', 'smiling']])} at={P(220, FL + 90, 0.8)} f={f} seed={2} />
          <Cast who="investorF" pose={act(f, [[q.s89, 'idle', 'neutral'], [q.lost, 'emptyPockets', 'worried']])} at={P(1440, FL + 90, 0.86)} f={f} seed={4} />
        </g>
      })()}
      {shot === 'top' && (() => {
        // # a mountain of shares: the climbers who bought near the summit carry heavy rock sacks labelled LOSS down the slope
        return <g>
          <Grad id="st-sky" top="#7A8AA8" bottom="#E8E0D8" />
          <path d="M0 1000 L760 180 L1100 420 L1920 1000 Z" fill="#B8A8C8" stroke={INK} strokeWidth={6} />
          <path d="M680 270 L760 180 L840 270 Z" fill="#FFFFFF" />
          <g transform="translate(760 150)"><rect x={0} y={-80} width={6} height={80} fill={INK} /><path d="M6 -80 h70 l-14 20 l14 20 h-70 Z" fill={C.red} stroke={INK} strokeWidth={3} /><text x={40} y={-56} textAnchor="middle" style={BB(18)} fill="#FFFFFF">TOP</text></g>
          {/* the bust companies' tombstones at the foot */}
          {['WEBVAN', 'PETS', 'BOO'].map((t, k) => <g key={t} transform={`translate(${240 + k * 170} 960)`} opacity={on(f, q.bust + k * 3, 8)}><path d="M-60 0 V-110 Q-60 -150 0 -150 Q60 -150 60 -110 V0 Z" fill="#9AA0AE" stroke={INK} strokeWidth={4} /><text y={-70} textAnchor="middle" style={BB(28)} fill={INK}>{t}</text></g>)}
          {[0, 1, 2].map((k) => <g key={k}><Cast who={['plDad', 'plMum', 'rtStudent'][k]} pose={act(f, [[q.s90, 'carryHeavy', 'worried'], [q.near, 'slump', 'worried']])} at={P(880 + k * 170, 360 + k * 110, 0.62)} f={f} flip seed={k + 3} />
            <g transform={`translate(${880 + k * 170 - 50} ${360 + k * 110 - 230})`} opacity={on(f, q.people, 8)}><ellipse rx={60} ry={44} fill="#7A6A5A" stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" style={BB(28)} fill="#FFFFFF">LOSS</text></g></g>)}
          <Board x={1500} y={160} w={560} h={80} c={C.paper} o={on(f, q.bought, 8)}><text x={0} y={28} textAnchor="middle" style={BB(50)} fill={C.red}>BOUGHT NEAR THE TOP</text></Board>
        </g>
      })()}
      {shot === 'museum' && (() => {
        // # a museum hall: a glass case holds a golden company trophy with a huge price tag; a brass plaque reads the lesson
        return <g>
          <rect width={W} height={H} fill="#3A2E28" />
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={k * 420 + 40} y={0} width={80} height={H} fill="#4A3A30" />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#5A3A2A" />
          <path d="M960 0 L700 900 H1220 Z" fill="#FFF4C8" opacity={0.12} />
          <g transform="translate(960 900)"><rect x={-200} y={-160} width={400} height={160} fill={C.wood} stroke={INK} strokeWidth={6} /><rect x={-180} y={-560} width={360} height={400} fill="#DFF4FF" fillOpacity={0.35} stroke={INK} strokeWidth={5} />
            <g transform="translate(0 -300)"><path d="M-70 -90 H70 V-20 Q70 50 0 50 Q-70 50 -70 -20 Z" fill={C.gold} stroke={INK} strokeWidth={6} /><rect x={-16} y={50} width={32} height={40} fill={C.gold2} /><rect x={-56} y={90} width={112} height={26} fill={C.gold2} stroke={INK} strokeWidth={4} /><text y={-20} textAnchor="middle" style={BB(30)} fill={INK} opacity={on(f, q.great91, 8)}>GREAT CO.</text></g>
            <g transform={`translate(160 -420) rotate(14) scale(${lerp(0.6, 1.4, on(f, q.much, 14))})`} opacity={on(f, q.pay, 8)}><rect x={-70} y={-30} width={140} height={60} rx={6} fill={C.red} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(36)} fill="#FFFFFF">$$$$$</text></g></g>
          <g transform="translate(960 200)" opacity={on(f, q.lesson, 8)}><rect x={-640} y={-90} width={1280} height={180} rx={12} fill={C.gold2} stroke={INK} strokeWidth={6} />
            <text y={-20} textAnchor="middle" style={BB(56)} fill={INK}>A GREAT COMPANY CAN BE A <tspan fill={C.red} opacity={on(f, q.terrible, 6)}>TERRIBLE INVESTMENT</tspan></text>
            <text y={50} textAnchor="middle" style={BB(56)} fill={INK} opacity={on(f, q.pay, 6)}>IF YOU PAY FAR TOO MUCH FOR IT</text></g>
          {['plMum', 'arTeen', 'rtRetired'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s91, 'read', 'thinking'], [q.terrible + k * 4, k === 1 ? 'shock' : 'think', k === 1 ? 'shocked' : 'thinking']])} at={P([300, 1560, 1760][k], FL + 100, 0.8)} f={f} flip={k > 0} seed={k + 2} />)}
        </g>
      })()}
      <WGrade id="lsn" tint="#FFB86B" tintO={0.05} vig={0.4} />
      <Flash f={f} at={q.s89 - 4} /><Flash f={f} at={q.s90 - 4} /><Flash f={f} at={q.s91 - 4} />
    </g>
  )
}

export const BUB_C = [
  makePiece('bub-pop', 'Alive redraw, s59–s66: a huge .COM bubble over a purple dot-com street with no single pin (a pin crossed out) but dozens of tiny leaks hissing, the empty NEXT BUYER chair in a spotlight; a startup loft feeding bills into a roaring SPENDING furnace beside a tiny MADE till while an investor tips cash into a CASH IN hopper each quarter; investors at the CLICKS.COM door asking WHEN WILL YOU MAKE A PROFIT? as the founder shrugs, the NEW MONEY cheque book snaps shut and SELL slips fly; the fairground loop turning backwards in red — PRICES DOWN, SCARY HEADLINES, MORE SELLERS', {
    mood: 'light', Component: Pop, beats: Object.values(KP), sfx: [['s64:stopped', 'tick', 0.05], ['s66:backwards', 'swish', 0.06]] }),
  makePiece('bub-loss', 'Alive redraw, s67–s73: you inside the bakery you paid $10M for — the best offer card says $1M and nine of ten bills flap out the window; a rainy shuttered PETS.COM warehouse with CLOSED, the sock puppet slumped in a box, 268 DAYS; the NASDAQ board sliding 5,049 → 1,114 (−78%) as a $100 note shrinks to $22 LEFT FROM EVERY $100 (October 2002); a skyline of $ bubbles popping one after another, ~$5 TRILLION OF SHARE VALUE · GONE', {
    mood: 'light', Component: Loss, beats: Object.values(KL), sfx: [['s69:nine', 'swish', 0.05], ['s72:seventyeight', 'pop', 0.05]] }),
  makePiece('bub-amazon', 'Alive redraw, s74–s85: an AMAZON · BOOKS ONLINE shop whose price board falls $106 → <$6, 9 OF EVERY 10 $ GONE; a calendar tearing 2000 → 2015 until the NASDAQ board says RECORD AGAIN, 15 YEARS LATER; a man\'s JUST A FAD! sign crossed out in red as a cabled globe lights up, REAL · JUST NOT WORTH THAT YET; delivery vans on a street of parcels and a board 3 MONTHS TO SEPTEMBER 2026 · SALES $202B; Cisco\'s router conveyor still humming, +55% SALES, ✓ REAL PRODUCTS ✓ REAL CUSTOMERS; its price line creeping under the dashed 2000 RECORD until December 2025', {
    mood: 'light', Component: Amazon, beats: Object.values(KA), sfx: [['s79:real', 'pop', 0.05], ['s85:twentyfive', 'pop', 0.05]] }),
  makePiece('bub-lesson', 'Alive redraw, s86–s91: the bakery\'s profit doubles to two crates ($100K / YR) yet a wall of jars fills to $10M ÷ $100K = 100 YRS; split screen — BUSINESS WON (gold trophy, sunny bakery) | BUYER AT THE TOP LOST (empty pockets in the rain); a share mountain with a TOP flag, tombstones WEBVAN, PETS, BOO, climbers who BOUGHT NEAR THE TOP carrying LOSS sacks; a museum glass case with a GREAT CO. trophy, a red $$$$$ tag and a brass plaque A GREAT COMPANY CAN BE A TERRIBLE INVESTMENT IF YOU PAY FAR TOO MUCH FOR IT', {
    mood: 'light', Component: Lesson, beats: Object.values(KS), sfx: [['s87:doubled', 'pop', 0.05], ['s91:terrible', 'swish', 0.05]] }),
]
