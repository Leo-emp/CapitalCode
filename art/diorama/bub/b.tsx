// ============================================================
// BUB — s32–s58: Netscape day one, the loop, the peak, Cisco's bakery maths (16:9, alive, late-90s CRT palette).
// bub-netscape (s32–s38): Aug 1995 — a teen at a beige PC opens a browser ship's wheel; a stock-exchange bell, the
//   ticker board opens at $28 and climbs to $58.25 by the closing bell; an IPO funnel (shares out → cash into the
//   company's piggy bank); a 16-month birthday cake; a crowd rushing a "GET RICH .COM" gate; 90s living room with email,
//   online shopping and "the world on a screen".
// bub-loop (s39–s47): a giant hamster wheel of three stations (PRICES UP → HEADLINES → NEW BUYERS) that speeds up; a
//   line of young startups queueing at an IPO door with tiny profit jars; a sign painter adds ".COM" to old shop names
//   and their arrows jump +74%; even a plumbing shop.
// bub-peak (s48–s53): Dec 1996 a central-bank chief at a podium, speech bubble "IRRATIONAL EXUBERANCE?"; the loop
//   keeps spinning (calendar 1997→2000); a pet-supply site with a sock-puppet mascot, a football stadium screen ad
//   (JAN 2000), IPO $11; NASDAQ scoreboard 5,049 (MAR 10 2000); Cisco crowned at ~$555B.
// bub-maths (s54–s58): the bakery chalkboard comes back: $555B ÷ $2.67B ≈ 208; twin scales: Cisco and the $10M bakery,
//   both 200 years of jars; the next buyer's chair again.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, camAt, WShot, WGrade, Grad, Glow, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, Laptop, Phone, PriceTag, Board, Plant, Lamp, Pool, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, easeOut, easeInOut, clamp01,
} from '../bbw/kit'
import { SoapBubble, Bakery, Jar, Crt, Ticker } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # a 90s exchange floor backdrop (big board, columns, a bell on a balcony)
const Exchange: React.FC<{ f: number; ring?: number; children?: React.ReactNode }> = ({ f, ring = 0, children }) => (
  <g>
    <rect width={W} height={H} fill="#2A2238" />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={k * 360 + 60} y={0} width={60} height={H} fill="#3A3050" />)}
    <rect x={0} y={760} width={W} height={H - 760} fill="#4A3A5A" />
    <g transform={`translate(1700 180) rotate(${Math.sin(f / 2) * 14 * ring})`}><path d="M-50 40 Q-50 -40 0 -46 Q50 -40 50 40 L64 54 H-64 Z" fill={C.gold} stroke={INK} strokeWidth={5} /><circle cx={0} cy={66} r={12} fill={C.gold2} stroke={INK} strokeWidth={4} /></g>
    {children}
  </g>
)

// ------------------------------------------------------------ bub-netscape (s32–s38)
const KN = {
  s32: 's32', story: 's32:story', august: 's32:august', ninetyfive: 's32:ninetyfive', netscape: 's32:netscape', popular: 's32:popular', browsers: 's32:browsers',
  s33: 's33', sold: 's33:sold', shares: 's33:shares', public: 's33:public', twentyeight: 's33:twentyeight',
  s34: 's34', selling: 's34:selling', first: 's34:first', called: 's34:called', i: 's34:i', o: 's34:o', money: 's34:money', goes: 's34:goes', company: 's34:company', grow: 's34:grow',
  s35: 's35', end: 's35:end', day: 's35:day', trading: 's35:trading', changing: 's35:changing', fiftyeight: 's35:fiftyeight', double: 's35:double',
  s36: 's36', company36: 's36:company', sixteen: 's36:sixteen', months: 's36:months', old: 's36:old',
  s37: 's37', message: 's37:message', everyone: 's37:everyone', anything: 's37:anything', internet: 's37:internet', rich: 's37:rich', fast: 's37:fast',
  s38: 's38', new: 's38:new', exciting: 's38:exciting', email: 's38:email', online: 's38:online', shopping: 's38:shopping', world: 's38:world', screen: 's38:screen', home: 's38:home',
}
const Netscape: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KN)
  const shot = cut(f, [[0, 'pc'], [q.s33 - 4, 'open'], [q.s34 - 4, 'ipo'], [q.s35 - 4, 'close'], [q.s36 - 4, 'cake'], [q.s37 - 4, 'gate'], [q.s38 - 4, 'living']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'pc' && (() => {
        // # Aug 1995: a teen's bedroom — posters, a dial-up modem blinking; the browser window opens with a ship's wheel logo
        const open = on(f, q.netscape, 14)
        return <g>
          <rect width={W} height={H} fill="#3A4A8A" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#34447E" strokeWidth={30} />)}
          {[[260, 220, C.pink], [520, 160, C.mint]].map(([x, y, col], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${k ? 4 : -5})`}><rect x={-100} y={-130} width={200} height={260} fill={col as string} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-20} r={50} fill="#FFFFFF" opacity={0.5} /></g>)}
          <Calendar x={1700} y={220} top="AUGUST" big="1995" c={C.coral} s={0.9} />
          <rect x={0} y={FL - 220} width={W} height={20} fill={C.wood2} />
          <rect x={500} y={FL - 200} width={1000} height={40} fill={C.wood} stroke={INK} strokeWidth={5} />
          <Crt x={960} y={FL - 210} s={1.6} glow="#9AD8FF">
            <g opacity={open}><rect x={-96} y={-60} width={192} height={130} fill="#E8E8F0" /><rect x={-96} y={-60} width={192} height={18} fill="#2E4A9A" /><g transform={`translate(0 10) rotate(${f * 2})`}><circle r={30} fill="none" stroke="#2E4A9A" strokeWidth={6} />{Array.from({ length: 8 }, (_, k) => <path key={k} d="M0 0 L0 -40" stroke="#2E4A9A" strokeWidth={5} transform={`rotate(${k * 45})`} />)}</g></g>
          </Crt>
          {/* modem lights */}
          <g transform="translate(1340 720)"><rect x={-70} y={-24} width={140} height={48} rx={8} fill="#D8D0B8" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={-40 + k * 26} cy={0} r={7} fill={(Math.floor(f / 4) + k) % 2 ? '#5AE08A' : '#2A3A2A'} />)}</g>
          <Board x={960} y={110} w={600} h={80} c="#1A1440" o={on(f, q.browsers, 8)}><text x={0} y={28} textAnchor="middle" style={BB(54)} fill="#6AE0FF">ONE OF THE FIRST WEB BROWSERS</text></Board>
          <Cast who="teen" pose={act(f, [[q.s32, 'typeSit', 'neutral'], [q.netscape, 'typeSit', 'smiling'], [q.popular, 'celebrate', 'smiling']])} at={P(560, FL + 60, 0.84)} f={f} seed={2} />
        </g>
      })()}
      {shot === 'open' && (() => {
        // # the exchange: the opening price card $28 slides on the board; share certificates handed to the public
        return <Exchange f={f} ring={on(f, q.s33, 4) * (1 - on(f, q.s33 + 40, 10))}>
          <rect x={360} y={140} width={1100} height={340} rx={18} fill="#0E1426" stroke="#6AE0FF" strokeWidth={6} />
          <text x={910} y={250} textAnchor="middle" style={BB(70, 6)} fill="#CFE6FF">NETSCAPE</text>
          <text x={910} y={410} textAnchor="middle" style={BB(150)} fill={C.gold} opacity={on(f, q.twentyeight, 8)}>$28</text>
          {Array.from({ length: 6 }, (_, k) => { const t = on(f, q.public + k * 4, 16); return <g key={k} transform={`translate(${lerp(910, 220 + k * 290, t)} ${lerp(500, 620, t)}) rotate(${(k - 3) * 6})`} opacity={on(f, q.shares, 8)}><rect x={-60} y={-40} width={120} height={80} rx={6} fill="#FFF6D0" stroke={INK} strokeWidth={4} /><text y={8} textAnchor="middle" style={BB(24)} fill={INK}>1 SHARE</text></g> })}
          {['trA', 'trB', 'tr2', 'tr3', 'fanA', 'fanB'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s33, 'idle', 'neutral'], [q.public + k * 4, 'receive', 'smiling']])} at={P(220 + k * 290, 1060, 0.7)} f={f} seed={k + 1} flip={k > 2} />)}
        </Exchange>
      })()}
      {shot === 'ipo' && (() => {
        // # how an IPO works: a funnel — new shares pour out to the public on one side, their cash pours into the company's
        //   giant piggy bank on the other; a sapling company grows
        const flow = span(f, q.money, q.grow + 20)
        return <g>
          <rect width={W} height={H} fill="#EEF4FF" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M0 ${k * 90} H${W}`} stroke="#DFE8F8" strokeWidth={4} />)}
          <Board x={960} y={110} w={560} h={90} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(72, 12)} fill={C.gold}>{['', 'I', 'I P', 'I P O'][(f >= q.i ? 1 : 0) + (f >= q.o - 4 ? 1 : 0) + (f >= q.o ? 1 : 0)]}</text></Board>
          {/* company building with a door */}
          <g transform="translate(560 900)"><rect x={-220} y={-420} width={440} height={420} fill="#E0E8FF" stroke={INK} strokeWidth={6} /><rect x={-220} y={-470} width={440} height={50} fill={C.blue} stroke={INK} strokeWidth={5} /><text y={-434} textAnchor="middle" style={BB(40)} fill="#FFFFFF">THE COMPANY</text>
            {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-190 + (k % 3) * 140} y={-390 + Math.floor(k / 3) * 140} width={100} height={90} fill="#BFE6F2" stroke={INK} strokeWidth={4} />)}</g>
          {/* shares going OUT to the public */}
          {Array.from({ length: 5 }, (_, k) => { const t = ((f - q.selling) / 40 + k / 5) % 1; return f > q.selling && <g key={k} transform={`translate(${lerp(780, 1500, t)} ${600 - Math.sin(t * Math.PI) * 160})`}><rect x={-40} y={-28} width={80} height={56} rx={5} fill="#FFF6D0" stroke={INK} strokeWidth={3} /><text y={8} textAnchor="middle" style={BB(18)} fill={INK}>SHARE</text></g> })}
          {/* cash coming IN */}
          {Array.from({ length: 6 }, (_, k) => { const t = ((f - q.money) / 34 + k / 6) % 1; return f > q.money && <Coin key={k} x={lerp(1500, 760, t)} y={780 - Math.sin(t * Math.PI) * 120} s={1} /> })}
          <g transform="translate(860 880)" opacity={on(f, q.goes, 8)}><ellipse rx={110} ry={80} fill={C.pink} stroke={INK} strokeWidth={6} /><circle cx={90} cy={-30} r={30} fill={C.pink} stroke={INK} strokeWidth={5} /><rect x={-20} y={-84} width={40} height={10} fill={INK} /><text y={20} textAnchor="middle" style={BB(40)} fill={INK}>${Math.round(lerp(0, 9, flow) * 10) / 10 > 0 ? 'NEW CASH' : ''}</text></g>
          <Plant x={300} y={900} s={lerp(0.6, 1.6, on(f, q.grow, 20))} f={f} at={q.grow} />
          {['plMum', 'plDad', 'rtRetired'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s34, 'offer', 'smiling'], [q.public + 0, 'receive', 'smiling']])} at={P(1500 + k * 140, 1040, 0.72)} f={f} flip seed={k + 2} />)}
        </g>
      })()}
      {shot === 'close' && (() => {
        // # closing bell: the price card ticks up $28 → $58.25 through the day; a clock spins; DOUBLE stamp
        const t = span(f, q.trading, q.fiftyeight + 10)
        const p = lerp(28, 58.25, t)
        return <Exchange f={f} ring={on(f, q.fiftyeight, 4) * (1 - on(f, q.fiftyeight + 40, 10))}>
          <rect x={360} y={140} width={1100} height={340} rx={18} fill="#0E1426" stroke="#6AE0FF" strokeWidth={6} />
          <text x={910} y={250} textAnchor="middle" style={BB(70, 6)} fill="#CFE6FF">NETSCAPE · DAY 1</text>
          <text x={910} y={410} textAnchor="middle" style={BB(150)} fill={C.green}>${p.toFixed(2)}</text>
          <g transform="translate(220 300)"><circle r={110} fill={C.paper} stroke={INK} strokeWidth={6} /><path d={`M0 0 L${Math.cos(t * Math.PI * 4 - Math.PI / 2) * 80} ${Math.sin(t * Math.PI * 4 - Math.PI / 2) * 80}`} stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d={`M0 0 L${Math.cos(t * Math.PI / 2 - Math.PI / 2 + 0.5) * 50} ${Math.sin(t * Math.PI / 2 - Math.PI / 2 + 0.5) * 50}`} stroke={INK} strokeWidth={10} strokeLinecap="round" /></g>
          <g transform="translate(1520 560) rotate(-10)" opacity={on(f, q.double, 8)}><rect x={-180} y={-60} width={360} height={120} rx={14} fill="none" stroke={C.red} strokeWidth={10} /><text y={30} textAnchor="middle" style={BB(90)} fill={C.red}>×2 DOUBLE</text></g>
          {['trA', 'trB', 'tr2', 'tr3', 'fanA'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s35, 'phone', 'neutral'], [q.changing + k * 3, k % 2 ? 'pointUp' : 'celebrate', 'smiling']])} at={P(240 + k * 330, 1060, 0.7)} f={f} seed={k + 1} flip={k > 2} />)}
        </Exchange>
      })()}
      {shot === 'cake' && (() => {
        // # a tiny office party: a birthday cake with "16 MONTHS" candles
        return <g>
          <rect width={W} height={H} fill="#FFF0F4" />
          {Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${100 + k * 130} 120 q65 30 130 0`} fill="none" stroke={MINI_C[k % 8]} strokeWidth={6} />)}
          <rect x={460} y={700} width={1000} height={40} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} />
          <g transform="translate(960 700)"><rect x={-220} y={-200} width={440} height={200} rx={20} fill={C.pink} stroke={INK} strokeWidth={6} /><path d="M-220 -150 q55 40 110 0 q55 40 110 0 q55 40 110 0 q55 40 110 0" fill="none" stroke="#FFFFFF" strokeWidth={12} />
            {Array.from({ length: 16 }, (_, k) => <g key={k} opacity={on(f, q.sixteen + k * 1.5, 4)}><rect x={-200 + k * 26} y={-250} width={10} height={50} fill={MINI_C[k % 8]} stroke={INK} strokeWidth={2} /><path d={`M${-195 + k * 26} -256 q-6 -14 0 -22 q6 8 0 22`} fill={C.sun} /></g>)}
            <text y={-80} textAnchor="middle" style={BB(70)} fill="#FFFFFF" opacity={on(f, q.months, 8)}>16 MONTHS OLD</text></g>
          <rect x={0} y={960} width={W} height={120} fill="#E8C8D0" />
          {['coder', 'emA', 'emB', 'ikLabA'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s36, 'clapA', 'smiling', 'clapB', 8], [q.old, k % 2 ? 'celebrate' : 'clapA', 'smiling']])} at={P([280, 520, 1400, 1640][k], 1040, 0.78)} f={f} flip={k > 1} seed={k + 2} />)}
        </g>
      })()}
      {shot === 'gate' && (() => {
        // # a gold gate "GET RICH .COM" — anything with an internet plug runs through it; a crowd sprints in
        const rush = span(f, q.everyone, q.fast + 20)
        return <g>
          <Grad id="ng-sky" top="#2A1E5A" bottom="#FF9AB8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#5A3A8A" />
          <g transform="translate(1300 960)"><rect x={-260} y={-620} width={60} height={620} fill={C.gold} stroke={INK} strokeWidth={6} /><rect x={200} y={-620} width={60} height={620} fill={C.gold} stroke={INK} strokeWidth={6} /><path d="M-260 -620 Q0 -760 260 -620" fill="none" stroke={C.gold} strokeWidth={40} />
            <text y={-650} textAnchor="middle" style={BB(70)} fill={INK} opacity={on(f, q.rich, 8)}>GET RICH .COM</text><Glow id="ngg" x={0} y={-300} r={320} o={0.5} /></g>
          {/* things with plugs marching in: a toaster, a dog bowl, a sock */}
          {['TOASTER.COM', 'BOWL.COM', 'SOCK.COM'].map((t, k) => { const x = lerp(200 + k * 140, 1300, clamp01(rush * 1.3 - k * 0.15)); return <g key={t} transform={`translate(${x} ${FL - 80})`} opacity={on(f, q.anything + k * 4, 8)}><rect x={-60} y={-60} width={120} height={80} rx={12} fill={MINI_C[k + 3]} stroke={INK} strokeWidth={4} /><path d="M60 -20 q40 0 40 40" stroke={INK} strokeWidth={4} fill="none" /><text y={-6} textAnchor="middle" style={BB(18)} fill={INK}>{t}</text></g> })}
          {Array.from({ length: 8 }, (_, k) => <Mini key={k} x={lerp(-100 - k * 90, 1300, clamp01(rush * 1.2 - k * 0.06))} y={FL + 60} s={2.3} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 10} />)}
          <Cast who="fanA" pose={act(f, [[q.s37, 'runA', 'smiling', 'runB', 8]])} at={P(lerp(300, 1100, rush), FL + 100, 0.8)} f={f} seed={3} />
        </g>
      })()}
      {shot === 'living' && (() => {
        // # a 90s living room: the family crowds the PC — an envelope pops ("YOU'VE GOT MAIL"), a shopping cart, a spinning globe on screen
        return <g>
          <rect width={W} height={H} fill="#F4E0C0" />
          {Array.from({ length: 20 }, (_, k) => <path key={k} d={`M${k * 100} 0 V${H}`} stroke="#ECD4B0" strokeWidth={30} />)}
          <Window id="nl-w" x={120} y={140} w={420} h={340} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8784A" />
          <rect x={620} y={720} width={760} height={40} fill={C.wood} stroke={INK} strokeWidth={5} />
          <Crt x={1000} y={720} s={1.5}>
            {f < q.online && <g opacity={on(f, q.email, 6)}><rect x={-50} y={-34} width={100} height={68} fill="#FFFFFF" stroke={INK} strokeWidth={3} /><path d="M-50 -34 L0 6 L50 -34" fill="none" stroke={INK} strokeWidth={3} /></g>}
            {f >= q.online && f < q.world && <g><path d="M-50 -30 H40 L28 20 H-36 Z" fill="none" stroke="#FFFFFF" strokeWidth={6} /><circle cx={-24} cy={34} r={8} fill="#FFFFFF" /><circle cx={16} cy={34} r={8} fill="#FFFFFF" /></g>}
            {f >= q.world && <g transform={`rotate(${f})`}><circle r={46} fill="#2E6AC8" stroke="#FFFFFF" strokeWidth={4} /><path d="M-30 -10 q20 -20 40 0 q10 20 -20 30 Z" fill="#5AC878" /></g>}
          </Crt>
          {[['parent', 700, 'point'], ['teen', 1300, 'celebrate'], ['arMom', 520, 'shock']].map(([who, x, p], k) => <Cast key={k} who={who as string} pose={act(f, [[q.s38, 'idle', 'smiling'], [q.exciting + k * 5, p as string, k === 2 ? 'shocked' : 'smiling']])} at={P(x as number, FL + 90, 0.84)} f={f} flip={(x as number) > 1000} seed={k + 2} />)}
          <Lamp x={1640} y={0} len={180} />
        </g>
      })()}
      <WGrade id="ns" tint="#B88AFF" tintO={0.06} vig={0.38} />
      <Flash f={f} at={q.s33 - 4} /><Flash f={f} at={q.s34 - 4} /><Flash f={f} at={q.s35 - 4} /><Flash f={f} at={q.s36 - 4} /><Flash f={f} at={q.s37 - 4} /><Flash f={f} at={q.s38 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-loop (s39–s47)
const KL = {
  s39: 's39', steps: 's39:steps', began: 's39:began', bakery: 's39:bakery',
  s40: 's40', one: 's40:one', prices: 's40:prices', internet: 's40:internet', up: 's40:up',
  s41: 's41', two: 's41:two', rising: 's41:rising', headlines: 's41:headlines', pulled: 's41:pulled', buyers: 's41:buyers', miss: 's41:miss',
  s42: 's42', three: 's42:three', pushed: 's42:pushed', again: 's42:again', young: 's42:young', rushed: 's42:rushed', sell: 's42:sell', public: 's42:public',
  s43: 's43', dreams: 's43:dreams', small: 's43:small', profits: 's43:profits', no: 's43:no', all: 's43:all',
  s44: 's44', idea: 's44:idea', new: 's44:new', name: 's44:name',
  s45: 's45', researchers: 's45:researchers', changed: 's45:changed', dot: 's45:dot', com: 's45:com', ninetyeight: 's45:ninetyeight', ninetynine: 's45:ninetynine',
  s46: 's46', ten: 's46:ten', days: 's46:days', announcement: 's46:announcement', beat: 's46:beat', market: 's46:market', seventyfour: 's46:seventyfour', average: 's46:average',
  s47: 's47', happened: 's47:happened', little: 's47:little', internet47: 's47:internet',
}
const Loop: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'wheel'], [q.s43 - 4, 'queue'], [q.s44 - 4, 'paint']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'wheel' && (() => {
        // # a giant fairground wheel with three gondolas: PRICES UP (a rising arrow), HEADLINES (a newspaper), NEW BUYERS (people);
        //   it turns faster with every step; IPO doors open at the bottom
        const speed = 0.4 + 1.2 * on(f, q.s41, 30) + 1.6 * on(f, q.again, 30)
        const ang = ((f - q.s39) * speed) % 360
        const lit = [on(f, q.one, 8), on(f, q.two, 8), on(f, q.three, 8)]
        return <g>
          <Grad id="lw-sky" top="#2A1E5A" bottom="#9A5AB8" />
          {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={rr(k) * W} cy={rr(k + 2) * 500} r={2} fill="#FFFFFF" opacity={0.6} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#3A2A5A" />
          <g transform="translate(860 520)">
            <path d="M-260 440 L0 0 L260 440" stroke="#C8B0E8" strokeWidth={20} fill="none" />
            <g transform={`rotate(${ang})`}><circle r={340} fill="none" stroke="#C8B0E8" strokeWidth={14} />{Array.from({ length: 12 }, (_, k) => <path key={k} d="M0 0 L0 -340" stroke="#C8B0E8" strokeWidth={6} transform={`rotate(${k * 30})`} />)}{Array.from({ length: 24 }, (_, k) => <circle key={k} cx={Math.cos(k / 24 * Math.PI * 2) * 340} cy={Math.sin(k / 24 * Math.PI * 2) * 340} r={8} fill={(k + Math.floor(f / 5)) % 3 ? '#FFE08A' : '#FF9AB8'} />)}</g>
            {[0, 1, 2].map((k) => { const a = (ang + k * 120 - 90) * Math.PI / 180; const x = Math.cos(a) * 340, y = Math.sin(a) * 340; return <g key={k} transform={`translate(${x} ${y + 60})`}>
              <path d="M0 -60 V-10" stroke={INK} strokeWidth={4} /><rect x={-120} y={-10} width={240} height={140} rx={20} fill={lit[k] > 0.5 ? [C.green, C.sun, C.coral][k] : '#6A5A8A'} stroke={INK} strokeWidth={5} />
              <text y={40} textAnchor="middle" style={BB(34)} fill={INK}>{['1 · PRICES UP', '2 · HEADLINES', '3 · NEW BUYERS'][k]}</text>
              {k === 0 && <path d="M-50 110 L-10 80 L20 96 L60 56" stroke="#FFFFFF" strokeWidth={8} fill="none" />}
              {k === 1 && <rect x={-50} y={66} width={100} height={50} fill={C.paper} stroke={INK} strokeWidth={3} />}
              {k === 2 && [0, 1, 2].map((m) => <circle key={m} cx={-40 + m * 40} cy={90} r={16} fill={MINI_SKIN[m]} stroke={INK} strokeWidth={3} />)}
            </g> })}
          </g>
          {/* the newspaper boy waving a headline */}
          <g transform="translate(1520 620) rotate(-6)" opacity={on(f, q.headlines, 8)}><rect x={-170} y={-110} width={340} height={220} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={-50} textAnchor="middle" style={BB(46)} fill={INK}>DOT-COMS SOAR!</text>{[0, 1, 2, 3].map((k) => <path key={k} d={`M-140 ${-10 + k * 26} H140`} stroke={C.grey} strokeWidth={6} />)}</g>
          <Cast who="nwB" pose={act(f, [[q.s41, 'holdUp', 'smiling'], [q.miss, 'pointUp', 'smiling']])} at={P(1720, FL + 90, 0.78)} f={f} flip seed={3} />
          {/* new buyers running towards the wheel ("don't miss out") */}
          {Array.from({ length: 6 }, (_, k) => <Mini key={k} x={lerp(-80 - k * 80, 600, clamp01(span(f, q.pulled, q.public) * 1.4 - k * 0.08))} y={FL + 60} s={2.2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 4 + k)) * 8} />)}
          <Board x={320} y={140} w={420} h={80} c={C.paper} o={on(f, q.s39, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={INK}>THE LOOP</text></Board>
        </g>
      })()}
      {shot === 'queue' && (() => {
        // # young startups queue at the IPO door, each holding a huge dream-cloud and a tiny (or empty) profit jar
        return <g>
          <Grad id="lq-sky" top="#86CCFF" bottom="#FFE8F4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFE0" />
          <g transform="translate(1700 960)"><rect x={-130} y={-500} width={260} height={500} fill="#3A2A5A" stroke={INK} strokeWidth={6} /><rect x={-150} y={-560} width={300} height={70} rx={10} fill={C.gold} stroke={INK} strokeWidth={5} /><text y={-510} textAnchor="middle" style={BB(46)} fill={INK}>IPO →</text></g>
          {['coder', 'emA', 'ikLabB', 'emB', 'rtStudent'].map((who, k) => {
            const x = 260 + k * 280
            const jarN = [1, 0, 2, 0, 1][k]
            return <g key={who}>
              <g transform={`translate(${x} ${560 - 20 * Math.sin(f / 30 + k)}) scale(${pop(f, q.dreams + k * 3)})`}><ellipse rx={130} ry={70} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={-70} cy={20} r={40} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(32)} fill={C.blue}>{['MOON.COM', 'PETS ON WEB', 'E-GROCER', 'SURF TV', 'CLICK CO'][k]}</text></g>
              <Cast who={who} pose={act(f, [[q.s43, 'hold', 'smiling'], [q.small + k * 3, 'holdUp', 'smiling']])} at={P(x, FL + 90, 0.78)} f={f} seed={k + 1} />
              <Jar x={x + 70} y={FL - 140} s={0.6} n={jarN} o={on(f, q.small, 8)} label={jarN ? '$' : '$0'} />
            </g>
          })}
          <Board x={760} y={120} w={720} h={80} c={C.navy} o={on(f, q.profits, 8)}><text x={0} y={28} textAnchor="middle" style={BB(56)} fill={C.gold}>BIG DREAMS · TINY PROFITS</text></Board>
        </g>
      })()}
      {shot === 'paint' && (() => {
        // # a sign painter on a ladder adds ".COM" to old shop names (1998–99); each shop's price arrow jumps; even a plumber
        const n = Math.min(4, Math.floor(span(f, q.dot, q.average) * 5))
        const shops = ['BOOKS', 'TRAVEL', 'TOYS', 'PLUMBING']
        return <g>
          <Grad id="lp-sky" top="#86CCFF" bottom="#FFF0D8" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={240 + rr(k) * 100} width={180} height={700} fill={['#F0D0C0', '#D8E0F0', '#E0F0D8'][k % 3]} stroke={INK} strokeOpacity={0.35} strokeWidth={3} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          {shops.map((s, k) => {
            const x = 280 + k * 440, done = k < n || (k === 3 && f > q.happened)
            const jump = done ? on(f, k === 3 ? q.happened + 10 : q.beat + k * 4, 14) : 0
            return <g key={s} transform={`translate(${x} ${FL})`}>
              <rect x={-180} y={-420} width={360} height={420} fill={MINI_C[(k + 2) % 8]} stroke={INK} strokeWidth={6} />
              <rect x={-170} y={-400} width={340} height={70} rx={8} fill={C.paper} stroke={INK} strokeWidth={4} />
              <text y={-350} textAnchor="middle" style={BB(42)} fill={INK}>{s}{done ? <tspan fill={C.blue}>.COM</tspan> : ''}</text>
              <rect x={-150} y={-300} width={160} height={150} fill="#CDEBFF" stroke={INK} strokeWidth={4} /><rect x={40} y={-220} width={100} height={220} fill={C.wood2} stroke={INK} strokeWidth={4} />
              {k === 3 && <g transform="translate(-70 -200)"><path d="M-40 0 H20 V30 H40" fill="none" stroke={C.grey} strokeWidth={14} /></g>}
              <g opacity={jump} transform={`translate(0 ${-520 - 60 * jump})`}><path d="M-30 30 L0 -20 L30 30 Z" fill={C.green} stroke={INK} strokeWidth={4} /><text y={-34} textAnchor="middle" style={BB(46)} fill={C.green2}>+74%</text></g>
            </g>
          })}
          {/* ladder + painter moving shop to shop */}
          <g transform={`translate(${280 + Math.min(3, n) * 440 - 120} ${FL})`}><path d="M-40 0 L0 -440 M40 0 L80 -440" stroke={C.wood2} strokeWidth={10} />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-36 + k * 5} ${-50 - k * 52} H${44 + k * 5}`} stroke={C.wood2} strokeWidth={8} />)}</g>
          <Cast who="ikWorker" pose={act(f, [[q.s44, 'holdUp', 'smiling'], [q.dot, 'reachUp', 'smiling'], [q.s46, 'reachUp', 'smiling'], [q.s47, 'shrug', 'smiling']])} at={P(280 + Math.min(3, n) * 440 - 100, FL - 220, 0.66)} f={f} seed={3} shadow={false} />
          <Calendar x={1780} y={180} top="YEAR" big={f < q.ninetynine ? '1998' : '1999'} c={C.blue} s={0.8} />
          <Board x={960} y={120} w={620} h={80} c={C.navy} o={on(f, q.ten, 8)}><text x={0} y={28} textAnchor="middle" style={BB(52)} fill={C.gold}>~10 DAYS · +74% VS MARKET</text></Board>
          <Cast who="ikLabC" pose={act(f, [[q.s45, 'read', 'thinking'], [q.seventyfour, 'shock', 'shocked']])} at={P(120, FL + 100, 0.7)} f={f} seed={5} />
        </g>
      })()}
      <WGrade id="lp" tint="#B88AFF" tintO={0.05} vig={0.38} />
      <Flash f={f} at={q.s43 - 4} /><Flash f={f} at={q.s44 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ bub-peak (s48–s53)
const KP = {
  s48: 's48', anyone48: 's48:anyone', words48: 's48:words', december: 's48:december', ninetysix: 's48:ninetysix', central: 's48:central', bank: 's48:bank', asked: 's48:asked', loud: 's48:loud', irrational: 's48:irrational', exuberance: 's48:exuberance', high: 's48:high',
  s49: 's49', loop: 's49:loop', spinning: 's49:spinning', three: 's49:three', years: 's49:years',
  s50: 's50', petscom: 's50:petscom', online: 's50:online', shop: 's50:shop', pet: 's50:pet', supplies: 's50:supplies', famous: 's50:famous', sockpuppet: 's50:sockpuppet', mascot: 's50:mascot',
  s51: 's51', advert: 's51:advert', super: 's51:super', bowl: 's51:bowl', january: 's51:january', sold: 's51:sold', eleven: 's51:eleven',
  s52: 's52', march: 's52:march', tenth: 's52:tenth', nasdaq: 's52:nasdaq', scoreboard: 's52:scoreboard', tech: 's52:tech', record: 's52:record', five: 's52:five', fortynine: 's52:fortynine',
  s53: 's53', twentyseventh: 's53:twentyseventh', cisco: 's53:cisco', valuable: 's53:valuable', world: 's53:world', fiftyfive: 's53:fiftyfive', billion: 's53:billion',
}
const Peak: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'speech'], [q.s50 - 4, 'pets'], [q.s52 - 4, 'nasdaq']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'speech' && (() => {
        // # Dec 1996: a banquet hall, the central-bank chief at a podium asks aloud — "IRRATIONAL EXUBERANCE?" — the
        //   audience shrugs; behind the windows the loop wheel keeps spinning, calendar 1997 → 2000
        const yr = f < q.s49 ? 1996 : Math.round(lerp(1997, 2000, span(f, q.spinning, q.years + 20)))
        return <g>
          <rect width={W} height={H} fill="#3A2A3A" />
          {[0, 1, 2, 3].map((k) => <g key={k}><rect x={120 + k * 460} y={100} width={300} height={460} rx={150} fill="#2A1E5A" stroke="#C8A86A" strokeWidth={10} />
            <g transform={`translate(${270 + k * 460} 360) rotate(${(f - q.s48) * (f > q.s49 ? 3 : 0.6)})`} opacity={on(f, q.s49, 12)}><circle r={90} fill="none" stroke="#C8B0E8" strokeWidth={6} />{Array.from({ length: 8 }, (_, j) => <path key={j} d="M0 0 L0 -90" stroke="#C8B0E8" strokeWidth={4} transform={`rotate(${j * 45})`} />)}</g></g>)}
          {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={200 + k * 220} cy={60} r={20} fill="#FFE8A0" opacity={0.8} />)}
          <rect x={0} y={760} width={W} height={H - 760} fill="#5A2A2A" />
          <g transform="translate(560 960)"><path d="M-110 0 L-80 -300 H80 L110 0 Z" fill={C.wood} stroke={INK} strokeWidth={6} /><rect x={-60} y={-220} width={120} height={60} rx={10} fill={C.gold} stroke={INK} strokeWidth={4} /><text y={-180} textAnchor="middle" style={BB(30)} fill={INK}>CENTRAL BANK</text></g>
          <Cast who="rtRetired" pose={act(f, [[q.s48, 'talk', 'neutral'], [q.asked, 'explain', 'thinking'], [q.irrational, 'pointUp', 'worried'], [q.s49, 'shrug', 'worried']])} at={P(560, 720, 0.8)} f={f} seed={6} />
          <g transform="translate(980 300)" opacity={on(f, q.loud, 8)}><path d="M-300 -100 H300 V100 H-60 L-120 160 L-110 100 H-300 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-6} textAnchor="middle" style={BB(70)} fill={C.red} opacity={on(f, q.irrational, 6)}>IRRATIONAL</text><text y={70} textAnchor="middle" style={BB(70)} fill={C.red} opacity={on(f, q.exuberance, 6)}>EXUBERANCE?</text></g>
          <Calendar x={1700} y={600} top={f < q.s49 ? 'DECEMBER' : 'YEAR'} big={`${yr}`} c={C.red} s={0.9} />
          {['plBiz', 'blInvA', 'investorF', 'brdA', 'trA'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s48, 'clapA', 'neutral', 'clapB', 9], [q.high, 'shrug', 'neutral'], [q.spinning, 'celebrate', 'smiling']])} at={P(900 + k * 210, 1080, 0.66)} f={f} flip seed={k + 1} />)}
        </g>
      })()}
      {shot === 'pets' && (() => {
        // # a pet-supply website on a giant screen with a sock-puppet mascot holding a mic; then a football stadium screen ad
        //   (JAN 2000) and a $11 IPO card
        const stadium = f >= q.super - 6
        return <g>
          {!stadium && <g>
            <rect width={W} height={H} fill="#FFF4E0" />
            {Array.from({ length: 12 }, (_, k) => <rect key={k} x={k * 170} y={0} width={80} height={H} fill="#FFE8C8" opacity={0.6} />)}
            <Crt x={760} y={860} s={2.6}><g><rect x={-104} y={-72} width={208} height={144} fill="#FFFFFF" /><text y={-40} textAnchor="middle" style={BB(30)} fill={C.blue}>PETS.COM</text>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${-60 + k * 60} 10)`}><rect x={-24} y={-20} width={48} height={40} rx={4} fill={MINI_C[k + 1]} stroke={INK} strokeWidth={2} /></g>)}</g></Crt>
            {/* the sock-puppet mascot (white sock, button eyes, a mic) */}
            <g transform={`translate(1460 ${780 - 20 * Math.abs(Math.sin(f / 6)) * on(f, q.mascot, 6)})`} opacity={on(f, q.famous, 8)}>
              <path d="M-70 200 V-60 Q-70 -170 20 -170 Q110 -170 110 -80 Q110 -20 60 -10 L60 200 Z" fill="#F4F4F8" stroke={INK} strokeWidth={6} />
              <circle cx={10} cy={-110} r={18} fill={INK} /><circle cx={70} cy={-110} r={18} fill={INK} /><path d="M20 -40 Q60 -20 100 -50" stroke={C.red} strokeWidth={10} fill="none" />
              <rect x={-90} y={-10} width={40} height={14} fill={C.red} stroke={INK} strokeWidth={3} /><rect x={110} y={-50} width={20} height={70} rx={8} fill="#3A3E4C" /><circle cx={120} cy={-60} r={20} fill="#3A3E4C" />
            </g>
            <Cast who="arTeen" pose={act(f, [[q.s50, 'typeSit', 'smiling'], [q.sockpuppet, 'celebrate', 'smiling']])} at={P(260, 1040, 0.8)} f={f} seed={3} />
          </g>}
          {stadium && <g>
            <Grad id="ps-sky" top="#0E1A3A" bottom="#3A4A8A" />
            {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${100 + k * 340} 0 L${40 + k * 340} 500 H${180 + k * 340} Z`} fill="#FFF4C8" opacity={0.08} />)}
            {Array.from({ length: 9 }, (_, r) => <path key={r} d={`M-100 ${480 + r * 40} Q960 ${420 + r * 40} 2020 ${480 + r * 40}`} fill="none" stroke={MINI_C[r % 8]} strokeWidth={34} opacity={0.6} />)}
            <rect x={0} y={860} width={W} height={220} fill="#3EA25A" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${k * 480} 860 V1080`} stroke="#FFFFFF" strokeWidth={6} />)}
            <g transform="translate(960 260)"><rect x={-420} y={-180} width={840} height={360} rx={14} fill="#1A1A1A" stroke={INK} strokeWidth={8} /><rect x={-400} y={-160} width={800} height={320} fill="#FFF4E0" />
              <path d="M-120 140 V-20 Q-120 -100 -50 -100 Q20 -100 20 -40 Q20 0 -14 6 L-14 140 Z" fill="#F4F4F8" stroke={INK} strokeWidth={5} /><circle cx={-60} cy={-60} r={10} fill={INK} /><circle cx={-20} cy={-60} r={10} fill={INK} />
              <text x={180} y={-40} textAnchor="middle" style={BB(70)} fill={C.blue}>PETS.COM</text><text x={180} y={40} textAnchor="middle" style={BB(40)} fill={INK}>THE BIG GAME AD</text></g>
            <Calendar x={1720} y={560} top="JANUARY" big="2000" c={C.red} s={0.8} />
            <g transform="translate(260 600) rotate(-6)" opacity={on(f, q.eleven, 8)}><rect x={-150} y={-70} width={300} height={140} rx={12} fill={C.paper} stroke={INK} strokeWidth={5} /><text y={-20} textAnchor="middle" style={BB(36)} fill={INK}>IPO · PER SHARE</text><text y={50} textAnchor="middle" style={BB(80)} fill={C.green2}>$11</text></g>
            {Array.from({ length: 16 }, (_, k) => <Mini key={k} x={100 + k * 115} y={1060} s={2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} bob={-Math.abs(Math.sin(f / 5 + k)) * 8} />)}
          </g>}
        </g>
      })()}
      {shot === 'nasdaq' && (() => {
        // # a Times-Square style NASDAQ scoreboard rolls to 5,049 (MAR 10 2000, record); then Cisco's blue box gets the crown, ~$555B
        const v = Math.round(lerp(4000, 5049, span(f, q.record, q.fortynine + 10)))
        const crown = f >= q.s53
        return <g>
          <rect width={W} height={H} fill="#141830" />
          {Array.from({ length: 10 }, (_, k) => <rect key={k} x={k * 200} y={200 + rr(k) * 200} width={180} height={900} fill="#22284A" stroke="#3A4A7A" strokeWidth={3} />)}
          {Array.from({ length: 60 }, (_, k) => <rect key={k} x={20 + (k % 10) * 200} y={260 + Math.floor(k / 10) * 120} width={30} height={40} fill="#FFE08A" opacity={(k * 7 + Math.floor(f / 20)) % 4 ? 0.7 : 0.2} />)}
          {!crown && <g>
            <rect x={360} y={160} width={1200} height={520} rx={20} fill="#0A0E1E" stroke="#6AE0FF" strokeWidth={8} />
            <text x={960} y={280} textAnchor="middle" style={BB(80, 8)} fill="#6AE0FF" opacity={on(f, q.nasdaq, 8)}>NASDAQ</text>
            <text x={960} y={340} textAnchor="middle" style={BB(40)} fill="#CFE6FF" opacity={on(f, q.tech, 8)}>THOUSANDS OF MOSTLY TECH SHARES</text>
            <text x={960} y={560} textAnchor="middle" style={BB(220)} fill={C.gold} opacity={on(f, q.record - 10, 8)}>{v.toLocaleString('en-US')}</text>
            <g transform="translate(1440 620) rotate(-8)" opacity={on(f, q.record, 8)}><rect x={-110} y={-36} width={220} height={72} rx={8} fill={C.red} stroke={INK} strokeWidth={4} /><text y={18} textAnchor="middle" style={BB(50)} fill="#FFFFFF">RECORD</text></g>
            <Calendar x={260} y={300} top="MARCH 10" big="2000" c={C.red} s={0.8} />
            {['trA', 'trB', 'tr2', 'tr3', 'fanB'].map((who, k) => <Cast key={who} who={who} pose={act(f, [[q.s52, 'lookFar', 'smiling'], [q.record + k * 3, 'celebrate', 'smiling']])} at={P(320 + k * 330, 1080, 0.7)} f={f} seed={k + 1} flip={k > 2} />)}
          </g>}
          {crown && <g>
            <g transform={`translate(960 ${lerp(1100, 640, on(f, q.cisco, 16))})`}><rect x={-260} y={-220} width={520} height={220} rx={18} fill={C.blue} stroke={INK} strokeWidth={8} />{Array.from({ length: 8 }, (_, k) => <circle key={k} cx={-200 + k * 57} cy={-60} r={12} fill={k % 2 ? '#5AE08A' : '#FFD25A'} />)}<text y={-120} textAnchor="middle" style={BB(90, 6)} fill="#FFFFFF">CISCO</text>
              <g transform={`translate(0 ${-260 - 80 * (1 - on(f, q.valuable, 12))})`} opacity={on(f, q.valuable, 8)}><path d="M-120 0 L-100 -110 L-50 -50 L0 -130 L50 -50 L100 -110 L120 0 Z" fill={C.gold} stroke={INK} strokeWidth={6} /></g></g>
            <SoapBubble id="pk" x={960} y={480} r={lerp(300, 420, on(f, q.billion, 20))} f={f} />
            <Board x={960} y={120} w={640} h={110} c="#0A0E1E" o={on(f, q.fiftyfive, 8)}><text x={0} y={40} textAnchor="middle" style={BB(100)} fill={C.gold}>~$555 BILLION</text></Board>
            <Calendar x={1700} y={300} top="MARCH 27" big="2000" c={C.red} s={0.8} />
            <Confetti f={f} at={q.valuable} />
          </g>}
        </g>
      })()}
      <WGrade id="pk" tint="#B88AFF" tintO={0.05} vig={0.38} />
      <Flash f={f} at={q.s50 - 4} /><Flash f={f} at={q.super - 6} /><Flash f={f} at={q.s52 - 4} /><Flash f={f} at={q.s53} />
    </g>
  )
}

// ------------------------------------------------------------ bub-maths (s54–s58)
const KM = {
  s54: 's54', bakery: 's54:bakery', maths: 's54:maths', cisco: 's54:cisco',
  s55: 's55', made55: 's55:made', business: 's55:business', july: 's55:july', two: 's55:two', six: 's55:six', seven: 's55:seven', billion: 's55:billion', profit: 's55:profit',
  s56: 's56', fiftyfive: 's56:fiftyfive', divided: 's56:divided', seven56: 's56:seven', two56: 's56:two#2', eight: 's56:eight',
  s57: 's57', year57: 's57:year', still57: 's57:still', buyers: 's57:buyers', paying: 's57:paying', each: 's57:each', dollar: 's57:dollar', yearly: 's57:yearly', growing: 's57:growing', fast: 's57:fast',
  s58: 's58', remember: 's58:remember', sold: 's58:sold', ten: 's58:ten', two58: 's58:two', years: 's58:years', priced: 's58:priced', bakery58: 's58:bakery',
}
const Maths: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KM)
  const shot = cut(f, [[0, 'board'], [q.s57 - 4, 'stack'], [q.s58 - 4, 'twins']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'board' && (() => {
        // # the baker's chalkboard is wheeled into the Cisco server room: $555B ÷ $2.67B ≈ 208
        return <g>
          <rect width={W} height={H} fill="#0E1830" />
          {Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(${200 + k * 380} 160)`} opacity={0.35}><rect x={-140} y={0} width={280} height={760} rx={10} fill="#1E2A4A" />{Array.from({ length: 9 }, (_, j) => <rect key={j} x={-120} y={20 + j * 80} width={240} height={60} rx={6} fill={C.blue} />)}</g>)}
          <g transform="translate(900 480)">
            <rect x={-560} y={-320} width={1120} height={640} rx={18} fill="#2E3A34" stroke={C.wood} strokeWidth={22} />
            <text x={-300} y={-150} textAnchor="middle" style={BB(90)} fill="#FFFFFF" opacity={on(f, q.cisco, 8)}>$555B</text><text x={-300} y={-80} textAnchor="middle" style={BB(34)} fill="#CFE6D8" opacity={on(f, q.cisco, 8)}>CISCO PRICE</text>
            <text x={-30} y={-120} textAnchor="middle" style={BB(110)} fill={C.sun} opacity={on(f, q.divided, 8)}>÷</text>
            <text x={260} y={-150} textAnchor="middle" style={BB(90)} fill="#FFFFFF" opacity={on(f, q.six, 8)}>$2.67B</text><text x={260} y={-80} textAnchor="middle" style={BB(34)} fill="#CFE6D8" opacity={on(f, q.profit, 8)}>PROFIT · YEAR TO JULY 2000</text>
            <text x={0} y={140} textAnchor="middle" style={BB(200)} fill={C.mint} opacity={on(f, q.eight, 8)}>≈ 208</text>
          </g>
          <Cast who="stChef" pose={act(f, [[q.s54, 'push', 'smiling'], [q.maths, 'present', 'smiling'], [q.s55, 'explain', 'thinking'], [q.eight, 'shock', 'shocked']])} at={P(1660, 1060, 0.84)} f={f} flip seed={2} />
        </g>
      })()}
      {shot === 'stack' && (() => {
        // # a tower of $208 next to one dollar of yearly profit, which itself is still growing (a sprouting coin)
        const n = Math.round(lerp(0, 208, span(f, q.paying, q.dollar)))
        return <g>
          <Grad id="ms-bg" top="#FFE8C8" bottom="#FFF8EC" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8B888" />
          {Array.from({ length: Math.ceil(n / 8) }, (_, k) => <Bill key={k} x={720 + (k % 2) * 120} y={FL - 30 - Math.floor(k / 2) * 30} s={0.9} />)}
          <PriceTag x={780} y={FL - 30 - Math.ceil(n / 16) * 30 - 90} text={`$${n}`} s={1} />
          <g transform={`translate(1260 ${FL - 60})`}><Coin x={0} y={0} s={2} o={on(f, q.dollar, 8)} /><g opacity={on(f, q.growing, 10)}><path d={`M0 -40 Q-10 ${-80 - 30 * on(f, q.fast, 14)} 0 ${-120 - 40 * on(f, q.fast, 14)}`} stroke={C.green2} strokeWidth={8} fill="none" /><path d={`M0 ${-100 - 40 * on(f, q.fast, 14)} q-50 -30 -70 10 q40 10 70 -10 Z M0 ${-110 - 40 * on(f, q.fast, 14)} q50 -40 74 0 q-40 16 -74 0 Z`} fill={C.green} stroke={INK} strokeWidth={4} /></g><text y={90} textAnchor="middle" style={BB(46)} fill={C.green2}>$1 / YR PROFIT</text></g>
          <Cast who="trB" pose={act(f, [[q.s57, 'offer', 'smiling'], [q.each, 'point', 'thinking'], [q.growing, 'present', 'smiling']])} at={P(300, FL + 90, 0.86)} f={f} seed={4} />
        </g>
      })()}
      {shot === 'twins' && (() => {
        // # side by side: the $10M bakery and the Cisco box, each with 200 years of jars trailing behind — priced the same way
        return <g>
          <Grad id="mt-sky" top="#86CCFF" bottom="#FFF4E0" />
          <line x1={960} y1={0} x2={960} y2={H} stroke={INK} strokeWidth={6} strokeDasharray="20 14" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#D8CFC0" />
          <Bakery x={420} y={FL - 10} s={0.62} f={f} />
          <g transform="translate(1400 940)"><rect x={-200} y={-200} width={400} height={200} rx={16} fill={C.blue} stroke={INK} strokeWidth={6} /><text y={-110} textAnchor="middle" style={BB(70, 6)} fill="#FFFFFF">CISCO</text></g>
          {[0, 1].map((sd) => Array.from({ length: 16 }, (_, k) => <Jar key={`${sd}-${k}`} x={sd * 960 + 120 + (k % 8) * 100} y={400 + Math.floor(k / 8) * 140} s={0.5} n={8} o={on(f, q.two58 + k * 2, 6)} />))}
          <Board x={480} y={110} w={420} h={110} c="#1E2230" o={on(f, q.ten, 8)}><text x={0} y={-10} textAnchor="middle" style={BB(36)} fill="#9AEAD4">BAKERY AT $10M</text><text x={0} y={40} textAnchor="middle" style={BB(48)} fill={C.gold}>200 YEARS</text></Board>
          <Board x={1440} y={110} w={420} h={110} c="#1E2230" o={on(f, q.priced, 8)}><text x={0} y={-10} textAnchor="middle" style={BB(36)} fill="#9AEAD4">CISCO IN 2000</text><text x={0} y={40} textAnchor="middle" style={BB(48)} fill={C.gold}>~208 YEARS</text></Board>
          <g transform="translate(960 640)" opacity={on(f, q.bakery58, 8)}><circle r={70} fill={C.paper} stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(90)} fill={INK}>=</text></g>
        </g>
      })()}
      <WGrade id="mt" tint="#FFB86B" tintO={0.05} vig={0.36} />
      <Flash f={f} at={q.s57 - 4} /><Flash f={f} at={q.s58 - 4} />
    </g>
  )
}

export const BUB_B = [
  makePiece('bub-netscape', 'Alive redraw, s32–s38: a teen\'s 1995 bedroom with a beige CRT opening a ship\'s-wheel web browser, blinking modem; the exchange board NETSCAPE $28 as share slips fly to the crowd; an I-P-O funnel — shares out to the public, coins into the company\'s piggy bank, a sapling grows; the closing bell, price ticking to $58.25, ×2 DOUBLE; a 16 MONTHS OLD birthday cake; a gold GET RICH .COM gate where toasters and socks with plugs march in with a running crowd; a 90s living room crowding the PC for email, an online cart and a spinning globe', {
    mood: 'light', Component: Netscape, beats: Object.values(KN), sfx: [['s33:twentyeight', 'pop', 0.05], ['s35:double', 'pop', 0.06]] }),
  makePiece('bub-loop', 'Alive redraw, s39–s47: THE LOOP as a fairground wheel with three gondolas 1 · PRICES UP, 2 · HEADLINES, 3 · NEW BUYERS turning faster, a news-seller waving DOT-COMS SOAR! and new buyers running in; startups queueing for the IPO door with dream clouds (MOON.COM, E-GROCER…) and near-empty profit jars, BIG DREAMS · TINY PROFITS; a sign painter on a ladder adds .COM to BOOKS, TRAVEL, TOYS and even PLUMBING as each +74% arrow jumps (1998–99)', {
    mood: 'light', Component: Loop, beats: Object.values(KL), sfx: [['s42:again', 'swish', 0.05], ['s46:seventyfour', 'pop', 0.05]] }),
  makePiece('bub-peak', 'Alive redraw, s48–s53: a banquet hall in December 1996 where a central-bank chief at the CENTRAL BANK podium asks IRRATIONAL EXUBERANCE? while the audience shrugs and wheels keep spinning in the arched windows as the calendar rolls to 2000; a pet-supply website and a bouncing sock-puppet mascot, then a night stadium screen ad (JANUARY 2000) and an IPO $11 card; the NASDAQ scoreboard rolling to 5,049 RECORD (MARCH 10 2000); the CISCO box rising under a crown inside a huge bubble, ~$555 BILLION', {
    mood: 'light', Component: Peak, beats: Object.values(KP), sfx: [['s48:exuberance', 'pop', 0.05], ['s52:record', 'pop', 0.06]] }),
  makePiece('bub-maths', 'Alive redraw, s54–s58: the baker wheels his chalkboard into the Cisco server room: $555B ÷ $2.67B ≈ 208; a stack of $208 in bills beside one $1 / YR PROFIT coin sprouting a growing leaf; side by side the $10M bakery and the CISCO box, each with jars trailing behind — BAKERY AT $10M 200 YEARS = CISCO IN 2000 ~208 YEARS', {
    mood: 'light', Component: Maths, beats: Object.values(KM), sfx: [['s56:eight', 'pop', 0.06]] }),
]
