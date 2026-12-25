// ---------------------------------------------------------------- s44–s60: Windows and the shares
// A) s44–s45 a beige PC with a dark C:\> screen and typed command lines; NOVEMBER 1985; on "Windows" the screen turns into
//            boxes and a pointer; a mouse slides onto the desk on "mouse".
// B) s46–s48 MARCH 1986: a share certificate $21 A SHARE; a money bag $61 MILLION RAISED; a little price board climbs
//            from $21 to $28 on "twenty-eight" (END OF DAY ONE).
// C) s49–s55 your one share; on "pizza" a round pizza is cut into more slices (SAME PIZZA); seven ×2 chips then two
//            ×1.5 chips stamp on their words; the share multiplies into a grid of 288 tickets (288 SHARES); a $523 price
//            tag (NOV 12, 2026); the grid turns into a cash stack ABOUT $150,000 with a dividend coin set aside (crossed).
// D) s56–s60 a boxed WINDOWS 95 with stacks of boxes rising (1 MILLION+ IN 4 DAYS); a Word page and a spreadsheet
//            (OFFICE); rows of office desks each with a PC light up on "every desk"; a storm cloud on "problem".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Arrow, BB, Bag, Cal, Cash, Coin, Cross, Defs, Desk, Doc, G, Grain, K, MONO, Mark, PC, Shade, Tag, WinGlyph, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  type44: 's44:type', commands44: 's44:commands', dark44: 's44:dark', screen44: 's44:screen',
  november45: 's45:november', eightyfive45: 's45:eightyfive', windows45: 's45:windows', boxes45: 's45:boxes', pointer45: 's45:pointer', mouse45: 's45:mouse',
  march46: 's46:march', eightysix46: 's46:eightysix', shares46: 's46:shares', public46: 's46:public',
  share47: 's47:share', twentyone47: 's47:twentyone', raised47: 's47:raised', sixtyone47: 's47:sixtyone',
  first48: 's48:first', day48: 's48:day', climbed48: 's48:climbed', twentyeight48: 's48:twentyeight',
  imagine49: 's49:imagine', one49: 's49:one', shares49: 's49:shares',
  split50: 's50:split', nine50: 's50:nine', times50: 's50:times',
  value51: 's51:value', smaller51: 's51:smaller', pieces51: 's51:pieces', pizza51: 's51:pizza', slices51: 's51:slices',
  seven52: 's52:seven', two52: 's52:two', twice52: 's52:twice', three52: 's52:three',
  multiply53: 's53:multiply', turned53: 's53:turned', eightyeight53: 's53:eightyeight', shares53: 's53:shares',
  november54: 's54:november', twentysix54: 's54:twentysix', closed54: 's54:closed', twentythree54: 's54:twentythree',
  share55: 's55:share', worth55: 's55:worth', fifty55: 's55:fifty', thousand55: 's55:thousand', dividends55: 's55:dividends',
  spreading56: 's56:spreading',
  ninetyfive57: 's57:ninetyfive', million57: 's57:million', copies57: 's57:copies', four57: 's57:four', days57: 's57:days',
  office58: 's58:office', word58: 's58:word', writing58: 's58:writing', excel58: 's58:excel', numbers58: 's58:numbers',
  computer59: 's59:computer', office59: 's59:office', every59: 's59:every', desk59: 's59:desk',
  new60: 's60:new', problem60: 's60:problem',
}
const EXTRA: string[] = ["s46:months","s47:company","s50:microsoft","s51:cuts","s53:one","s55:one","s57:ninetyfive#2","s59:windows","s60:almost"]

// # a share certificate
const Cert: React.FC<{ x: number; y: number; s?: number; o?: number; text?: string }> = ({ x, y, s = 1, o = 1, text = 'ONE SHARE' }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-200} y={-130} width={400} height={260} rx={14} fill="#000" opacity={0.12} transform="translate(8 10)" /><rect x={-200} y={-130} width={400} height={260} rx={14} fill="#FFF8E4" />
    <rect x={-180} y={-110} width={360} height={220} rx={10} fill="none" stroke={K.sageD} strokeWidth={6} /><rect x={-164} y={-94} width={328} height={188} rx={6} fill="none" stroke={K.sageD} strokeWidth={2} strokeDasharray="8 6" />
    <text y={-20} textAnchor="middle" fill={K.sageD} style={BB(50, 4)}>{text}</text><circle cx={120} cy={60} r={30} fill={K.tomato} opacity={0.85} /><rect x={-140} y={40} width={150} height={12} rx={6} fill={K.inkL} /></g>
)
// # a round pizza cut into n slices
const Pizza: React.FC<{ x: number; y: number; n: number; o?: number }> = ({ x, y, n, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}><ellipse cy={20} rx={230} ry={230} fill={K.oakD} opacity={0.3} /><circle r={220} fill="#E9A04A" /><circle r={190} fill={K.tomato} /><circle r={176} fill="#F5D36B" />
    {[[-70, -60], [60, -90], [90, 40], [-40, 80], [-110, 20], [20, -10]].map(([px, py], k) => <circle key={k} cx={px} cy={py} r={22} fill={K.tomatoD} />)}
    {Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2 - Math.PI / 2; return <line key={k} x1={0} y1={0} x2={Math.cos(a) * 220} y2={Math.sin(a) * 220} stroke="#FFF8E4" strokeWidth={8} /> })}</g>
)

const Windows: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s46') - 4, BC = c('s49') - 4, CD = c('s56') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const lines = ['C:\\> DIR', 'C:\\> COPY A: B:', 'C:\\> RUN']
  const price = lerp(21, 28, easeInOut(span(f, t.climbed48 - 4, t.twentyeight48 + 4)))
  const cut = f < t.smaller51 ? 1 : f < t.slices51 ? 4 : 8
  const grid = easeOut(span(f, t.multiply53 - 4, t.eightyeight53 + 6))
  const toCash = easeInOut(span(f, t.worth55 - 6, t.fifty55 + 6))
  const chips: [number, string][] = [...Array.from({ length: 7 }, (_, k) => [t.seven52 + k * 3, '×2'] as [number, string]), [t.twice52 + 2, '×1.5'], [t.twice52 + 6, '×1.5']]
  const boxes = easeOut(span(f, t.million57 - 4, t.days57 + 6))
  return (
    <g>
      <Defs />
      {/* ---------------- A) from typed commands to Windows ---------------- */}
      {A > 0 && <g opacity={A}>
        <Desk f={f} />
        <PC x={960} y={G} s={1.5} f={f} screen={f >= t.windows45 - 2 ? 'win' : 'off'} />
        {f < t.windows45 - 2 && <g>{lines.map((l, k) => <text key={k} x={760} y={G - 560 + k * 46} fill="#9FF0B0" style={MONO(30)} opacity={on(f, [t.type44, t.commands44, t.dark44][k] - 2, 6)}>{l}</text>)}</g>}
        <Cal x={330} y={420} s={0.75} top="NOVEMBER" big="1985" o={on(f, t.november45 - 2, 8)} />
        <Tag x={1500} y={420} text="WINDOWS 1.0" size={54} bg={K.cobaltD} o={on(f, t.windows45 - 2, 8)} />
        <g opacity={on(f, t.mouse45 - 4, 8)} transform={`translate(${lerp(1700, 1520, on(f, t.mouse45 - 4, 14))} ${G - 30})`}><Shade x={0} y={30} w={150} /><ellipse rx={60} ry={34} fill={K.beige} /><path d="M0 -34 L0 0" stroke={K.beigeD} strokeWidth={4} /><path d="M-60 0 Q-120 -80 -40 -140" stroke={K.ink2} strokeWidth={5} fill="none" /></g>
      </g>}

      {/* ---------------- B) March 1986: shares for sale ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Desk f={f} />
        <Cal x={290} y={400} s={0.75} top="MARCH" big="1986" o={on(f, t.march46 - 2, 8)} />
        <Cert x={760} y={520} s={1} o={on(f, t.shares46 - 4, 8)} />
        <Tag x={760} y={720} text="$21 A SHARE" size={54} bg={K.sageD} o={on(f, t.twentyone47 - 2, 8)} />
        <Bag x={1220} y={G} s={0.9} text="$61 MILLION" o={on(f, t.sixtyone47 - 2, 8) * (1 - on(f, t.first48 - 6, 8))} />
        <Tag x={1220} y={G - 290} text="RAISED" size={44} bg={K.ink} o={on(f, t.raised47 - 2, 8) * (1 - on(f, t.first48 - 6, 8))} />
        {f >= t.first48 - 8 && <g opacity={on(f, t.first48 - 6, 8)} transform="translate(1400 520)">
          <rect x={-230} y={-200} width={460} height={400} rx={24} fill={K.ink} /><rect x={-210} y={-180} width={420} height={360} rx={16} fill="#20283D" />
          <path d={`M-170 120 L${lerp(-170, 170, (price - 21) / 7)} ${lerp(120, -100, (price - 21) / 7)}`} stroke={K.sage} strokeWidth={12} strokeLinecap="round" />
          <text y={-110} textAnchor="middle" fill="#fff" style={BB(80)}>{`$${Math.round(price)}`}</text>
          <Tag x={0} y={250} text="END OF DAY ONE" size={40} bg={K.ink2} o={on(f, t.day48 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) one share → 288 shares → about $150,000 ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.value51 - 6, 8)}>
          <Cert x={960} y={520} s={1.1} o={on(f, t.one49 - 2, 8)} text="YOUR ONE SHARE" />
          <Tag x={960} y={760} text="9 SPLITS" size={56} bg={K.tomato} o={on(f, t.nine50 - 2, 8)} />
        </g>
        {f >= t.value51 - 8 && f < t.seven52 + 4 && <g opacity={on(f, t.value51 - 6, 8) * (1 - on(f, t.seven52 - 4, 8))}>
          <Pizza x={960} y={560} n={cut} />
          <Tag x={960} y={850} text="SAME PIZZA, MORE SLICES" size={46} bg={K.ink} o={on(f, t.slices51 - 2, 8)} />
        </g>}
        {f >= t.seven52 - 6 && <g opacity={on(f, t.seven52 - 4, 8) * (1 - on(f, t.november54 - 6, 8))}>
          {chips.map(([a, s], k) => <g key={k} opacity={on(f, a - 1, 6)} transform={`translate(${380 + k * 130} 330) scale(${pop(f, a - 1, 10)})`}><circle r={54} fill={s === '×2' ? K.cobalt : K.tomato} /><text y={18} textAnchor="middle" fill="#fff" style={BB(s === '×2' ? 54 : 42)}>{s}</text></g>)}
          {grid > 0 && <g>{Array.from({ length: 288 }, (_, k) => { const q = clamp01(grid * 288 - k); return q > 0 && <rect key={k} x={420 + (k % 24) * 45} y={460 + Math.floor(k / 24) * 30} width={38} height={22} rx={4} fill={k % 7 === 0 ? K.sageD : K.sage} opacity={q} /> })}</g>}
          <Tag x={960} y={860} text="288 SHARES" size={60} bg={K.sageD} o={on(f, t.eightyeight53 - 2, 8)} />
        </g>}
        {f >= t.november54 - 8 && <g opacity={on(f, t.november54 - 6, 8)}>
          <g opacity={1 - toCash}>{Array.from({ length: 288 }, (_, k) => <rect key={k} x={420 + (k % 24) * 45} y={460 + Math.floor(k / 24) * 30} width={38} height={22} rx={4} fill={K.sage} />)}</g>
          <g opacity={on(f, t.twentythree54 - 2, 8) * (1 - toCash)} transform="translate(1600 360) rotate(-8)"><path d="M-130 -60 L100 -60 L150 0 L100 60 L-130 60 Z" fill={K.mustard} /><circle cx={100} cy={0} r={14} fill="#fff" /><text x={-20} y={22} textAnchor="middle" fill={K.ink} style={BB(64)}>$523</text></g>
          <Tag x={1600} y={240} text="NOV 12, 2026" size={36} bg={K.ink2} o={on(f, t.november54, 8) * (1 - toCash)} />
          <Cash x={900} y={G} s={1.3} n={9} o={toCash} />
          <Tag x={900} y={G - 330} text="ABOUT $150,000" size={64} bg={K.ink} o={on(f, t.thousand55 - 2, 8)} />
          <g opacity={on(f, t.dividends55 - 2, 8)}><Coin x={1520} y={G - 60} r={60} label="DIV" /><Coin x={1600} y={G - 40} r={50} label="DIV" /><Cross x={1560} y={G - 60} s={0.8} p={on(f, t.dividends55 + 4, 12)} /><Tag x={1560} y={G - 200} text="DIVIDENDS NOT COUNTED" size={36} bg={K.ink2} /></g>
        </g>}
      </g>}

      {/* ---------------- D) Windows 95, Office, every desk ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.office58 - 6, 8)}>
          <g transform={`translate(560 ${G})`} opacity={on(f, t.ninetyfive57 - 4, 8)}><Shade x={0} y={0} w={340} /><rect x={-150} y={-400} width={300} height={400} rx={10} fill={K.cobalt} /><rect x={-150} y={-400} width={50} height={400} fill={K.cobaltD} /><WinGlyph x={20} y={-250} s={0.8} /><text x={20} y={-80} textAnchor="middle" fill="#fff" style={BB(64)}>WINDOWS 95</text></g>
          {Array.from({ length: 4 }, (_, col) => Array.from({ length: 5 }, (_, r) => { const k = col * 5 + r, q = clamp01(boxes * 20 - k); return q > 0 && <g key={k} transform={`translate(${1040 + col * 170} ${G - r * 130 - (1 - q) * 80})`} opacity={q}><rect x={-70} y={-120} width={140} height={120} rx={6} fill={K.cobalt} /><rect x={-70} y={-120} width={24} height={120} fill={K.cobaltD} /><rect x={-30} y={-90} width={70} height={56} rx={4} fill="#BFD7FF" /></g> }))}
          <Tag x={1290} y={180 + 60} text="1 MILLION+ IN 4 DAYS" size={52} bg={K.ink} o={on(f, t.days57 - 2, 8)} />
        </g>
        {f >= t.office58 - 8 && <g opacity={on(f, t.office58 - 6, 8) * (1 - on(f, t.every59 - 6, 8))}>
          <Doc x={720} y={560} s={1.3} kind="word" o={on(f, t.word58 - 2, 8)} />
          <Doc x={1200} y={560} s={1.3} kind="sheet" o={on(f, t.excel58 - 2, 8)} />
          <Tag x={720} y={820} text="WRITING" size={44} bg={K.cobaltD} o={on(f, t.writing58 - 2, 8)} />
          <Tag x={1200} y={820} text="NUMBERS" size={44} bg={K.sageD} o={on(f, t.numbers58 - 2, 8)} />
          <Tag x={960} y={300} text="OFFICE" size={60} bg={K.tomato} o={on(f, t.office58 - 2, 8)} />
        </g>}
        {f >= t.every59 - 8 && <g opacity={on(f, t.every59 - 6, 8)}>
          {Array.from({ length: 2 }, (_, r) => Array.from({ length: 5 }, (_, k) => { const lit = f >= t.desk59 - 2 + (r * 5 + k) * 2; return <g key={r + '-' + k} transform={`translate(${380 + k * 290} ${r ? G : G - 300}) scale(${r ? 0.6 : 0.48})`}><rect x={-230} y={-10} width={460} height={30} fill={K.oakD} /><PC x={0} y={-10} f={f} screen={lit ? 'win' : 'off'} /></g> }))}
          <g opacity={on(f, t.problem60 - 4, 10)} transform={`translate(1500 300) scale(${0.8 + 0.2 * on(f, t.problem60 - 4, 14)})`}><ellipse rx={200} ry={80} fill={K.ink2} /><ellipse cx={-110} cy={20} rx={120} ry={70} fill={K.ink2} /><ellipse cx={120} cy={20} rx={130} ry={70} fill={K.ink2} /><path d="M10 80 L-30 170 L20 160 L-10 250" stroke={K.mustard} strokeWidth={14} fill="none" strokeLinejoin="round" /></g>
        </g>}
      </g>}

      <Headline f={f} lines={[[t.type44, 'FROM TYPING TO CLICKING', K.ink, 100], [t.shares46, 'SHARES FOR SALE', K.ink, 110], [t.imagine49, 'IMAGINE ONE SHARE', K.ink, 110], [t.spreading56, 'WINDOWS SPREADS', K.ink, 110], [t.every59, 'ON EVERY DESK', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_WINDOWS = makePiece('mw-windows', 'Windows and the shares: a beige PC with typed C:\\> command lines on a dark screen; NOVEMBER 1985 and the screen turns into boxes with a pointer (WINDOWS 1.0), a mouse slides onto the desk; MARCH 1986, a share certificate ($21 A SHARE), a bag $61 MILLION RAISED, a little price board climbing $21 to $28 (END OF DAY ONE); YOUR ONE SHARE, 9 SPLITS; a pizza cut into more slices (SAME PIZZA, MORE SLICES); seven ×2 chips and two ×1.5 chips stamp down while a grid of 288 share tickets fills (288 SHARES); a $523 price tag (NOV 12, 2026); the grid becomes a cash stack ABOUT $150,000 and two dividend coins are crossed (DIVIDENDS NOT COUNTED); a WINDOWS 95 box and stacks of boxes rising (1 MILLION+ IN 4 DAYS); a Word page and a spreadsheet (OFFICE, WRITING, NUMBERS); two rows of office desks light up one by one; a storm cloud with lightning', {
  mood: 'light', Component: Windows, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s48:twentyeight', 'ding', 0.08], ['s53:eightyeight', 'chime', 0.08], ['s55:fifty', 'cash', 0.08]] })
