// ============================================================
// FDX part d — Federal Reserve alive redraw, s62–s86.
// fdr-print (s62–s67): "it just prints money" — half true; not the paper kind (the Treasury makes bills and coins); the Fed
//   creates reserves: buys a government bond from a big bank/dealer, pays by adding reserves to the bank's Fed account;
//   money that didn't exist a moment before — created with a few keystrokes.
// fdr-balance (s68–s72): 2020: bought huge amounts of bonds to push long-term rates down and keep credit flowing; assets grew
//   to ~$8.9T by 2022; shrank to ~$6.5T by 2025; today ~$4.6T Treasuries + ~$1.9T mortgage bonds; yes it creates money,
//   mostly as reserves inside the banking system, and it can take them back out.
// fdr-check (s73–s79): who keeps the Fed in check? independent but not unaccountable; rate decisions need no approval from the
//   President or anyone; Congress wrote its two jobs; reports to Congress twice a year; governors' 14-year terms overlap so no
//   President picks the whole board; the chair is one of the 7, chosen by the President, confirmed by the Senate; every
//   decision published — September's statement showed the vote 12–0.
// fdr-end (s80–s86): back to the 12: they set one rate via what the Fed pays and charges banks; it moves prime → Sam's card;
//   savings follow slowly unless you look; all aimed at two jobs pulling against each other; next time: floor and ceiling
//   lifted, chain moving; a quarter percent sounds tiny — the first link in a chain that ends in your wallet.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Burst, Confetti,
  Calendar, Board, Lamp, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { q_, FG, FG2, MARB, BRASS, RUST, FedHall, Dial, CCard, Committee, Table } from './a'

// # a government bond certificate
const Bond: React.FC<{ x: number; y: number; s?: number; r?: number; t?: string; o?: number }> = ({ x, y, s = 1, r = 0, t = 'U.S. TREASURY BOND', o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-150} y={-95} width={300} height={190} rx={8} fill="#F4ECD0" stroke={INK} strokeWidth={4} />
    <rect x={-136} y={-81} width={272} height={162} rx={4} fill="none" stroke={FG} strokeWidth={3} strokeDasharray="8 5" />
    <circle cx={-90} cy={20} r={30} fill={BRASS} stroke={INK} strokeWidth={3} />
    <text x={20} y={-40} textAnchor="middle" style={BB(22)} fill={FG}>{t}</text>
    {[0, 1, 2].map((k) => <path key={k} d={`M-30 ${0 + k * 24} H110`} stroke="#C8B898" strokeWidth={8} />)}
  </g>
)

// ------------------------------------------------------------ fdr-print (s62–s67)
const KR = {
  s62: 's62', brings: 's62:brings', thing: 's62:thing', people: 's62:people', say: 's62:say', prints: 's62:prints', money: 's62:money',
  s63: 's63', half: 's63:half', true: 's63:true',
  s64: 's64', paper: 's64:paper', kind: 's64:kind', treasury: 's64:treasury', makes: 's64:makes', bills: 's64:bills', coins: 's64:coins',
  s65: 's65', create: 's65:create', different: 's65:different', kind65: 's65:kind', reserves: 's65:reserves',
  s66: 's66', heres: "s66:here's", buys: 's66:buys', government: 's66:government', bond: 's66:bond', big: 's66:big', dealer: 's66:dealer', pays: 's66:pays', adding: 's66:adding', reserves66: 's66:reserves', account: 's66:account',
  s67: 's67', didnt: "s67:didn't", exist: 's67:exist', moment: 's67:moment', created: 's67:created', few: 's67:few', keystrokes: 's67:keystrokes',
}
const Print: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'rumor'], [q.s64 - 4, 'treasury'], [q.s65 - 4, 'swap'], [q.s67 - 4, 'keys']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'rumor' && (() => {
        // # gossip bubbles "THE FED JUST PRINTS MONEY!" around a cartoon press spitting bills; a stamp half TRUE half FALSE
        return <g>
          <rect width={W} height={H} fill="#F6F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B898" />
          <g transform={`translate(960 ${FL})`}><rect x={-260} y={-420} width={520} height={420} rx={20} fill="#5A6878" stroke={INK} strokeWidth={6} /><circle cx={-120} cy={-300} r={70} fill="#8A94A8" stroke={INK} strokeWidth={5} transform={`rotate(${f * 6} -120 -300)`} /><circle cx={120} cy={-300} r={70} fill="#8A94A8" stroke={INK} strokeWidth={5} transform={`rotate(${-f * 6} 120 -300)`} />{Array.from({ length: 6 }, (_, k) => { const u = ((f / 24) + k / 6) % 1; return <Bill key={k} x={lerp(0, 700, u) - 100} y={-160 - Math.sin(u * Math.PI) * 200} s={0.8} r={u * 200} /> })}</g>
          {['worker', 'guest', 'roomie'].map((w, k) => <Cast key={w} who={w} pose={act(f, [[q.s62, 'talk', 'neutral'], [q.say + k * 4, 'point', 'smiling']])} at={P(220 + k * 200, FL + 60, 0.6)} f={f + k * 5} seed={k + 2} />)}
          <Tag x={420} y={300} t="“THE FED JUST PRINTS MONEY!”" s={0.6} fill="#FFFFFF" o={0.4 + 0.6 * on(f, q.prints, 8)} />
          <g transform={`translate(1500 360) rotate(-8) scale(${pop(f, q.half)})`}><rect x={-220} y={-70} width={440} height={140} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-220} y={-70} width={220} height={140} rx={14} fill="#D8F0E4" /><text x={-110} y={24} textAnchor="middle" style={BB(60)} fill={FG}>TRUE</text><text x={110} y={24} textAnchor="middle" style={BB(60)} fill={RUST}>FALSE</text></g>
          <Tag x={1500} y={520} t="HALF TRUE" s={0.7} fill="#FFE8A8" o={on(f, q.true, 8)} />
        </g>
      })()}
      {shot === 'treasury' && (() => {
        // # the TREASURY building with a printing press (bills) and a mint (coins); the Fed next door has none
        return <g>
          <Grad id="fr-t" top="#DDE7E0" bottom="#F6F2E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          <FedHall x={1480} y={FL} s={0.8} />
          <g transform={`translate(560 ${FL})`}><rect x={-320} y={-480} width={640} height={480} fill="#D8E4D8" stroke={INK} strokeWidth={6} /><rect x={-320} y={-540} width={640} height={60} fill={FG} /><text y={-498} textAnchor="middle" style={BB(40)} fill="#FFF4D0">THE TREASURY</text>
            <g transform="translate(-150 -220)" opacity={0.4 + 0.6 * on(f, q.bills, 8)}><rect x={-110} y={-110} width={220} height={220} rx={14} fill="#5A6878" stroke={INK} strokeWidth={4} />{Array.from({ length: 3 }, (_, k) => <Bill key={k} x={0} y={-40 + k * 40 - ((f / 3) % 40)} s={0.7} />)}<text y={160} textAnchor="middle" style={BB(30)} fill={INK}>BILLS</text></g>
            <g transform="translate(150 -220)" opacity={0.4 + 0.6 * on(f, q.coins, 8)}><rect x={-110} y={-110} width={220} height={220} rx={14} fill="#8A6A4A" stroke={INK} strokeWidth={4} /><CoinStack x={0} y={60} n={Math.round(3 + (f / 8) % 6)} s={0.9} /><text y={160} textAnchor="middle" style={BB(30)} fill={INK}>COINS</text></g></g>
          <Tag x={1480} y={300} t="NOT THE PAPER KIND" s={0.6} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.paper, 8)} />
        </g>
      })()}
      {shot === 'swap' && (() => {
        // # a big dealer bank hands a GOVERNMENT BOND across a marble counter; the Fed clerk types and the bank's RESERVES counter jumps
        const t = on(f, q.bond, 20)
        const add = on(f, q.adding, 20)
        return <g>
          <Grad id="fr-s" top="#2A3A34" bottom="#44584E" />
          <rect x={0} y={700} width={W} height={380} fill={MARB} stroke={INK} strokeWidth={6} />
          <Board x={960} y={80} w={860} h={90} c="#0B2219"><text x={0} y={28} textAnchor="middle" style={BB(38)} fill={BRASS}>A DIFFERENT KIND OF MONEY: RESERVES</text></Board>
          <Cast who="investor" pose={act(f, [[q.s66, 'offer', 'neutral'], [q.pays, 'receive', 'smiling']])} at={P(360, 1010, 0.8)} f={f} seed={5} />
          <Tag x={360} y={300} t="BIG BANK / DEALER" s={0.5} fill={C.paper} o={0.4 + 0.6 * on(f, q.dealer, 8)} />
          <Bond x={lerp(520, 1200, t)} y={600 - Math.sin(t * Math.PI) * 140} s={0.8} r={-6 + 12 * t} />
          <Cast who="lawyer" pose={act(f, [[q.s66, 'idle', 'neutral'], [q.buys, 'receive', 'neutral'], [q.pays, 'typeSit', 'neutral']])} at={P(1500, 1010, 0.8)} f={f} seed={4} />
          <g transform="translate(1100 360)"><rect x={-260} y={-120} width={520} height={240} rx={14} fill="#10261E" stroke={BRASS} strokeWidth={6} /><text y={-60} textAnchor="middle" style={BB(28)} fill="#BFE0D0">BANK'S ACCOUNT AT THE FED · RESERVES</text><text y={50} textAnchor="middle" style={BB(80)} fill={BRASS}>${Math.round(lerp(500, 600, add))}M</text>{add > 0 && add < 1 && <text x={220} y={-10} style={BB(40)} fill="#8AF0B0">+</text>}</g>
        </g>
      })()}
      {shot === 'keys' && (() => {
        // # a close-up keyboard: fingers tap, a glowing +$100,000,000 appears from nothing — DIDN'T EXIST A MOMENT BEFORE
        const t = on(f, q.created, 14)
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          <g transform="translate(960 760) rotate(-6)"><rect x={-700} y={-180} width={1400} height={360} rx={24} fill="#3A4252" stroke={INK} strokeWidth={6} />{Array.from({ length: 36 }, (_, k) => { const press = Math.floor(f / 5) % 36 === k && f >= q.few; return <rect key={k} x={-660 + (k % 12) * 110} y={-150 + Math.floor(k / 12) * 110 + (press ? 8 : 0)} width={96} height={96} rx={12} fill={press ? BRASS : '#5A6478'} stroke={INK} strokeWidth={3} /> })}</g>
          <g transform={`translate(960 330) scale(${0.6 + 0.4 * t})`} opacity={0.45 + 0.55 * t}><rect x={-520} y={-110} width={1040} height={220} rx={20} fill="#10261E" stroke={BRASS} strokeWidth={8} /><text y={36} textAnchor="middle" style={BB(110)} fill="#8AF0B0">+$100,000,000</text>{Array.from({ length: 6 }, (_, k) => <Sparkle key={k} x={-500 + k * 200} y={-140 + (k % 2) * 280} s={0.8} c={BRASS} />)}</g>
          <Tag x={960} y={90} t="MONEY THAT DIDN'T EXIST A MOMENT BEFORE" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.exist, 8)} />
          <Tag x={960} y={560} t="CREATED WITH A FEW KEYSTROKES" s={0.55} fill="#FFE8A8" o={on(f, q.keystrokes, 8)} />
        </g>
      })()}
      <WGrade id="fr" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s64 - 4} /><Flash f={f} at={q.s65 - 4} /><Flash f={f} at={q.s67 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-balance (s68–s72)
const KB = {
  s68: 's68', bad: 's68:bad', times: 's68:times', twenty: 's68:twenty', bought: 's68:bought', huge: 's68:huge', bonds: 's68:bonds', push: 's68:push', long: 's68:long', rates: 's68:rates', down: 's68:down', credit: 's68:credit', flowing: 's68:flowing',
  s69: 's69', pile: 's69:pile', assets: 's69:assets', grew: 's69:grew', eight: 's69:eight', nine: 's69:nine', trillion: 's69:trillion', two: 's69:two',
  s70: 's70', shrank: 's70:shrank', back: 's70:back', five: 's70:five', six: 's70:six', half: 's70:half', trillion70: 's70:trillion',
  s71: 's71', today: 's71:today', holds: 's71:holds', four: 's71:four', six71: 's71:six', treasury: 's71:treasury', securities: 's71:securities', one: 's71:one', nine71: 's71:nine', mortgage: 's71:mortgage', bonds71: 's71:bonds',
  s72: 's72', yes: 's72:yes', creates: 's72:creates', mostly: 's72:mostly', reserves: 's72:reserves', inside: 's72:inside', banking: 's72:banking', system: 's72:system', take: 's72:take', out: 's72:out',
}
const Balance: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'y2020'], [q.s69 - 4, 'pile'], [q.s71 - 4, 'split'], [q.s72 - 4, 'valve']] as [number, string][])
  const FL = 960
  const TY = (v: number) => FL - v * 90
  return (
    <g>
      {shot === 'y2020' && (() => {
        // # 2020: stormy sky; a giant Fed vacuum hoovers bonds off the market; a LONG-TERM RATES gauge drops; a credit pipe starts flowing
        const t = span(f, q.bought, q.flowing + 10)
        return <g>
          <Grad id="fb-y" top="#4A5468" bottom="#8A94A8" />
          {Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={(k * 420 + f) % 2100 - 100} cy={140 + (k % 2) * 60} rx={180} ry={60} fill="#6A7488" />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#7A8090" />
          <Calendar x={200} y={200} top="IN" big="2020" c={RUST} s={0.8} />
          <g transform={`translate(1500 ${FL})`}><rect x={-160} y={-300} width={320} height={300} rx={30} fill={FG} stroke={INK} strokeWidth={6} /><text y={-180} textAnchor="middle" style={BB(40)} fill="#FFF4D0">THE FED</text><path d="M-160 -150 Q-400 -150 -520 -60" stroke={INK} strokeWidth={40} fill="none" /><path d="M-160 -150 Q-400 -150 -520 -60" stroke="#5A6878" strokeWidth={30} fill="none" /></g>
          {Array.from({ length: 8 }, (_, k) => { const u = ((f / 30) + k / 8) % 1; return <Bond key={k} x={lerp(300 + (k % 4) * 90, 960, u * on(f, q.bought, 8))} y={FL - 60 - (k % 3) * 40 - u * 60} s={0.4} r={u * 90} o={1 - u * 0.8} /> })}
          <Dial x={600} y={420} s={0.6} v={lerp(3, 1.2, on(f, q.down, 20))} lo={0} hi={6} label="LONG-TERM RATES" />
          <Tag x={1000} y={120} t="BAD TIMES: THE FED BOUGHT HUGE AMOUNTS OF BONDS" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.huge, 8)} />
          <Tag x={1000} y={230} t="…TO KEEP CREDIT FLOWING" s={0.55} fill="#D8F0E4" o={on(f, q.flowing, 8) * (t > 0 ? 1 : 0)} />
        </g>
      })()}
      {shot === 'pile' && (() => {
        // # the Fed's pile of assets as a tower of bond crates: grows to $8.9T (2022), then shrinks back to $6.5T (2025)
        const up = on(f, q.grew, 30), dn = on(f, q.shrank, 40)
        const v = lerp(4.2, 8.9, up) - (8.9 - 6.5) * dn
        return <g>
          <Grad id="fb-p" top="#DDE7E0" bottom="#F6F2E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          {Array.from({ length: 9 }, (_, k) => <g key={k}><path d={`M560 ${TY(k + 1)} H1360`} stroke="#D8D0C0" strokeWidth={2} /><text x={540} y={TY(k + 1) + 10} textAnchor="end" style={BB(28)} fill={INK}>${k + 1}T</text></g>)}
          {Array.from({ length: Math.ceil(v * 2) }, (_, k) => <rect key={k} x={760} y={TY((k + 1) / 2)} width={400} height={44} fill={k % 2 ? '#E8D8A8' : '#D8C890'} stroke={INK} strokeWidth={3} opacity={k + 1 > v * 2 ? (v * 2) % 1 : 1} />)}
          <Board x={1600} y={300} w={420} h={200} c="#0B2219"><text x={0} y={-40} textAnchor="middle" style={BB(32)} fill="#BFE0D0">{dn > 0.05 ? 'BY 2025' : 'BY 2022'}</text><text x={0} y={60} textAnchor="middle" style={BB(90)} fill={BRASS}>${v.toFixed(1)}T</text></Board>
          <Cast who="lawyer" pose={act(f, [[q.s69, 'carryHeavy', 'neutral'], [q.shrank, 'carry', 'neutral']])} at={P(dn > 0.05 ? 1500 : 400, FL + 60, 0.7)} f={f} seed={4} />
          <Tag x={960} y={100} t={dn > 0.05 ? 'THEN IT SHRANK THEM BACK DOWN' : 'ITS PILE OF ASSETS GREW'} s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, dn > 0.05 ? q.shrank : q.pile, 8)} />
        </g>
      })()}
      {shot === 'split' && (() => {
        // # today: two stacks — TREASURY SECURITIES $4.6T and MORTGAGE BONDS $1.9T, each with a tiny icon (Capitol / house)
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          {[['TREASURY SECURITIES', 4.6, '#2B4C8C', q.four, 620], ['MORTGAGE BONDS', 1.9, RUST, q.one, 1300]].map(([t, v, col, at, x]) => { const h = (v as number) * 140 * (0.3 + 0.7 * on(f, at as number, 18)); return <g key={t as string} transform={`translate(${x} ${FL})`}><rect x={-180} y={-h} width={360} height={h} fill={col as string} stroke={INK} strokeWidth={5} /><text y={-h - 30} textAnchor="middle" style={BB(70)} fill={INK}>${(v as number).toFixed(1)}T</text><text y={60} textAnchor="middle" style={BB(36)} fill={INK}>{t as string}</text>{t === 'MORTGAGE BONDS' ? <g transform={`translate(0 ${-h / 2})`}><path d="M-60 0 L0 -50 L60 0 V60 H-60 Z" fill="#FFF4D0" stroke={INK} strokeWidth={4} /></g> : <g transform={`translate(0 ${-h / 2})`}><ellipse cy={-20} rx={50} ry={46} fill="#FFF4D0" stroke={INK} strokeWidth={4} /><rect x={-70} y={10} width={140} height={60} fill="#FFF4D0" stroke={INK} strokeWidth={4} /></g>}</g> })}
          <Tag x={960} y={100} t="WHAT THE FED HOLDS TODAY" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.today, 8)} />
        </g>
      })()}
      {shot === 'valve' && (() => {
        // # reserves as glowing water inside a glass tank BANKING SYSTEM, with a Fed valve that pours in — and can drain out
        const lvl = 0.6 + 0.25 * on(f, q.creates, 16) - 0.3 * on(f, q.take, 20)
        return <g>
          <Grad id="fb-v" top="#24443A" bottom="#3E6457" />
          <g transform={`translate(960 ${FL - 40})`}><rect x={-420} y={-560} width={840} height={560} rx={30} fill="#DDEEF4" opacity={0.25} stroke="#BFE4F4" strokeWidth={8} /><rect x={-400} y={-540 * lvl} width={800} height={540 * lvl - 10} rx={20} fill="#5AC88A" opacity={0.75} />{Array.from({ length: 8 }, (_, k) => <circle key={k} cx={-340 + k * 95} cy={-40 - (((f / 40) + k / 8) % 1) * 480 * lvl} r={10} fill="#D8F8E4" />)}<text y={-600} textAnchor="middle" style={BB(40)} fill="#FFF4D0">THE BANKING SYSTEM</text><text y={-160} textAnchor="middle" style={BB(70)} fill="#FFFFFF">RESERVES</text></g>
          <g transform="translate(260 300)"><rect x={-40} y={-40} width={300} height={60} fill="#8A94A8" stroke={INK} strokeWidth={4} /><circle cx={100} cy={-70} r={40} fill={RUST} stroke={INK} strokeWidth={4} transform={`rotate(${f * 3} 100 -70)`} /><Tag x={100} y={-140} t="IN" s={0.45} fill="#D8F0E4" /></g>
          <g transform="translate(1660 900)" opacity={0.35 + 0.65 * on(f, q.take, 8)}><rect x={-260} y={-30} width={300} height={60} fill="#8A94A8" stroke={INK} strokeWidth={4} /><circle cx={-110} cy={-60} r={40} fill={RUST} stroke={INK} strokeWidth={4} /><Tag x={-110} y={-130} t="…AND BACK OUT" s={0.45} fill="#FFD0C8" /></g>
          <Tag x={960} y={90} t="YES, IT CREATES MONEY — MOSTLY AS RESERVES" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.yes, 8)} />
        </g>
      })()}
      <WGrade id="fb" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s69 - 4} /><Flash f={f} at={q.s71 - 4} /><Flash f={f} at={q.s72 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-check (s73–s79)
const KK = {
  s73: 's73', leaves: 's73:leaves', last: 's73:last', question: 's73:question', who: 's73:who', keeps: 's73:keeps', check: 's73:check',
  s74: 's74', independent: 's74:independent', isnt: "s74:isn't", unaccountable: 's74:unaccountable',
  s75: 's75', means: 's75:means', decisions: 's75:decisions', need: 's75:need', approval: 's75:approval', president: 's75:president', anyone: 's75:anyone', government: 's75:government',
  s76: 's76', congress: 's76:congress', wrote: 's76:wrote', jobs: 's76:jobs', reports: 's76:reports', full: 's76:full', report: 's76:report', twice: 's76:twice', year: 's76:year',
  s77: 's77', governors: 's77:governors', fourteen: 's77:fourteen', terms: 's77:terms', overlap: 's77:overlap', single: 's77:single', president77: 's77:president', whole: 's77:whole', board: 's77:board', once: 's77:once',
  s78: 's78', chair: 's78:chair', famous: 's78:famous', face: 's78:face', seven: 's78:seven', chosen: 's78:chosen', confirmed: 's78:confirmed', senate: 's78:senate',
  s79: 's79', every: 's79:every', decision: 's79:decision', published: 's79:published', september: 's79:september', statement: 's79:statement', vote: 's79:vote', twelve: 's79:twelve', zero: 's79:zero',
}
const Check: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KK)
  const shot = cut(f, [[0, 'q'], [q.s75 - 4, 'indep'], [q.s76 - 4, 'congress'], [q.s77 - 4, 'terms'], [q.s78 - 4, 'chair'], [q.s79 - 4, 'pub']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'q' && (() => {
        // # the Fed building on a balance: INDEPENDENT (left pan) vs ACCOUNTABLE (right pan) — level
        return <g>
          <Grad id="fk-q" top="#DDE7E0" bottom="#F6F2E8" />
          <g transform="translate(960 300)"><path d="M0 0 V600 M-160 600 H160" stroke={INK} strokeWidth={14} /><g transform={`rotate(${Math.sin(f / 18) * 4 * (1 - on(f, q.unaccountable, 20))})`}><path d="M-560 0 H560" stroke={INK} strokeWidth={12} />{[[-480, 'INDEPENDENT', '#D8F0E4', q.independent], [480, 'ACCOUNTABLE', '#FFE8A8', q.unaccountable]].map(([x, t, col, at]) => <g key={t as string} transform={`translate(${x} 0)`}><path d="M-120 200 L0 0 L120 200" stroke={INK} strokeWidth={4} fill="none" /><path d="M-160 200 H160 L120 250 H-120 Z" fill={BRASS} stroke={INK} strokeWidth={4} /><Tag x={0} y={150} t={t as string} s={0.5} fill={col as string} o={0.35 + 0.65 * on(f, at as number, 8)} /></g>)}</g></g>
          <FedHall x={960} y={300} s={0.35} />
          <Tag x={960} y={970} t="WHO KEEPS THE FED IN CHECK?" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.who, 8)} />
        </g>
      })()}
      {shot === 'indep' && (() => {
        // # a rate decision sheet with an empty APPROVAL box: a President's pen hovers and is waved away — NO APPROVAL NEEDED
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          <g transform="translate(760 520) rotate(-3)"><rect x={-380} y={-320} width={760} height={640} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-240} textAnchor="middle" style={BB(44)} fill={FG}>RATE DECISION</text>{Array.from({ length: 5 }, (_, k) => <path key={k} d={`M-300 ${-160 + k * 50} H300`} stroke="#D8D4C8" strokeWidth={10} />)}<rect x={-300} y={140} width={600} height={120} rx={8} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="14 8" /><text x={-280} y={180} style={BB(28)} fill={INK}>APPROVAL:</text><text y={240} textAnchor="middle" style={BB(50)} fill={FG} opacity={on(f, q.need, 10)}>NOT NEEDED</text></g>
          <g transform={`translate(${lerp(1300, 1600, on(f, q.need, 16))} ${lerp(600, 380, on(f, q.need, 16))}) rotate(${-30 + 50 * on(f, q.need, 16)})`}><rect x={-14} y={-160} width={28} height={220} rx={10} fill="#2A2E3A" /><path d="M-14 60 L0 100 L14 60 Z" fill={BRASS} /></g>
          <Tag x={1500} y={760} t="PRESIDENT · ANYONE IN GOVERNMENT" s={0.5} fill="#FFD0C8" o={0.4 + 0.6 * on(f, q.president, 8)} />
          <Tag x={960} y={90} t="INDEPENDENT: RATE DECISIONS NEED NO SIGN-OFF" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.means, 8)} />
        </g>
      })()}
      {shot === 'congress' && (() => {
        // # a hearing room: the Fed chair at a witness table with a thick REPORT, Congress on a raised dais; TWICE A YEAR
        return <g>
          <Grad id="fk-c" top="#5A4A3A" bottom="#8A7458" />
          <rect x={0} y={260} width={W} height={180} fill="#6A4A2A" stroke={INK} strokeWidth={5} />
          {['investor', 'lawyer', 'owner', 'guest', 'investorF', 'investor', 'lawyer'].map((w, k) => <Cast key={k} who={w} pose={act(f, [[0, 'idle', 'neutral'], [q.reports + k * 3, 'nodA', 'neutral']])} at={P(260 + k * 230, 300, 0.36)} f={f + k * 7} seed={k + 1} />)}
          <Tag x={960} y={330} t="CONGRESS" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.congress, 8)} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#5A3A24" />
          <Table x={960} y={820} w={700} />
          <Cast who="investorF" pose={act(f, [[q.s76, 'read', 'neutral'], [q.reports, 'explain', 'neutral']])} at={P(960, 1000, 0.75)} f={f} seed={4} />
          <g transform={`translate(1220 790) scale(${pop(f, q.report)})`}><rect x={-80} y={-30} width={160} height={40} fill={FG} stroke={INK} strokeWidth={4} /><rect x={-80} y={-60} width={160} height={30} fill="#2B4C8C" stroke={INK} strokeWidth={4} /><text y={-4} textAnchor="middle" style={BB(20)} fill="#FFFFFF">FULL REPORT</text></g>
          <Calendar x={260} y={620} top="REPORTS" big="2× YR" c={RUST} s={0.7} />
          <Tag x={1620} y={620} t="CONGRESS WROTE ITS TWO JOBS" s={0.45} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.wrote, 8)} />
        </g>
      })()}
      {shot === 'terms' && (() => {
        // # seven staggered 14-year bars on a timeline; a President's 4-year window highlights only a couple of starts
        const X = (y: number) => 260 + (y - 2020) * 50
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          {Array.from({ length: 7 }, (_, k) => <g key={k} opacity={0.35 + 0.65 * on(f, q.terms + k * 3, 8)}><rect x={X(2020 + k * 2)} y={260 + k * 80} width={14 * 50 * on(f, q.terms + k * 3, 14)} height={54} rx={10} fill={FG} stroke={INK} strokeWidth={3} /><text x={X(2020 + k * 2) - 20} y={300 + k * 80} textAnchor="end" style={BB(28)} fill={INK}>GOV {k + 1}</text></g>)}
          <rect x={X(2028)} y={220} width={200} height={620} fill="#FFE8A8" opacity={0.5 * on(f, q.single, 10)} stroke={RUST} strokeWidth={4} strokeDasharray="12 8" />
          <text x={X(2028) + 100} y={880} textAnchor="middle" style={BB(32)} fill={RUST} opacity={on(f, q.single, 10)}>ONE PRESIDENT'S TERM</text>
          {[2020, 2030, 2040, 2050].map((y) => <text key={y} x={X(y)} y={940} textAnchor="middle" style={BB(30)} fill={INK}>{y}</text>)}
          <Tag x={960} y={110} t="14-YEAR TERMS THAT OVERLAP" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.fourteen, 8)} />
          <Tag x={1560} y={200} t="NO PRESIDENT PICKS THE WHOLE BOARD" s={0.45} fill="#FFD0C8" o={on(f, q.whole, 8)} />
        </g>
      })()}
      {shot === 'chair' && (() => {
        // # spotlight finds the chair among the seven governors; badges CHOSEN BY THE PRESIDENT · CONFIRMED BY THE SENATE
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          <path d={`M960 0 L${1160} 980 H760 Z`} fill="#FFF4C8" opacity={0.25 + 0.15 * on(f, q.chair, 12)} />
          {Array.from({ length: 7 }, (_, k) => <g key={k} opacity={k === 3 ? 1 : 0.45}><Cast who={['investor', 'lawyer', 'owner', 'investorF', 'guest', 'investor', 'lawyer'][k]} pose={act(f, [[0, k === 3 ? 'confident' : 'idle', 'smiling']])} at={P(300 + k * 220, 990, k === 3 ? 0.62 : 0.5)} f={f + k * 6} seed={k + 1} /></g>)}
          <Tag x={960} y={120} t="THE CHAIR — ONE OF THE SEVEN GOVERNORS" s={0.6} fill={BRASS} o={0.4 + 0.6 * on(f, q.seven, 8)} />
          <g transform={`translate(560 360) rotate(-6) scale(${pop(f, q.chosen)})`}><rect x={-200} y={-40} width={400} height={80} rx={12} fill="#2B4C8C" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(30)} fill="#FFFFFF">CHOSEN BY THE PRESIDENT</text></g>
          <g transform={`translate(1360 360) rotate(6) scale(${pop(f, q.confirmed)})`}><rect x={-200} y={-40} width={400} height={80} rx={12} fill={FG} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(30)} fill="#FFFFFF">CONFIRMED BY THE SENATE</text></g>
        </g>
      })()}
      {shot === 'pub' && (() => {
        // # the published September statement on a big screen and phone feeds; the vote line highlighted: 12–0
        return <g>
          <Grad id="fk-p" top="#DDE7E0" bottom="#F6F2E8" />
          <g transform="translate(860 520)"><rect x={-560} y={-380} width={1120} height={700} rx={20} fill="#2A2E3A" /><rect x={-530} y={-350} width={1060} height={640} fill="#FFFFFF" /><rect x={-530} y={-350} width={1060} height={70} fill={FG} /><text x={-500} y={-302} style={BB(34)} fill="#FFF4D0">FEDERAL RESERVE · PRESS RELEASE · SEPTEMBER</text>{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M-480 ${-220 + k * 50} H${480 - (k % 3) * 120}`} stroke="#D8D4C8" strokeWidth={14} />)}<rect x={-490} y={110} width={980} height={110} rx={10} fill="#FFE8A8" opacity={on(f, q.vote, 10)} /><text x={-470} y={185} style={BB(56)} fill={INK} opacity={0.4 + 0.6 * on(f, q.vote, 10)}>VOTING FOR THE ACTION: 12 · AGAINST: 0</text></g>
          {[0, 1].map((k) => <g key={k} transform={`translate(${1620} ${260 + k * 380}) rotate(${k ? 6 : -6})`} opacity={0.4 + 0.6 * on(f, q.published + k * 8, 8)}><rect x={-110} y={-170} width={220} height={340} rx={24} fill="#2A2E3A" /><rect x={-96} y={-150} width={192} height={300} fill="#EAF4FF" /><text y={-60} textAnchor="middle" style={BB(24)} fill={INK}>FED DECISION</text><text y={10} textAnchor="middle" style={BB(56)} fill={FG}>12–0</text></g>)}
          <Tag x={860} y={70} t="EVERY DECISION IS PUBLISHED" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.published, 8)} />
        </g>
      })()}
      <WGrade id="fk" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s75 - 4} /><Flash f={f} at={q.s76 - 4} /><Flash f={f} at={q.s77 - 4} /><Flash f={f} at={q.s78 - 4} /><Flash f={f} at={q.s79 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-end (s80–s86)
const KE = {
  s80: 's80', back: 's80:back', twelve: 's80:twelve', people: 's80:people',
  s81: 's81', set: 's81:set', rate: 's81:rate', setting: 's81:setting', pays: 's81:pays', banks: 's81:banks', charges: 's81:charges',
  s82: 's82', moves: 's82:moves', prime: 's82:prime', sams: "s82:sam's", credit: 's82:credit', card: 's82:card', soon: 's82:soon', after: 's82:after',
  s83: 's83', savings: 's83:savings', follow: 's83:follow', slowly: 's83:slowly', unless: 's83:unless', looking: 's83:looking', better: 's83:better',
  s84: 's84', aimed: 's84:aimed', two: 's84:two', jobs: 's84:jobs', pull: 's84:pull', against: 's84:against', steady: 's84:steady', prices: 's84:prices',
  s85: 's85', next: 's85:next', hear: 's85:hear', raised: 's85:raised', rates: 's85:rates', know: 's85:know', happened: 's85:happened', lifted: 's85:lifted', floor: 's85:floor', ceiling: 's85:ceiling', chain: 's85:chain', started: 's85:started', moving: 's85:moving',
  s86: 's86', quarter: 's86:quarter', percent: 's86:percent', sounds: 's86:sounds', tiny: 's86:tiny', first: 's86:first', link: 's86:link', chain86: 's86:chain', ends: 's86:ends', wallet: 's86:wallet',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'room'], [q.s82 - 4, 'flow'], [q.s84 - 4, 'tug'], [q.s85 - 4, 'tv'], [q.s86 - 4, 'wallet']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'room' && (() => {
        // # back to the twelve at the long table; above them two brass beams: WHAT THE FED PAYS (floor) and WHAT IT CHARGES (ceiling)
        return <g>
          <Grad id="fe-r" top="#2A4A3E" bottom="#466A5C" />
          <Window id="fe-w1" x={200} y={90} w={260} h={260} /><Window id="fe-w2" x={1460} y={90} w={260} h={260} />
          <rect x={560} y={230} width={800} height={30} rx={8} fill={RUST} stroke={INK} strokeWidth={4} opacity={0.4 + 0.6 * on(f, q.charges, 8)} /><text x={960} y={215} textAnchor="middle" style={BB(30)} fill="#FFF4D0" opacity={0.4 + 0.6 * on(f, q.charges, 8)}>WHAT IT CHARGES BANKS</text>
          <rect x={560} y={400} width={800} height={30} rx={8} fill="#5AC88A" stroke={INK} strokeWidth={4} opacity={0.4 + 0.6 * on(f, q.pays, 8)} /><text x={960} y={470} textAnchor="middle" style={BB(30)} fill="#FFF4D0" opacity={0.4 + 0.6 * on(f, q.pays, 8)}>WHAT IT PAYS BANKS</text>
          <circle cx={960} cy={330 + Math.sin(f / 8) * 30} r={30} fill={BRASS} stroke={INK} strokeWidth={4} />
          <Committee f={f} y={850} />
          <Table x={960} y={800} w={1500} />
          <Tag x={960} y={60} t="BACK TO THOSE TWELVE PEOPLE" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.back, 8)} />
        </g>
      })()}
      {shot === 'flow' && (() => {
        // # a fast lane FED RATE → PRIME → SAM'S CARD (zoom arrows) and a slow lane → SAVINGS (snail), Sam shopping around
        const t = span(f, q.s82, q.after + 10)
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          {[['FED RATE', 260, FG], ['PRIME', 760, RUST], ["SAM'S CARD", 1260, '#2B4C8C']].map(([n, x, col], k) => <g key={n as string} transform={`translate(${x} 360)`} opacity={0.35 + 0.65 * clamp01(t * 3 - k)}><rect x={-170} y={-70} width={340} height={140} rx={16} fill={col as string} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(44)} fill="#FFFFFF">{n as string}</text>{k < 2 && <path d="M180 0 H320 l-20 -16 v32 Z" fill={BRASS} stroke={INK} strokeWidth={3} />}</g>)}
          <g transform="translate(0 740)" opacity={0.35 + 0.65 * on(f, q.savings, 8)}><path d="M260 0 H1500" stroke="#C8C0AC" strokeWidth={40} /><g transform={`translate(${lerp(300, 700, span(f, q.s83, q.better + 20))} -20)`}><path d="M-50 20 Q-50 -50 0 -50 Q50 -50 50 0 Q50 20 0 20 Z" fill="#C8A060" stroke={INK} strokeWidth={4} /><path d="M-70 20 H80" stroke="#8A9A6A" strokeWidth={14} strokeLinecap="round" /></g><Tag x={1500} y={-90} t="SAVINGS: SLOWLY — UNLESS YOU LOOK" s={0.45} fill="#D8F0E4" /></g>
          <Cast who="buyer" pose={act(f, [[q.s82, 'shock', 'worried'], [q.looking, 'lookFar', 'smiling']])} at={P(1660, FL + 60, 0.7)} f={f} seed={3} />
        </g>
      })()}
      {shot === 'tug' && (() => {
        // # the tug-of-war again from far: JOBS vs STEADY PRICES, the dial on the rope steadied by a brass hand
        const k = Math.sin(f / 10) * 30
        return <g>
          <Grad id="fe-t" top="#BFD8EE" bottom="#F4F0E6" />
          <rect x={0} y={FL - 80} width={W} height={H - FL + 80} fill="#C8C0AC" />
          <path d={`M200 ${FL - 200} H1720`} stroke="#B8905A" strokeWidth={14} />
          {['worker', 'roomie', 'guest'].map((w, i) => <Cast key={w} who={w} pose={act(f, [[q.s84, 'pull', 'neutral']])} at={P(280 + i * 140 + k, FL, 0.5)} f={f + i * 5} seed={i + 2} flip />)}
          {['buyer', 'investorF', 'owner'].map((w, i) => <Cast key={w} who={w} pose={act(f, [[q.s84, 'pull', 'neutral']])} at={P(1360 + i * 140 + k, FL, 0.5)} f={f + i * 5} seed={i + 5} />)}
          <Dial x={960 + k} y={FL - 200} s={0.45} v={3.75} label="" />
          <Tag x={420} y={300} t="JOBS" s={0.8} fill="#D8F0E4" o={0.4 + 0.6 * on(f, q.jobs, 8)} />
          <Tag x={1500} y={300} t="STEADY PRICES" s={0.8} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.steady, 8)} />
          <Tag x={960} y={120} t="ALL AIMED AT TWO JOBS THAT PULL AGAINST EACH OTHER" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.aimed, 8)} />
        </g>
      })()}
      {shot === 'tv' && (() => {
        // # you on the sofa, TV says FED RAISES RATES; a thought bubble shows floor + ceiling lifting and the chain moving
        const t = on(f, q.lifted, 20)
        return <g>
          <Grad id="fe-v" top="#F8E8D0" bottom="#FFF6EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8865A" />
          <g transform="translate(400 520)"><rect x={-260} y={-170} width={520} height={330} rx={16} fill="#2A2E3A" /><rect x={-236} y={-148} width={472} height={260} fill="#1E3A5A" /><rect x={-236} y={60} width={472} height={52} fill={RUST} /><text y={96} textAnchor="middle" style={BB(34)} fill="#FFFFFF">FED RAISES RATES</text><g transform="translate(0 -40)"><FedHall x={0} y={60} s={0.3} /></g><rect x={-40} y={160} width={80} height={60} fill="#5A3A24" /></g>
          <Cast who="hero" pose={act(f, [[q.s85, 'relax', 'neutral'], [q.know, 'thumbsUp', 'smiling'], [q.chain, 'explain', 'smiling']])} at={P(900, FL + 60, 0.85)} f={f} />
          <g transform="translate(1400 400)" opacity={0.35 + 0.65 * on(f, q.know, 10)}><ellipse rx={420} ry={260} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle cx={-360} cy={240} r={30} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={-420} cy={320} r={18} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
            <rect x={-300} y={-110 - 60 * t} width={600} height={24} rx={6} fill={RUST} stroke={INK} strokeWidth={3} /><rect x={-300} y={-10 - 60 * t} width={600} height={24} rx={6} fill="#5AC88A" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-50 - 60 * t} r={20} fill={BRASS} stroke={INK} strokeWidth={3} />
            {Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={-240 + k * 120} cy={140} rx={56} ry={30} fill="none" stroke={BRASS} strokeWidth={12} opacity={on(f, q.started + k * 4, 6)} transform={`rotate(${Math.sin(f / 5 + k) * 10 * on(f, q.moving, 8)} ${-240 + k * 120} 140)`} />)}</g>
          <Tag x={960} y={90} t="NEXT TIME: FLOOR AND CEILING LIFTED — THE CHAIN STARTS MOVING" s={0.5} fill={C.paper} o={0.4 + 0.6 * on(f, q.lifted, 8)} />
        </g>
      })()}
      {shot === 'wallet' && (() => {
        // # finale: a tiny 0.25% coin as the first brass link; the chain unrolls across the frame and ends in your wallet, which clicks shut
        const t = span(f, q.first, q.wallet + 10)
        return <g>
          <Grad id="fe-w" top="#1F4A3A" bottom="#3A6A58" />
          <g transform={`translate(240 540) scale(${0.7 + 0.3 * pop(f, q.quarter)})`}><circle r={80} fill={BRASS} stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" style={BB(44)} fill={INK}>0.25%</text></g>
          {Array.from({ length: 9 }, (_, k) => <ellipse key={k} cx={400 + k * 130} cy={540 + Math.sin(f / 12 + k) * 12} rx={70} ry={36} fill="none" stroke={BRASS} strokeWidth={18} opacity={clamp01(t * 10 - k)} transform={`rotate(${k % 2 ? 90 : 0} ${400 + k * 130} ${540})`} />)}
          <g transform="translate(1680 540)"><rect x={-150} y={-100} width={300} height={200} rx={24} fill="#6A3A24" stroke={INK} strokeWidth={6} /><rect x={-150} y={-100} width={300} height={80} rx={24} fill="#8A5234" stroke={INK} strokeWidth={6} transform={`rotate(${-30 * (1 - on(f, q.wallet, 10))} -150 -60)`} /><text y={60} textAnchor="middle" style={BB(36)} fill="#FFE8C8">YOUR WALLET</text></g>
          <Burst f={f} at={q.wallet} x={1680} y={480} c={BRASS} />
          <Tag x={960} y={180} t="A QUARTER OF A PERCENT SOUNDS TINY…" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.sounds, 8)} />
          <Tag x={960} y={880} t="…BUT IT'S THE FIRST LINK IN A CHAIN THAT ENDS IN YOUR WALLET" s={0.5} fill={BRASS} o={on(f, q.first, 8)} />
        </g>
      })()}
      <WGrade id="fe" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s82 - 4} /><Flash f={f} at={q.s84 - 4} /><Flash f={f} at={q.s85 - 4} /><Flash f={f} at={q.s86 - 4} />
    </g>
  )
}

export const FDX_D = [
  makePiece('fdr-print', 'Alive redraw, s62–s67: three gossiping neighbours beside a clanking printing press spitting bills, “THE FED JUST PRINTS MONEY!”, and a half-green half-red TRUE | FALSE stamp, HALF TRUE; THE TREASURY building with a BILLS press and a COINS mint next to the marble Fed, NOT THE PAPER KIND; in a dark-green vault a big-bank dealer slides a U.S. TREASURY BOND across a marble counter to a Fed clerk who types while a board BANK\'S ACCOUNT AT THE FED · RESERVES jumps $500M → $600M; a keyboard close-up where keys flash brass and a glowing +$100,000,000 appears from nothing, MONEY THAT DIDN\'T EXIST A MOMENT BEFORE — CREATED WITH A FEW KEYSTROKES', {
    mood: 'light', Component: Print, beats: Object.values(KR), sfx: [['s63:half', 'pop', 0.05], ['s67:keystrokes', 'tick', 0.05]] }),
  makePiece('fdr-balance', 'Alive redraw, s68–s72: IN 2020 under storm clouds a giant green THE FED vacuum hoovers bond certificates off the street while a LONG-TERM RATES dial drops, …TO KEEP CREDIT FLOWING; a tower of bond crates rises on a $1T–$9T wall to $8.9T BY 2022 as a clerk hauls crates, then shrinks back to $6.5T BY 2025; WHAT THE FED HOLDS TODAY — a blue $4.6T TREASURY SECURITIES stack with a Capitol icon and a red $1.9T MORTGAGE BONDS stack with a house; a glowing green RESERVES tank THE BANKING SYSTEM with an IN valve pouring and an …AND BACK OUT drain, YES, IT CREATES MONEY — MOSTLY AS RESERVES', {
    mood: 'light', Component: Balance, beats: Object.values(KB), sfx: [['s69:trillion', 'pop', 0.05], ['s72:out', 'tick', 0.05]] }),
  makePiece('fdr-check', 'Alive redraw, s73–s79: a brass balance with INDEPENDENT and ACCOUNTABLE pans settling level over a tiny Fed, WHO KEEPS THE FED IN CHECK?; a RATE DECISION sheet whose APPROVAL box reads NOT NEEDED as a President\'s pen is swept away; a wood-panelled hearing — CONGRESS on the dais, the chair testifying with a FULL REPORT, REPORTS 2× YR, CONGRESS WROTE ITS TWO JOBS; seven staggered green 14-year bars GOV 1…7 with a dashed ONE PRESIDENT\'S TERM window, NO PRESIDENT PICKS THE WHOLE BOARD; a spotlight on the chair among seven, CHOSEN BY THE PRESIDENT · CONFIRMED BY THE SENATE; a PRESS RELEASE · SEPTEMBER on a big screen with the line VOTING FOR THE ACTION: 12 · AGAINST: 0 highlighted and two phones showing 12–0', {
    mood: 'light', Component: Check, beats: Object.values(KK), sfx: [['s74:unaccountable', 'tick', 0.05], ['s79:zero', 'pop', 0.05]] }),
  makePiece('fdr-end', 'Alive redraw, s80–s86: back in the green room the twelve sit at the long table under a red WHAT IT CHARGES BANKS beam and a green WHAT IT PAYS BANKS beam with the brass rate ball bouncing between; a fast lane FED RATE → PRIME → SAM\'S CARD and a slow snail lane SAVINGS: SLOWLY — UNLESS YOU LOOK; the tug-of-war JOBS vs STEADY PRICES from afar; you on the sofa as the TV says FED RAISES RATES and your thought bubble lifts the floor and ceiling and sets a brass chain moving; a 0.25% coin becomes the first link of a chain that unrolls across the frame into YOUR WALLET which snaps shut, A QUARTER OF A PERCENT SOUNDS TINY… BUT IT\'S THE FIRST LINK IN A CHAIN THAT ENDS IN YOUR WALLET', {
    mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s85:moving', 'tick', 0.05], ['s86:wallet', 'pop', 0.06]] }),
]
