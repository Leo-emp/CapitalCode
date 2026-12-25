// ============================================================
// RTX part a — Retirement accounts (401k, IRA, Roth) alive redraw, s1–s20.
// rtr-hook (s1–s7): the 401k form at work, alphabet soup (IRA, Roth), letters decide whether pay goes to you, taxes or
//   nowhere, saying no to $1,380 from your employer, built for ordinary paychecks, no tax code needed, the 6-step road.
// rtr-box (s8–s10): step 1: a retirement account is a container (box) with its own tax rules; inside: funds holding
//   stocks + bonds; why does the box matter? taxes.
// rtr-yearly (s11–s16): normal account → dividends/interest taxed every year; $100 dividends, part to tax right away;
//   inside the box all $100 stays and keeps working, untouched growth; in return, rules on when money comes out;
//   every account answers 2 questions: who gives you the box, when do you pay the tax.
// rtr-401k (s17–s20): step 2: a 401k is a box your employer offers (a section of the US tax code); meet Jordan (made up),
//   27, $46,000/yr; offer: put in up to 6%, company adds 50¢ per $1; 6% = $2,760, half = $1,380 on top.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Confetti, Burst,
  Calendar, Board, Lamp, Window, Phone, Laptop, Plant, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'

export const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// # palette for this video: warm office oranges + a teal "retirement box"
export const BOX = '#2FA39A'
export const BOX2 = '#1E7A72'
export const TAXR = '#E0533D'

// # the retirement "box": a teal crate with a label plate and an optional open lid
export const RBox: React.FC<{ x: number; y: number; s?: number; label?: string; open?: number; col?: string; children?: React.ReactNode }> = ({ x, y, s = 1, label = 'RETIREMENT BOX', open = 0, col = BOX, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-180} width={400} height={180} rx={12} fill="#16504A" />
    {children}
    <rect x={-210} y={-170} width={420} height={170} rx={14} fill={col} stroke={INK} strokeWidth={6} opacity={0.92} />
    {[0, 1, 2].map((k) => <path key={k} d={`M-210 ${-120 + k * 50} H210`} stroke={BOX2} strokeWidth={4} opacity={0.5} />)}
    <rect x={-150} y={-120} width={300} height={70} rx={10} fill="#F8F4EA" stroke={INK} strokeWidth={4} />
    <text y={-74} textAnchor="middle" style={BB(30)} fill={INK}>{label}</text>
    <g transform={`translate(-214 -170) rotate(${-open * 70})`}><rect x={0} y={-30} width={428} height={34} rx={10} fill={BOX2} stroke={INK} strokeWidth={6} /></g>
  </g>
)

// # a simple "tax bite": a red pair of scissors snipping
export const Snip: React.FC<{ x: number; y: number; s?: number; f: number; o?: number }> = ({ x, y, s = 1, f, o = 1 }) => {
  const a = 14 + Math.sin(f / 3) * 12
  return o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g transform={`rotate(${-a})`}><path d="M0 0 L110 -8 L110 8 Z" fill="#C8CCD4" stroke={INK} strokeWidth={3} /><circle cx={-34} cy={-10} r={22} fill="none" stroke={TAXR} strokeWidth={10} /></g>
      <g transform={`rotate(${a})`}><path d="M0 0 L110 -8 L110 8 Z" fill="#DADDE4" stroke={INK} strokeWidth={3} /><circle cx={-34} cy={10} r={22} fill="none" stroke={TAXR} strokeWidth={10} /></g>
      <text x={40} y={-40} textAnchor="middle" style={BB(30)} fill={TAXR}>TAX</text>
    </g>
  )
}

// # an office backdrop shared by several shots
export const Office: React.FC<{ id: string; FL: number; f: number }> = ({ id, FL, f }) => (
  <g>
    <Grad id={id} top="#FCE9D2" bottom="#F6DABA" />
    <Window id={`${id}-w`} x={1460} y={120} w={360} h={300} />
    {[0, 1, 2].map((k) => <rect key={k} x={120 + k * 170} y={170} width={130} height={170} rx={6} fill={['#F4C27A', '#9FC8E8', '#E89A8A'][k]} stroke={INK} strokeWidth={4} />)}
    <Plant x={1820} y={FL} s={1.1} />
    <rect x={0} y={FL} width={W} height={H - FL} fill="#B98A5E" />
    <Lamp x={960} y={0} s={1} on={0.6 + 0.4 * Math.abs(Math.sin(f / 60))} />
  </g>
)

// ------------------------------------------------------------ rtr-hook (s1–s7)
const KH = {
  s1: 's1', k401a: 's1:401k', and1: 's1:and', handed: 's1:handed', form: 's1:form', work: 's1:work', asks: 's1:asks', much: 's1:much', pay: 's1:pay', picked: 's1:picked', number: 's1:number', hoped: 's1:hoped',
  s2: 's2', someone: 's2:someone', mentions: 's2:mentions', ira: 's2:ira', roth: 's2:roth', suddenly: 's2:suddenly', sounds: 's2:sounds', alphabet: 's2:alphabet', soup: 's2:soup', right: 's2:right',
  s3: 's3', letters: 's3:letters', decide: 's3:decide', real: 's3:real', whether: 's3:whether', goes: 's3:goes', you3: 's3:you', taxes: 's3:taxes', nowhere: 's3:nowhere', all3: 's3:all',
  s4: 's4', imagine: 's4:imagine', employer: 's4:employer', offering: 's4:offering', add: 's4:add', dollars: 's4:dollars', account: 's4:account', saying: 's4:saying', no: 's4:no', knowing: 's4:knowing',
  s5: 's5', thinking: 's5:thinking', stuff: 's5:stuff', people: 's5:people', lots: 's5:lots', money: 's5:money', invest: 's5:invest', isnt: "s5:isn't", accounts: 's5:accounts', built: 's5:built', ordinary: 's5:ordinary', paychecks: 's5:paychecks',
  s6: 's6', need: "s6:need", read: 's6:read', tax: 's6:tax', code: 's6:code', understand: 's6:understand', okay: 's6:okay',
  s7: 's7', account7: 's7:account', really7: 's7:really', how7: 's7:how', today: 's7:today', step: 's7:step', retirement: 's7:retirement', match: 's7:match', adds: 's7:adds', traditional: 's7:traditional', rules: 's7:rules', getting: 's7:getting', pieces: 's7:pieces', together: 's7:together',
}
const Hook: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KH)
  const shot = cut(f, [[0, 'form'], [q.s2 - 4, 'soup'], [q.s3 - 4, 'three'], [q.s4 - 4, 'match'], [q.s5 - 4, 'ordinary'], [q.s6 - 4, 'code'], [q.s7 - 4, 'road']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'form' && (() => {
        // # you at the office desk with a 401(k) enrollment form; the % box gets a nervous scribbled number
        const pct = Math.round(lerp(1, 5, span(f, q.picked, q.hoped)))
        return <g>
          <Office id="rth-o" FL={FL} f={f} />
          <rect x={300} y={700} width={1000} height={40} fill="#8A5A34" stroke={INK} strokeWidth={5} /><rect x={340} y={740} width={30} height={200} fill="#6A4424" /><rect x={1230} y={740} width={30} height={200} fill="#6A4424" />
          <Laptop x={520} y={700} s={0.8} />
          <Cast who="hero" pose={act(f, [[q.s1, 'read', 'neutral'], [q.asks, 'think', 'neutral'], [q.picked, 'nervous', 'worried'], [q.hoped, 'shrug', 'neutral']])} at={P(1460, FL + 70, 0.82)} f={f} />
          <g transform={`translate(960 430) rotate(-3) scale(${0.85 + 0.15 * pop(f, q.form)})`}><rect x={-230} y={-260} width={460} height={520} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><rect x={-230} y={-260} width={460} height={70} fill={BOX} /><text y={-212} textAnchor="middle" style={BB(36)} fill="#FFFFFF">401(k) ENROLLMENT</text>
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M-190 ${-140 + k * 44} H${140 - (k % 2) * 80}`} stroke="#C8CCD4" strokeWidth={8} />)}
            <text x={-190} y={70} style={BB(30)} fill={INK}>HOW MUCH OF YOUR PAY?</text>
            <rect x={-80} y={100} width={160} height={100} rx={10} fill="#FFF6D8" stroke={INK} strokeWidth={5} /><text y={176} textAnchor="middle" style={BB(70)} fill={TAXR} opacity={on(f, q.picked, 6)}>{pct}%</text></g>
          <Tag x={960} y={90} t="THAT FORM AT WORK…" s={0.7} fill={C.paper} o={0.4 + 0.6 * on(f, q.form, 8)} />
        </g>
      })()}
      {shot === 'soup' && (() => {
        // # a bowl of alphabet soup: 401(k), IRA, ROTH letters bob in the broth; a co-worker chimes in; you scratch your head
        const words = [['401(k)', q.s2, -180], ['IRA', q.ira, 10], ['ROTH', q.roth, 190]] as [string, number, number][]
        return <g>
          <Office id="rth-s" FL={FL} f={f} />
          <Cast who="worker" pose={act(f, [[q.s2, 'talk', 'smiling'], [q.roth, 'explain', 'smiling']])} at={P(300, FL + 70, 0.75)} f={f} seed={2} />
          <Cast who="hero" pose={act(f, [[q.s2, 'idle', 'neutral'], [q.suddenly, 'scratchHead', 'worried']])} at={P(1620, FL + 70, 0.78)} f={f} />
          <g transform="translate(960 640)"><ellipse cx={0} cy={0} rx={380} ry={90} fill="#E8A050" stroke={INK} strokeWidth={6} /><path d="M-380 0 Q-360 260 0 280 Q360 260 380 0" fill="#F4F0EA" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={0} rx={350} ry={74} fill="#F0B460" />
            {words.map(([t, at, x], k) => <g key={t} transform={`translate(${x} ${-10 + Math.sin(f / 9 + k) * 10 - 140 * (1 - on(f, at, 12))}) scale(${0.4 + 0.6 * on(f, at, 10)})`}><text textAnchor="middle" style={BB(80)} fill="#FFF4D0" stroke={INK} strokeWidth={3}>{t}</text></g>)}
            {Array.from({ length: 10 }, (_, k) => <text key={k} x={-300 + k * 64} y={30 + (k % 2) * 16} textAnchor="middle" style={BB(30)} fill="#FFF4D0" opacity={0.8}>{'ABCDEFGHKR'[k]}</text>)}
            {Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${-150 + k * 100} -110 q20 -40 0 -80 q-20 -40 0 -80`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.5} transform={`translate(0 ${-(f % 40)})`} />)}</g>
          <Tag x={960} y={130} t="ALPHABET SOUP?" s={0.9} fill={C.paper} o={0.3 + 0.7 * on(f, q.alphabet, 8)} />
        </g>
      })()}
      {shot === 'three' && (() => {
        // # a paycheck at the top splits into three pipes: YOU (piggy bank), TAXES (government building), NOWHERE (hole)
        const ends = [['TO YOU', q.you3, 400, BOX], ['TO TAXES', q.taxes, 960, TAXR], ['NOWHERE AT ALL', q.nowhere, 1520, '#8A8A96']] as [string, number, number, string][]
        return <g>
          <rect width={W} height={H} fill="#F6EFE4" />
          <g transform="translate(960 190)"><rect x={-260} y={-80} width={520} height={160} rx={14} fill="#E8F6E8" stroke={INK} strokeWidth={6} /><text y={-20} textAnchor="middle" style={BB(36)} fill={INK}>YOUR PAY</text><text y={44} textAnchor="middle" style={BB(56)} fill="#2A8A4A">$ $ $</text></g>
          {ends.map(([t, at, x, col]) => <g key={t} opacity={0.3 + 0.7 * on(f, at, 10)}><path d={`M960 270 Q960 420 ${x} 560`} stroke={col} strokeWidth={26} fill="none" />{Array.from({ length: 3 }, (_, k) => { const u = ((f / 40) + k / 3) % 1; return <Coin key={k} x={lerp(960, x, u)} y={270 + 290 * u - Math.sin(u * Math.PI) * 30} s={0.5} o={on(f, at, 8)} /> })}
            <g transform={`translate(${x} 760)`}>{t === 'TO YOU' && <g><ellipse rx={150} ry={110} fill="#F4A8B8" stroke={INK} strokeWidth={6} /><circle cx={110} cy={-40} r={14} fill={INK} /><rect x={-30} y={-116} width={60} height={14} fill={INK} /></g>}{t === 'TO TAXES' && <g><path d="M-170 -60 L0 -170 L170 -60 Z" fill="#E8E0D0" stroke={INK} strokeWidth={6} /><rect x={-150} y={-60} width={300} height={170} fill="#F4EEE4" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-120 + k * 70} y={-40} width={30} height={140} fill="#D8D0C0" />)}</g>}{t === 'NOWHERE AT ALL' && <g><ellipse rx={160} ry={50} fill="#2A2A34" /><text y={-80} textAnchor="middle" style={BB(80)} fill="#8A8A96">?</text></g>}<Tag x={0} y={190} t={t} s={0.6} fill={C.paper} /></g></g>)}
          <Tag x={960} y={60} t="THESE FEW LETTERS DECIDE SOMETHING REAL" s={0.6} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.letters, 8)} />
        </g>
      })()}
      {shot === 'match' && (() => {
        // # the boss holds out a money bag of $1,380 — you wave it off without even looking
        const amt = Math.round(lerp(690, 1380, span(f, q.offering, q.dollars + 10)))
        return <g>
          <Office id="rth-m" FL={FL} f={f} />
          <Cast who="owner" pose={act(f, [[q.s4, 'offer', 'smiling'], [q.no, 'shock', 'worried']])} at={P(560, FL + 70, 0.82)} f={f} seed={5} />
          <Cast who="hero" pose={act(f, [[q.s4, 'read', 'neutral'], [q.saying, 'crossNoA', 'neutral'], [q.knowing, 'crossNoB', 'neutral']])} at={P(1400, FL + 70, 0.82)} f={f} />
          <g transform={`translate(880 560) scale(${0.8 + 0.2 * pop(f, q.offering)})`}><path d="M-120 0 Q-150 -150 -60 -200 L-40 -230 H40 L60 -200 Q150 -150 120 0 Z" fill="#C8A060" stroke={INK} strokeWidth={6} /><text y={-70} textAnchor="middle" style={BB(70)} fill={INK}>$</text>{Array.from({ length: 4 }, (_, k) => <Sparkle key={k} x={-120 + k * 80} y={-250 + (k % 2) * 30} s={0.6} o={0.5 + 0.5 * Math.sin(f / 5 + k)} c={C.gold} />)}</g>
          <Board x={880} y={200} w={560} h={150} c="#1E2A2A"><text x={0} y={28} textAnchor="middle" style={BB(80)} fill={C.gold}>+${amt.toLocaleString('en-US')}</text></Board>
          <Tag x={1400} y={380} t="NO THANKS" s={0.7} fill="#FFD0C8" o={on(f, q.saying, 8)} />
          <Tag x={960} y={1010} t="…WITHOUT EVEN KNOWING IT" s={0.6} fill={C.paper} o={on(f, q.knowing, 8)} />
        </g>
      })()}
      {shot === 'ordinary' && (() => {
        // # a top hat with a red cross ("lots of money") — then a whole row of ordinary workers each holding a paycheck
        const s = on(f, q.isnt, 12)
        return <g>
          <Grad id="rth-or" top="#FFE0B8" bottom="#FFF6E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C89A6A" />
          <g transform={`translate(960 ${lerp(420, 240, s)}) scale(${lerp(1.2, 0.6, s)})`}><rect x={-120} y={-220} width={240} height={220} fill="#2A2A34" stroke={INK} strokeWidth={6} /><rect x={-200} y={-10} width={400} height={30} rx={10} fill="#2A2A34" /><rect x={-120} y={-60} width={240} height={30} fill={C.gold} /><text y={-110} textAnchor="middle" style={BB(60)} fill={C.gold}>$$$</text><path d="M-220 -240 L220 40 M220 -240 L-220 40" stroke={TAXR} strokeWidth={18} opacity={s} /></g>
          {['worker', 'buyer', 'investorF', 'guest', 'roomie'].map((w, k) => <g key={w} opacity={0.55 + 0.45 * on(f, q.ordinary + k * 3, 6)}><Cast who={w} pose={act(f, [[q.s5, 'hold', 'smiling']])} at={P(260 + k * 350, FL + 70, 0.6)} f={f + k * 7} seed={k + 1} /><g transform={`translate(${330 + k * 350} 680) rotate(-6)`}><rect x={-60} y={-34} width={120} height={68} rx={6} fill="#E8F6E8" stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(28)} fill="#2A8A4A">PAY</text></g></g>)}
          <Tag x={960} y={90} t={f >= q.isnt ? 'BUILT FOR ORDINARY PAYCHECKS' : 'ONLY FOR PEOPLE WITH LOTS OF MONEY?'} s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, f >= q.isnt ? q.built : q.thinking, 8)} />
        </g>
      })()}
      {shot === 'code' && (() => {
        // # a towering stack of TAX CODE books gets a big green "NOT NEEDED" stamp; you give a thumbs up
        return <g>
          <rect width={W} height={H} fill="#F2ECE2" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B98A5E" />
          {Array.from({ length: 9 }, (_, k) => <g key={k} transform={`translate(${620 + (k % 2) * 16} ${FL - 40 - k * 80})`} opacity={on(f, q.s6 + k * 2, 4)}><rect x={-220} y={-40} width={440} height={80} rx={6} fill={['#8A2A2A', '#2A4A8A', '#3A6A3A'][k % 3]} stroke={INK} strokeWidth={4} /><rect x={-200} y={-30} width={400} height={8} fill={C.gold} /><text y={18} textAnchor="middle" style={BB(30)} fill="#FFF4D0">U.S. TAX CODE · VOL {k + 1}</text></g>)}
          <g transform={`translate(620 520) rotate(-10) scale(${pop(f, q.understand)})`}><rect x={-280} y={-70} width={560} height={140} rx={12} fill="none" stroke="#2A8A4A" strokeWidth={12} /><text y={26} textAnchor="middle" style={BB(72)} fill="#2A8A4A">NOT NEEDED</text></g>
          <Cast who="hero" pose={act(f, [[q.s6, 'idle', 'neutral'], [q.understand, 'thumbsUp', 'smiling']])} at={P(1400, FL + 70, 0.85)} f={f} />
          <Tag x={1400} y={200} t="YOU DON'T NEED TO READ THE TAX CODE" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.read, 8)} />
        </g>
      })()}
      {shot === 'road' && (() => {
        // # a winding path of six signposts — the roadmap for today; a little walker strolls along it
        const stops = [['WHAT IT REALLY IS', q.retirement], ['401(k) + MATCH', q.match], ['WHAT AN IRA ADDS', q.adds], ['TRADITIONAL vs ROTH', q.traditional], ['GETTING MONEY OUT', q.getting], ['HOW IT FITS', q.together]] as [string, number][]
        const pts = stops.map((_, k) => [220 + k * 300, 760 - (k % 2) * 200] as [number, number])
        const u = clamp01(span(f, q.retirement, q.together + 20)) * 5
        const i = Math.min(4, Math.floor(u)), r = u - i
        return <g>
          <Grad id="rth-r" top="#BFE4F4" bottom="#F4FAEA" />
          <rect x={0} y={560} width={W} height={520} fill="#B8D890" />
          <path d={`M${pts.map((p) => p.join(' ')).join(' L')}`} stroke="#E8D4A8" strokeWidth={60} fill="none" strokeLinejoin="round" />
          {stops.map(([t, at], k) => <g key={t} transform={`translate(${pts[k][0]} ${pts[k][1]})`} opacity={0.35 + 0.65 * on(f, at, 8)}><rect x={-6} y={-200} width={12} height={200} fill="#6A4424" /><g transform={`translate(0 -220) scale(${0.85 + 0.15 * pop(f, at)})`}><rect x={-140} y={-40} width={280} height={80} rx={10} fill={k % 2 ? BOX : '#F4C27A'} stroke={INK} strokeWidth={4} /><text y={12} textAnchor="middle" style={BB(28)} fill={k % 2 ? '#FFFFFF' : INK}>{t}</text></g><text y={50} textAnchor="middle" style={BB(40)} fill={INK}>{k + 1}</text></g>)}
          <Mini x={lerp(pts[i][0], pts[i + 1][0], r)} y={lerp(pts[i][1], pts[i + 1][1], r) - 30} s={4} c={C.blue} bob={f} />
          <Tag x={960} y={90} t="TODAY, STEP BY STEP" s={0.8} fill={C.paper} o={0.4 + 0.6 * on(f, q.step, 8)} />
        </g>
      })()}
      <WGrade id="rth" tint="#FFB86B" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s2 - 4} /><Flash f={f} at={q.s3 - 4} /><Flash f={f} at={q.s4 - 4} /><Flash f={f} at={q.s5 - 4} /><Flash f={f} at={q.s6 - 4} /><Flash f={f} at={q.s7 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-box (s8–s10)
const KB = {
  s8: 's8', step: 's8:step', one: 's8:one', isnt: "s8:isn't", investment: 's8:investment', itself: 's8:itself', container: 's8:container', box: 's8:box', own: 's8:own', tax: 's8:tax', rules: 's8:rules',
  s9: 's9', inside: 's9:inside', choose: 's9:choose', hold: 's9:hold', usually: 's9:usually', funds: 's9:funds', own9: 's9:own', lots: 's9:lots', stocks: 's9:stocks', bonds: 's9:bonds',
  s10: 's10', why: 's10:why', box10: 's10:box', matter: 's10:matter', because: 's10:because', taxes: 's10:taxes',
}
const BoxP: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KB)
  const shot = cut(f, [[0, 'box'], [q.s9 - 4, 'fill'], [q.s10 - 4, 'why']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'box' && (() => {
        // # STEP 1: "an investment?" card gets crossed — a big teal crate drops in: A CONTAINER, with OWN TAX RULES stamped on the lid
        const drop = on(f, q.container, 14)
        return <g>
          <rect width={W} height={H} fill="#F2F6F4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D4CC" />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 1 · WHAT IT REALLY IS</text></Board>
          <g transform="translate(420 520)" opacity={0.4 + 0.6 * on(f, q.investment, 8)}><rect x={-200} y={-120} width={400} height={240} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d="M-150 60 L-60 -10 L20 30 L150 -80" stroke="#2A8A4A" strokeWidth={14} fill="none" /><text y={100} textAnchor="middle" style={BB(32)} fill={INK}>AN INVESTMENT?</text><path d="M-220 -140 L220 140" stroke={TAXR} strokeWidth={16} opacity={on(f, q.itself, 8)} /></g>
          <RBox x={1260} y={lerp(300, FL - 20, 0.35 + 0.65 * drop)} s={1.3} label="A CONTAINER" />
          <g transform={`translate(1260 ${FL - 330}) rotate(-6) scale(${pop(f, q.rules)})`}><rect x={-190} y={-44} width={380} height={88} rx={10} fill="#FFF8E0" stroke={TAXR} strokeWidth={8} /><text y={18} textAnchor="middle" style={BB(48)} fill={TAXR}>OWN TAX RULES</text></g>
          <Tag x={1260} y={260} t="LIKE A BOX" s={0.6} fill={C.paper} o={on(f, q.box, 8)} />
        </g>
      })()}
      {shot === 'fill' && (() => {
        // # you drop a FUND card into the open box — little stock-chart and bond-certificate tiles spill inside
        const items = [['STOCKS', q.stocks, '#2A8A4A'], ['BONDS', q.bonds, '#3A6EC8']] as [string, number, string][]
        return <g>
          <rect width={W} height={H} fill="#EEF4F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D4CC" />
          <Cast who="hero" pose={act(f, [[q.s9, 'hold', 'neutral'], [q.choose, 'think', 'neutral'], [q.funds, 'reachDown', 'smiling']])} at={P(420, FL + 70, 0.82)} f={f} />
          <RBox x={1100} y={FL - 10} s={1.5} open={0.6 + 0.4 * on(f, q.s9, 10)}>
            {Array.from({ length: 12 }, (_, k) => { const it = items[k % 2]; return <g key={k} transform={`translate(${-160 + (k % 6) * 64} ${-40 - Math.floor(k / 6) * 50})`} opacity={on(f, it[1] + Math.floor(k / 2) * 2, 6)}><rect x={-26} y={-20} width={52} height={40} rx={5} fill={it[2]} stroke={INK} strokeWidth={2} /></g> })}
          </RBox>
          <g transform={`translate(${lerp(640, 1100, on(f, q.funds, 20))} ${lerp(520, 700, on(f, q.funds, 20))}) rotate(${on(f, q.funds, 20) * 20})`}><rect x={-120} y={-70} width={240} height={140} rx={12} fill="#FFF4C8" stroke={INK} strokeWidth={5} /><text y={-10} textAnchor="middle" style={BB(44)} fill={INK}>FUND</text><text y={40} textAnchor="middle" style={BB(24)} fill={C.grey}>OWNS LOTS OF…</text></g>
          {items.map(([t, at, col], k) => <g key={t} transform={`translate(${1500 + k * 0} ${300 + k * 160})`} opacity={0.35 + 0.65 * on(f, at, 8)}><rect x={-150} y={-56} width={300} height={112} rx={14} fill={col} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(48)} fill="#FFFFFF">{t}</text></g>)}
          <Tag x={960} y={100} t="INSIDE THE BOX, YOU CHOOSE WHAT TO HOLD" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.inside, 8)} />
        </g>
      })()}
      {shot === 'why' && (() => {
        // # the box under a spotlight; a giant "?" hops off it and turns into a red TAXES stamp
        const s = on(f, q.taxes, 10)
        return <g>
          <rect width={W} height={H} fill="#1E2430" />
          <path d="M960 0 L640 940 H1280 Z" fill="#FFF4C8" opacity={0.12} />
          <ellipse cx={960} cy={940} rx={360} ry={50} fill="#FFF4C8" opacity={0.2} />
          <RBox x={960} y={930} s={1.3} />
          <g transform={`translate(960 ${340 - Math.abs(Math.sin(f / 8)) * 30 * (1 - s)}) scale(${1 - s * 0.4})`} opacity={1 - s}><text textAnchor="middle" style={BB(260)} fill={C.gold}>?</text></g>
          <g transform={`translate(960 340) rotate(-8) scale(${pop(f, q.taxes)})`}><rect x={-260} y={-90} width={520} height={180} rx={16} fill="none" stroke={TAXR} strokeWidth={14} /><text y={44} textAnchor="middle" style={BB(130)} fill={TAXR}>TAXES</text></g>
          <Tag x={960} y={90} t="WHY DOES THE BOX MATTER?" s={0.75} fill={C.paper} o={0.4 + 0.6 * on(f, q.why, 8)} />
        </g>
      })()}
      <WGrade id="rtb" tint="#7AE0C8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s9 - 4} /><Flash f={f} at={q.s10 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-yearly (s11–s16)
const KY = {
  s11: 's11', normal: 's11:normal', investing: 's11:investing', account: 's11:account', earn: 's11:earn', way: 's11:way', dividends: 's11:dividends', interest: 's11:interest', taxed: 's11:taxed', every: 's11:every', year: 's11:year',
  s12: 's12', say: 's12:say', fund: 's12:fund', pays: 's12:pays', dividends12: 's12:dividends', normal12: 's12:normal', part: 's12:part', tax: 's12:tax', away: 's12:away',
  s13: 's13', inside: 's13:inside', retirement: 's13:retirement', stays: 's13:stays', keeps: 's13:keeps', working: 's13:working',
  s14: 's14', yearly: 's14:yearly', doesnt: "s14:doesn't", happen: 's14:happen', earnings: 's14:earnings', growing: 's14:growing', untouched: 's14:untouched',
  s15: 's15', return: 's15:return', comes: 's15:comes', rules: 's15:rules', allowed: 's15:allowed', take: 's15:take', out: 's15:out',
  s16: 's16', every16: 's16:every', answers: 's16:answers', two: 's16:two', questions: 's16:questions', who: 's16:who', gives: 's16:gives', box: 's16:box', when: 's16:when', pay: 's16:pay', tax16: 's16:tax',
}
const Yearly: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KY)
  const shot = cut(f, [[0, 'normal'], [q.s12 - 4, 'hundred'], [q.s13 - 4, 'inbox'], [q.s15 - 4, 'rules'], [q.s16 - 4, 'two']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'normal' && (() => {
        // # an open tray NORMAL ACCOUNT; each year a calendar flips, dividend/interest coins pop up — and the tax scissors snip a slice
        const yr = Math.floor(clamp01(span(f, q.taxed, q.year + 30)) * 4)
        return <g>
          <rect width={W} height={H} fill="#F6F2EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <g transform="translate(760 860)"><path d="M-380 -160 H380 L340 0 H-340 Z" fill="#E8E0D0" stroke={INK} strokeWidth={6} /><text y={-50} textAnchor="middle" style={BB(40)} fill={INK}>NORMAL INVESTING ACCOUNT</text></g>
          {[['DIVIDENDS', q.dividends, 560], ['INTEREST', q.interest, 960]].map(([t, at, x]) => <g key={t as string} opacity={0.55 + 0.45 * on(f, at as number, 8)}>{Array.from({ length: 4 }, (_, k) => { const u = ((f / 30) + k / 4) % 1; return <Coin key={k} x={(x as number) + (k - 1.5) * 40} y={680 - u * 180} s={0.7} o={1 - u} /> })}<Tag x={x as number} y={420} t={t as string} s={0.55} fill="#FFF4C8" /></g>)}
          <Calendar x={1500} y={300} top="YEAR" big={`${yr + 1}`} c={C.red} s={0.9} />
          <Snip x={1300} y={620} s={1.4} f={f} o={0.3 + 0.7 * on(f, q.taxed, 8)} />
          <Tag x={1500} y={520} t="TAXED EVERY SINGLE YEAR" s={0.6} fill="#FFD0C8" o={on(f, q.taxed, 8)} />
        </g>
      })()}
      {shot === 'hundred' && (() => {
        // # a fund hands over a crisp $100 bill of dividends; in the normal tray the scissors cut a piece off right away
        const cutp = on(f, q.tax, 12)
        return <g>
          <rect width={W} height={H} fill="#FBF6EC" />
          <g transform="translate(360 540)"><rect x={-180} y={-160} width={360} height={320} rx={20} fill="#FFF4C8" stroke={INK} strokeWidth={6} /><text y={-80} textAnchor="middle" style={BB(56)} fill={INK}>FUND</text><path d="M-120 80 L-40 0 L40 40 L120 -60" stroke="#2A8A4A" strokeWidth={12} fill="none" /></g>
          <g transform={`translate(${lerp(560, 1000, on(f, q.pays, 18))} 540)`}><rect x={-220} y={-100} width={440} height={200} rx={12} fill="#BEE6B0" stroke={INK} strokeWidth={6} /><circle r={60} fill="#9AD08A" stroke={INK} strokeWidth={4} /><text y={22} textAnchor="middle" style={BB(70)} fill={INK}>$100</text>
            <g transform={`translate(${130 + cutp * 120} ${cutp * 160}) rotate(${cutp * 30})`} opacity={on(f, q.tax, 4)}><rect x={-90} y={-100} width={90} height={200} fill="#BEE6B0" stroke={TAXR} strokeWidth={6} /></g></g>
          <Snip x={1300} y={420} s={1.3} f={f} o={on(f, q.part, 8)} />
          <Tag x={1000} y={260} t="$100 OF DIVIDENDS THIS YEAR" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.dividends12, 8)} />
          <Tag x={1100} y={860} t="NORMAL ACCOUNT: PART GOES TO TAX RIGHT AWAY" s={0.55} fill="#FFD0C8" o={on(f, q.part, 8)} />
        </g>
      })()}
      {shot === 'inbox' && (() => {
        // # inside the teal box all $100 stays; coins stack and multiply year after year — "NO YEARLY TAX" — scissors bounce off a glass lid
        const g = span(f, q.keeps, q.untouched + 20)
        const n = Math.round(lerp(2, 14, g))
        return <g>
          <Grad id="rty-ib" top="#E0F4EE" bottom="#F6FBF8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8D4C8" />
          <RBox x={760} y={FL - 10} s={1.8} open={0}>
            {Array.from({ length: n }, (_, k) => <CoinStack key={k} x={-170 + (k % 7) * 56} y={-10 - Math.floor(k / 7) * 70} n={3 + (k % 3)} s={0.55} />)}
          </RBox>
          <g transform={`translate(1360 ${320 + Math.abs(Math.sin(f / 7)) * 60})`}><Snip x={0} y={0} s={1.2} f={f} o={on(f, q.yearly, 8)} /><path d="M-40 120 L40 160 M40 120 L-40 160" stroke={TAXR} strokeWidth={10} opacity={on(f, q.doesnt, 8)} /></g>
          <Board x={1460} y={700} w={520} h={180} c="#16504A"><text x={0} y={-20} textAnchor="middle" style={BB(40)} fill="#BFF4E8">ALL $100 STAYS IN</text><text x={0} y={50} textAnchor="middle" style={BB(40)} fill={C.gold}>AND KEEPS WORKING</text></Board>
          <Tag x={760} y={140} t={f >= q.s14 ? 'NO YEARLY TAX — GROWING UNTOUCHED' : 'INSIDE A RETIREMENT BOX'} s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, f >= q.s14 ? q.yearly : q.inside, 8)} />
        </g>
      })()}
      {shot === 'rules' && (() => {
        // # the box gets a padlock with a clock face; a little hand reaching for the money is stopped by a RULES tag
        return <g>
          <rect width={W} height={H} fill="#F2F6F4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8D4CC" />
          <RBox x={860} y={FL - 10} s={1.6} />
          <g transform={`translate(860 ${FL - 200}) scale(${0.6 + 0.4 * pop(f, q.rules)})`}><path d="M-60 -40 V-90 A60 60 0 0 1 60 -90 V-40" stroke="#8A8A96" strokeWidth={18} fill="none" /><rect x={-90} y={-50} width={180} height={150} rx={16} fill={C.gold} stroke={INK} strokeWidth={6} /><circle cy={26} r={48} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d={`M0 26 L0 -10 M0 26 L${Math.cos(f / 10) * 30} ${26 + Math.sin(f / 10) * 30}`} stroke={INK} strokeWidth={6} /></g>
          <Cast who="hero" pose={act(f, [[q.s15, 'reachUp', 'neutral'], [q.allowed, 'stop', 'worried']])} at={P(1480, FL + 70, 0.8)} f={f} />
          <Tag x={860} y={300} t="RULES ABOUT WHEN YOU CAN TAKE MONEY OUT" s={0.6} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.rules, 8)} />
          <Tag x={860} y={160} t="IN RETURN…" s={0.7} fill={C.paper} o={on(f, q.return, 8)} />
        </g>
      })()}
      {shot === 'two' && (() => {
        // # two giant question cards flip up: WHO GIVES YOU THE BOX? (an employer handing a box) · WHEN DO YOU PAY THE TAX? (now/later clock)
        return <g>
          <rect width={W} height={H} fill="#1E2A30" />
          {[['WHO GIVES YOU THE BOX?', q.who, 520], ['WHEN DO YOU PAY THE TAX?', q.when, 1400]].map(([t, at, x], k) => <g key={t as string} transform={`translate(${x} 560) scale(${0.8 + 0.2 * on(f, at as number, 10)})`} opacity={0.6 + 0.4 * on(f, at as number, 10)}><rect x={-380} y={-300} width={760} height={600} rx={30} fill={k ? '#FFF4C8' : '#E0F4EE'} stroke={INK} strokeWidth={8} /><text y={-200} textAnchor="middle" style={BB(80)} fill={INK}>{k + 1}</text>
            {k === 0 ? <RBox x={0} y={140} s={0.9} /> : <g transform="translate(0 40)"><circle r={130} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><path d={`M0 0 L0 -90 M0 0 L${Math.cos(f / 8) * 80} ${Math.sin(f / 8) * 80}`} stroke={INK} strokeWidth={10} /><text x={-200} y={10} textAnchor="middle" style={BB(40)} fill={INK}>NOW</text><text x={210} y={10} textAnchor="middle" style={BB(40)} fill={INK}>LATER</text></g>}
            <text y={250} textAnchor="middle" style={BB(44)} fill={INK}>{t as string}</text></g>)}
          <Tag x={960} y={90} t="EVERY ACCOUNT ANSWERS JUST TWO QUESTIONS" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.two, 8)} />
        </g>
      })()}
      <WGrade id="rty" tint="#FFB86B" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s12 - 4} /><Flash f={f} at={q.s13 - 4} /><Flash f={f} at={q.s15 - 4} /><Flash f={f} at={q.s16 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ rtr-401k (s17–s20)
const KK = {
  s17: 's17', k401b: 's17:401k', box17: 's17:box', employer: 's17:employer', offers: 's17:offers', strange: 's17:strange', name: 's17:name', comes: 's17:comes', section: 's17:section', tax: 's17:tax', code: 's17:code',
  s18: 's18', meet: 's18:meet', jordan: 's18:jordan', madeup: 's18:madeup', example: 's18:example', earns: 's18:earns', year: 's18:year',
  s19: 's19', company: "s19:company", makes: 's19:makes', offer: 's19:offer', put: 's19:put', percent: 's19:percent', pay: 's19:pay', add: 's19:add', cents: 's19:cents', every: 's19:every', dollar: 's19:dollar',
  s20: 's20', n2760: 's20:2760', dollars20b: 's20:dollars#2', dollars20: 's20:dollars', percent20: 's20:percent', half: 's20:half', added: 's20:added', company20: 's20:company', top: 's20:top',
}
const K401: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KK)
  const shot = cut(f, [[0, 'code'], [q.s18 - 4, 'jordan'], [q.s19 - 4, 'offer'], [q.s20 - 4, 'math']] as [number, string][])
  const FL = 940
  return (
    <g>
      {shot === 'code' && (() => {
        // # STEP 2: the boss hands a teal box across the desk; a fat tax-code book flips open at a tab labeled SECTION 401(k)
        return <g>
          <Office id="rtk-c" FL={FL} f={f} />
          <Board x={960} y={90} w={820} h={100} c={C.navy}><text x={0} y={32} textAnchor="middle" style={BB(44)} fill={C.gold}>STEP 2 · THE 401(k)</text></Board>
          <Cast who="owner" pose={act(f, [[q.s17, 'offer', 'smiling']])} at={P(380, FL + 70, 0.8)} f={f} seed={5} />
          <RBox x={lerp(620, 820, on(f, q.offers, 20))} y={760} s={0.8} label="401(k)" />
          <g transform="translate(1400 600)" opacity={0.35 + 0.65 * on(f, q.strange, 8)}><path d="M-300 -180 L0 -150 L300 -180 V200 L0 230 L-300 200 Z" fill="#FFFDF4" stroke={INK} strokeWidth={6} /><path d="M0 -150 V230" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M-260 ${-100 + k * 50} H-40 M40 ${-100 + k * 50} H260`} stroke="#D8D4C8" strokeWidth={8} />)}
            <g transform={`translate(150 -10) scale(${pop(f, q.section)})`}><rect x={-140} y={-50} width={280} height={100} rx={10} fill="#FFE14A" stroke={INK} strokeWidth={5} /><text y={-6} textAnchor="middle" style={BB(28)} fill={INK}>U.S. TAX CODE</text><text y={34} textAnchor="middle" style={BB(40)} fill={INK}>§ 401(k)</text></g></g>
          <Tag x={1400} y={900} t="THE STRANGE NAME = A SECTION OF THE TAX CODE" s={0.5} fill={C.paper} o={on(f, q.section, 8)} />
        </g>
      })()}
      {shot === 'jordan' && (() => {
        // # Jordan waves hello at their desk; name card JORDAN · 27 · MADE-UP EXAMPLE and a salary board counting to $46,000
        const sal = Math.round(lerp(20000, 46000, span(f, q.earns, q.year + 10)) / 100) * 100
        return <g>
          <Office id="rtk-j" FL={FL} f={f} />
          <rect x={900} y={720} width={760} height={36} fill="#8A5A34" stroke={INK} strokeWidth={5} /><Laptop x={1280} y={720} s={0.7} />
          <Cast who="worker" pose={act(f, [[q.s18, 'waveA', 'smiling'], [q.jordan, 'waveB', 'smiling'], [q.earns, 'present', 'smiling']])} at={P(620, FL + 70, 0.9)} f={f} seed={2} />
          <g transform={`translate(620 280) scale(${0.85 + 0.15 * pop(f, q.jordan)})`}><rect x={-240} y={-70} width={480} height={140} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} /><text y={-6} textAnchor="middle" style={BB(56)} fill={INK}>JORDAN · 27</text><text y={46} textAnchor="middle" style={BB(28)} fill={C.grey}>A MADE-UP EXAMPLE</text></g>
          <Board x={1300} y={420} w={560} h={190} c="#1E2A2A"><text x={0} y={-24} textAnchor="middle" style={BB(34)} fill="#BFF4E8">EARNS A YEAR</text><text x={0} y={60} textAnchor="middle" style={BB(84)} fill={C.gold}>${sal.toLocaleString('en-US')}</text></Board>
        </g>
      })()}
      {shot === 'offer' && (() => {
        // # the company's offer poster: PUT IN UP TO 6% — WE ADD 50¢ FOR EVERY $1; coin pairs: Jordan's dollar + the company's half-dollar
        return <g>
          <Office id="rtk-o" FL={FL} f={f} />
          <Cast who="owner" pose={act(f, [[q.s19, 'present', 'smiling'], [q.add, 'point', 'smiling']])} at={P(300, FL + 70, 0.8)} f={f} seed={5} />
          <g transform="translate(940 400)"><rect x={-380} y={-250} width={760} height={500} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={8} /><rect x={-380} y={-250} width={760} height={90} rx={20} fill={BOX} /><text y={-190} textAnchor="middle" style={BB(44)} fill="#FFFFFF">THE COMPANY'S OFFER</text>
            <text y={-60} textAnchor="middle" style={BB(56)} fill={INK} opacity={0.35 + 0.65 * on(f, q.put, 8)}>PUT IN UP TO 6% OF PAY</text>
            <text y={40} textAnchor="middle" style={BB(56)} fill="#2A8A4A" opacity={0.35 + 0.65 * on(f, q.add, 8)}>WE ADD 50¢</text>
            <text y={120} textAnchor="middle" style={BB(46)} fill={INK} opacity={0.35 + 0.65 * on(f, q.every, 8)}>FOR EVERY $1 YOU PUT IN</text></g>
          {Array.from({ length: 4 }, (_, k) => <g key={k} transform={`translate(${720 + k * 160} 820)`} opacity={on(f, q.dollar + k * 5, 6)}><Coin x={-24} y={0} s={0.9} /><Coin x={34} y={-30} s={0.6} c="#9AD0F0" /></g>)}
          <Cast who="worker" pose={act(f, [[q.s19, 'read', 'neutral'], [q.cents, 'thumbsUp', 'smiling']])} at={P(1640, FL + 70, 0.78)} f={f} seed={2} />
        </g>
      })()}
      {shot === 'math' && (() => {
        // # the maths as blocks: 6% × $46,000 = $2,760 (Jordan's stack); half of it = $1,380 drops on top from the company
        const t = on(f, q.half, 18)
        return <g>
          <rect width={W} height={H} fill="#F6F2EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B8A0" />
          <g transform="translate(560 300)"><text textAnchor="middle" style={BB(70)} fill={INK}>6% × $46,000</text><text y={100} textAnchor="middle" style={BB(90)} fill="#2A8A4A" opacity={0.35 + 0.65 * on(f, q.s20 + 20, 10)}>= $2,760</text></g>
          <g transform={`translate(1200 ${FL})`}><rect x={-160} y={-360} width={320} height={360} fill="#9AD08A" stroke={INK} strokeWidth={6} /><text y={-170} textAnchor="middle" style={BB(56)} fill={INK}>$2,760</text><text y={40} textAnchor="middle" style={BB(28)} fill={INK}>FROM JORDAN</text>
            <g transform={`translate(0 ${lerp(-900, -360, 0.25 + 0.75 * t)})`}><rect x={-160} y={-180} width={320} height={180} fill={C.gold} stroke={INK} strokeWidth={6} /><text y={-70} textAnchor="middle" style={BB(56)} fill={INK}>+$1,380</text></g></g>
          <Burst f={f} at={q.half + 18} x={1200} y={FL - 540} r={160} />
          <Cast who="worker" pose={act(f, [[q.s20, 'measure', 'neutral'], [q.added, 'celebrate', 'smiling']])} at={P(1680, FL + 70, 0.7)} f={f} seed={2} />
          <Tag x={1200} y={150} t="ADDED BY THE COMPANY, ON TOP" s={0.6} fill="#FFE8A8" o={on(f, q.added, 8)} />
        </g>
      })()}
      <WGrade id="rtk" tint="#FFB86B" tintO={0.05} vig={0.34} />
      <Flash f={f} at={q.s18 - 4} /><Flash f={f} at={q.s19 - 4} /><Flash f={f} at={q.s20 - 4} />
    </g>
  )
}

export const RTX_A = [
  makePiece('rtr-hook', 'Alive redraw, s1–s7: you at an office desk reading a 401(k) ENROLLMENT form, HOW MUCH OF YOUR PAY? with a nervous scribbled %; a steaming bowl of alphabet soup where 401(k), IRA and ROTH rise out of the broth while a co-worker explains and you scratch your head, ALPHABET SOUP?; YOUR PAY splits down three pipes TO YOU (piggy bank), TO TAXES (government building), NOWHERE AT ALL (dark hole); the boss holds out a sparkling money bag +$1,380 and you cross your arms NO THANKS; a crossed-out rich man\'s top hat over five ordinary workers holding PAY slips, BUILT FOR ORDINARY PAYCHECKS; a tower of U.S. TAX CODE volumes stamped NOT NEEDED; a winding path of six signposts WHAT IT REALLY IS · 401(k) + MATCH · WHAT AN IRA ADDS · TRADITIONAL vs ROTH · GETTING MONEY OUT · HOW IT FITS', {
    mood: 'light', Component: Hook, beats: Object.values(KH), sfx: [['s4:offering', 'pop', 0.05], ['s6:understand', 'pop', 0.05]] }),
  makePiece('rtr-box', 'Alive redraw, s8–s10: STEP 1 · WHAT IT REALLY IS — an AN INVESTMENT? chart card gets a red cross while a teal crate drops in labeled A CONTAINER with an OWN TAX RULES stamp; you drop a FUND card into the open box as green STOCKS and blue BONDS tiles fill it; the box under a dark spotlight, a bouncing gold ? turns into a red TAXES stamp, WHY DOES THE BOX MATTER?', {
    mood: 'light', Component: BoxP, beats: Object.values(KB), sfx: [['s8:rules', 'pop', 0.05], ['s10:taxes', 'pop', 0.06]] }),
  makePiece('rtr-yearly', 'Alive redraw, s11–s16: a NORMAL INVESTING ACCOUNT tray where DIVIDENDS and INTEREST coins pop up as a YEAR calendar flips and red TAX scissors snip, TAXED EVERY SINGLE YEAR; a FUND hands over a $100 bill and the scissors cut a slice off it, PART GOES TO TAX RIGHT AWAY; inside the teal box coin stacks multiply while the scissors bounce off, ALL $100 STAYS IN AND KEEPS WORKING, NO YEARLY TAX — GROWING UNTOUCHED; a clock padlock on the box stops your reaching hand, RULES ABOUT WHEN YOU CAN TAKE MONEY OUT; two big cards 1 WHO GIVES YOU THE BOX? and 2 WHEN DO YOU PAY THE TAX? (NOW/LATER clock)', {
    mood: 'light', Component: Yearly, beats: Object.values(KY), sfx: [['s12:tax', 'tick', 0.05], ['s16:two', 'pop', 0.05]] }),
  makePiece('rtr-401k', 'Alive redraw, s17–s20: STEP 2 · THE 401(k) — the boss slides a teal 401(k) box across the office while a tax-code book opens on a yellow tab § 401(k); Jordan waves at their desk under a name card JORDAN · 27 · A MADE-UP EXAMPLE as a board counts up to $46,000 a year; THE COMPANY\'S OFFER poster PUT IN UP TO 6% OF PAY · WE ADD 50¢ · FOR EVERY $1 YOU PUT IN with coin pairs appearing; 6% × $46,000 = $2,760 as a green block, then a gold +$1,380 block drops on top with a burst and Jordan cheers, ADDED BY THE COMPANY, ON TOP', {
    mood: 'light', Component: K401, beats: Object.values(KK), sfx: [['s18:jordan', 'pop', 0.05], ['s20:half', 'pop', 0.06]] }),
]
