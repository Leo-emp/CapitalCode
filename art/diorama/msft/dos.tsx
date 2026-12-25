// ---------------------------------------------------------------- s27–s43: the deal that made it (1980–1981)
// A) s27–s31 a big blue IBM building on the desk; a beige personal computer appears on "personal computer"; on
//            "operating system" its inside opens: one glowing core wired to the screen, keys and disk (STARTS + RUNS
//            EVERYTHING); a door of ANOTHER SOFTWARE FIRM closes (crossed); an arrow to a small MICROSOFT office;
//            an empty core slot with a "?" on "didn't have"; a shopping bag swings on "shopping".
// B) s32–s36 a little Seattle workshop (SEATTLE) with a floppy disk 86-DOS; step 1: a $25,000 ticket USE IT + SELL IT TO
//            OTHERS; step 2: a $50,000 ticket OWN IT; the two tickets slide into one $75,000 IN ALL; the disk goes into
//            IBM's computer (PC DOS label).
// C) s37–s42 the clever part: Microsoft keeps a gold master disk MS-DOS; a row of other makers' computers rolls in
//            (OTHER MAKERS); a copy of the disk flies into each; a coin flies back to Microsoft from every machine.
// D) s43     years later: SEATTLE vs MICROSOFT papers, a gavel, a $1 MILLION settlement bag handed to the workshop.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Arrow, BB, Bag, Block, Coin, Cross, Defs, Desk, G, Gavel, Grain, K, Mark, PC, Shade, Tag, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  eighty27: 's27:eighty', ibm27: 's27:ibm', giant27: 's27:giant', personal27: 's27:personal', computer27: 's27:computer',
  operating28: 's28:operating', system28: 's28:system', starts28: 's28:starts', runs28: 's28:runs', everything28: 's28:everything',
  talks29: 's29:talks', firm29: 's29:firm', fell29: 's29:fell', turned29: 's29:turned', microsoft29: 's29:microsoft',
  problem30: 's30:problem', have30: "s30:didn't", system30: 's30:system',
  shopping31: 's31:shopping',
  seattle32: 's32:seattle', written32: 's32:written', eightysix32: 's32:eightysix', dos32: 's32:dos',
  one33: 's33:one', december33: 's33:december', twentyfive33: 's33:twentyfive', use33: 's33:use', sell33: 's33:sell', others33: 's33:other',
  two34: 's34:two', july34: 's34:july', fifty34: 's34:fifty', own34: 's34:own', completely34: 's34:completely',
  seventyfive35: 's35:seventyfive', all35: 's35:all',
  supplied36: 's36:supplied', ibm36: 's36:ibm', pc36: 's36:pc', dos36: 's36:dos',
  clever37: 's37:clever',
  left38: 's38:left', control38: 's38:control', version38: 's38:version', msdos38: 's38:msdos',
  other39: 's39:other', building39: 's39:building', programs39: 's39:programs', ibm39: "s39:ibm's",
  makers40: 's40:makers', needed40: 's40:needed', sold40: 's40:sold', msdos40: 's40:msdos',
  brand41: 's41:brand', won41: 's41:won',
  bought42: 's42:bought', paid42: 's42:paid',
  sued43: 's43:sued', hidden43: 's43:hidden', cheaply43: 's43:cheaply', million43: 's43:million', settlement43: 's43:settlement',
}
const EXTRA: string[] = ["s34:computer","s34:month","s40:too","s43:later"]

// # a 5.25-inch floppy disk (our drawing) with a paper label
export const Disk: React.FC<{ x: number; y: number; s?: number; o?: number; label?: string; gold?: boolean; r?: number }> = ({ x, y, s = 1, o = 1, label = '', gold, r = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-110} y={-110} width={220} height={220} rx={10} fill={gold ? K.mustardD : '#30323C'} /><circle r={34} fill={gold ? K.mustardL : '#55586A'} /><circle r={14} fill={gold ? K.mustardD : '#30323C'} />
    <rect x={-14} y={44} width={28} height={50} rx={10} fill={gold ? K.mustardL : '#55586A'} /><rect x={-90} y={-96} width={180} height={52} rx={6} fill="#FFFDF5" /><text y={-58} textAnchor="middle" fill={K.ink} style={BB(label.length > 6 ? 34 : 42)}>{label}</text></g>
)
// # a deal ticket with a price and a short line
const Deal: React.FC<{ x: number; y: number; o: number; price: string; line: string; color: string; s?: number }> = ({ x, y, o, price, line, color, s = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s * (0.9 + 0.1 * o)})`}><rect x={-230} y={-120} width={460} height={240} rx={22} fill="#000" opacity={0.12} transform="translate(8 10)" /><rect x={-230} y={-120} width={460} height={240} rx={22} fill="#fff" /><rect x={-230} y={-120} width={460} height={20} rx={10} fill={color} />
    <text y={10} textAnchor="middle" fill={color} style={BB(100)}>{price}</text><text y={80} textAnchor="middle" fill={K.ink} style={BB(36, 2)}>{line}</text></g>
)

const Dos: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s32') - 4, BC = c('s37') - 4, CD = c('s43') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const inside = on(f, t.operating28 - 2, 10) * (1 - on(f, t.talks29 - 6, 8))
  const merge = easeInOut(span(f, t.seventyfive35 - 6, t.seventyfive35 + 8))
  const intoIBM = easeInOut(span(f, t.supplied36 - 2, t.ibm36 + 10))
  const makers = easeInOut(span(f, t.other39 - 4, t.building39 + 16))
  const makerX = [760, 1120, 1480]
  return (
    <g>
      <Defs />
      {/* ---------------- A) IBM needs an operating system ---------------- */}
      {A > 0 && <g opacity={A}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.talks29 - 6, 8)}>
          <Block x={420} y={G} w={380} h={620} color={K.cobalt} roof={K.cobaltD} lit={0.7} o={on(f, t.ibm27 - 4, 10)} />
          <Tag x={420} y={G - 700} text="IBM" size={60} bg={K.cobaltD} o={on(f, t.ibm27 - 2, 8)} />
          <PC x={1140} y={G} s={1.1} f={f} screen={inside > 0.5 ? 'off' : 'dos'} o={on(f, t.personal27 - 2, 10)} />
          {inside > 0 && <g opacity={inside}><circle cx={1140} cy={G - 300} r={92} fill="url(#mw-glow)" /><circle cx={1140} cy={G - 300} r={48} fill={K.mustard} stroke="#fff" strokeWidth={8} />
            {[[-130, -40], [130, -40], [0, 160]].map(([dx, dy], k) => <path key={k} d={`M1140 ${G - 300} L${1140 + dx} ${G - 300 + dy}`} stroke={K.mustardD} strokeWidth={8} strokeDasharray="14 10" opacity={on(f, t.runs28 + k * 4, 8)} />)}
            <Tag x={1140} y={G - 560} text="OPERATING SYSTEM" size={46} bg={K.ink} />
            <Tag x={1520} y={G - 330} text="STARTS IT" size={38} bg={K.sageD} o={on(f, t.starts28 - 2, 8)} />
            <Tag x={1540} y={G - 230} text="RUNS EVERYTHING" size={38} bg={K.sageD} o={on(f, t.everything28 - 2, 8)} /></g>}
        </g>
        {f >= t.talks29 - 8 && <g opacity={on(f, t.talks29 - 6, 8)}>
          <Block x={560} y={G} w={340} h={380} color={K.beige} roof={K.ink2} lit={0.2} />
          <g transform={`translate(560 ${G})`}><rect x={-60} y={-160} width={120} height={160} fill={K.ink2} /><rect x={-60} y={-160} width={120 * (1 - on(f, t.fell29 - 2, 10) * 0.9)} height={160} fill={K.oakD} /></g>
          <Tag x={560} y={G - 460} text="ANOTHER SOFTWARE FIRM" size={38} bg={K.ink2} />
          <Cross x={560} y={G - 220} s={0.9} p={on(f, t.fell29 + 4, 12)} />
          <Arrow x1={760} y1={G - 300} x2={1180} y2={G - 300} p={easeOut(span(f, t.turned29 - 2, t.microsoft29 + 6))} color={K.cobaltD} />
          <Block x={1380} y={G} w={360} h={300} color={K.beige} roof={K.tomatoD} lit={0.6} o={on(f, t.microsoft29 - 4, 8)} />
          <Tag x={1380} y={G - 380} text="MICROSOFT" size={46} bg={K.cobaltD} o={on(f, t.microsoft29 - 2, 8)} />
          <g opacity={on(f, t.have30 - 2, 8) * (1 - on(f, t.shopping31 - 4, 8))} transform={`translate(1380 ${G - 160})`}><rect x={-70} y={-70} width={140} height={140} rx={20} fill="#fff" stroke={K.inkL} strokeWidth={6} strokeDasharray="14 10" /><text y={34} textAnchor="middle" fill={K.inkL} style={BB(100)}>?</text></g>
          <g opacity={on(f, t.shopping31 - 2, 8)} transform={`translate(1380 ${G - 160}) rotate(${8 * Math.sin(f / 6)})`}><path d="M-60 -50 Q0 -120 60 -50" stroke={K.tomatoD} strokeWidth={12} fill="none" /><rect x={-80} y={-50} width={160} height={140} rx={16} fill={K.tomato} /></g>
        </g>}
      </g>}

      {/* ---------------- B) buying 86-DOS in two steps ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.supplied36 - 6, 8)}>
          <Block x={300} y={G} w={340} h={300} color="#D9C7A6" roof={K.sageD} lit={0.4} o={on(f, t.seattle32 - 4, 8)} />
          <Tag x={300} y={G - 380} text="SEATTLE" size={46} bg={K.sageD} o={on(f, t.seattle32 - 2, 8)} />
          <Disk x={300} y={G - 520} s={0.9} label="86-DOS" o={on(f, t.eightysix32 - 2, 8)} />
          <Deal x={lerp(820, 1100, merge)} y={lerp(420, 560, merge)} o={on(f, t.twentyfive33 - 2, 8) * (1 - merge)} price="$25,000" line="USE IT + SELL IT TO OTHERS" color={K.cobalt} s={0.95} />
          <Tag x={820} y={260} text="STEP 1 · DEC 1980" size={38} bg={K.ink2} o={on(f, t.one33 - 2, 8) * (1 - on(f, t.two34 - 4, 8))} />
          <Deal x={lerp(1380, 1100, merge)} y={lerp(700, 560, merge)} o={on(f, t.fifty34 - 2, 8) * (1 - merge)} price="$50,000" line="OWN IT COMPLETELY" color={K.tomato} s={0.95} />
          <Tag x={1380} y={540} text="STEP 2 · JULY 1981" size={38} bg={K.ink2} o={on(f, t.two34 - 2, 8) * (1 - merge)} />
          <Deal x={1100} y={560} o={merge} price="$75,000" line="IN ALL" color={K.sageD} s={1.1} />
        </g>
        {f >= t.supplied36 - 8 && <g opacity={on(f, t.supplied36 - 6, 8)}>
          <PC x={1100} y={G} s={1.1} f={f} screen={intoIBM > 0.95 ? 'dos' : 'off'} />
          <Block x={420} y={G} w={300} h={520} color={K.cobalt} roof={K.cobaltD} lit={0.7} />
          <Tag x={420} y={G - 600} text="IBM" size={52} bg={K.cobaltD} />
          <Disk x={lerp(700, 1100, intoIBM)} y={lerp(420, G - 70, intoIBM)} s={lerp(0.8, 0.3, intoIBM)} label="86-DOS" o={1 - on(f, t.pc36 - 2, 6)} />
          <Tag x={1100} y={G - 500} text="PC DOS" size={56} bg={K.cobaltD} o={on(f, t.pc36 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) the clever part: MS-DOS for every maker ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Desk f={f} />
        <Block x={300} y={G} w={340} h={300} color={K.beige} roof={K.tomatoD} lit={0.6} />
        <Tag x={300} y={G - 380} text="MICROSOFT" size={44} bg={K.cobaltD} />
        <Disk x={300} y={G - 540} s={0.9} label="MS-DOS" gold o={on(f, t.control38 - 4, 8)} />
        <circle cx={300} cy={G - 540} r={150} fill="url(#mw-glow)" opacity={on(f, t.msdos38 - 2, 10) * 0.7} />
        {makerX.map((x, k) => <g key={k} transform={`translate(${lerp(2200, x, clamp01(makers * 1.4 - k * 0.2))} 0)`}>
          <PC x={0} y={G} s={0.72} f={f} screen={f >= t.sold40 + k * 6 ? 'dos' : 'off'} tint={[K.beige, '#D7D2C8', '#E4D3B5'][k]} />
        </g>)}
        <Tag x={1120} y={G - 400} text="OTHER MAKERS" size={46} bg={K.ink2} o={on(f, t.makers40 - 2, 8) * (1 - on(f, t.brand41 - 4, 8))} />
        {makerX.map((x, k) => { const a = t.sold40 + k * 6, p = easeInOut(span(f, a - 4, a + 10)); return p > 0 && p < 1 && <Disk key={k} x={lerp(300, x, p)} y={lerp(G - 540, G - 90, p) - 160 * Math.sin(p * Math.PI)} s={0.35} label="MS-DOS" gold /> })}
        {makerX.map((x, k) => { const a = t.paid42 + k * 5, p = easeInOut(span(f, a - 6, a + 12)); return p > 0 && p < 1 && <Coin key={k} x={lerp(x, 300, p)} y={lerp(G - 320, G - 300, p) - 200 * Math.sin(p * Math.PI)} r={36} /> })}
        <Tag x={1120} y={G - 400} text="WHICHEVER YOU BOUGHT" size={46} bg={K.ink} o={on(f, t.bought42 - 2, 8)} />
        {f >= t.brand41 - 2 && f < t.bought42 - 2 && <g opacity={on(f, t.brand41, 8)}>{makerX.map((x, k) => <text key={k} x={x} y={G - 330} textAnchor="middle" fill={K.ink2} style={BB(80)}>?</text>)}</g>}
      </g>}

      {/* ---------------- D) the Seattle company sues: $1 million settlement ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Desk f={f} />
        <Block x={360} y={G} w={340} h={300} color="#D9C7A6" roof={K.sageD} lit={0.4} />
        <Tag x={360} y={G - 380} text="SEATTLE COMPANY" size={42} bg={K.sageD} />
        <Block x={1560} y={G} w={340} h={300} color={K.beige} roof={K.tomatoD} lit={0.6} />
        <Tag x={1560} y={G - 380} text="MICROSOFT" size={42} bg={K.cobaltD} />
        <Gavel x={960} y={G - 60} s={1.4} p={on(f, t.sued43, 10)} o={on(f, t.sued43 - 4, 8)} />
        <Bag x={lerp(1340, 720, easeInOut(span(f, t.million43 - 4, t.settlement43 + 14)))} y={G} s={0.85} text="$1 MILLION" o={on(f, t.million43 - 4, 8)} />
        <Tag x={960} y={430} text="SETTLEMENT" size={50} bg={K.ink} o={on(f, t.settlement43 - 2, 8)} />
      </g>}

      <Headline f={f} lines={[[t.ibm27, 'IBM COMES CALLING', K.ink, 104], [t.talks29, 'IBM TURNS TO MICROSOFT', K.ink, 100], [t.seattle32, 'BUYING ONE IN TWO STEPS', K.ink, 100], [t.clever37, 'THE CLEVER PART', K.ink, 110], [t.sued43, 'YEARS LATER', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_DOS = makePiece('mw-dos', 'The deal that made it (1980–81): a big blue IBM building and a beige personal computer whose inside opens to one glowing core (OPERATING SYSTEM, STARTS IT, RUNS EVERYTHING); ANOTHER SOFTWARE FIRM closes its door (crossed) and an arrow turns to a small MICROSOFT office with an empty "?" slot, then a swinging shopping bag; a SEATTLE workshop with an 86-DOS floppy; STEP 1 DEC 1980 a $25,000 ticket USE IT + SELL IT TO OTHERS, STEP 2 JULY 1981 a $50,000 ticket OWN IT COMPLETELY, both slide into $75,000 IN ALL; the disk goes into IBM\'s computer (PC DOS); Microsoft keeps a gold MS-DOS master disk; OTHER MAKERS\' computers roll in, a gold disk flies into each and a coin flies back from each (WHICHEVER YOU BOUGHT); years later a gavel and a $1 MILLION SETTLEMENT bag goes from Microsoft to the SEATTLE COMPANY', {
  mood: 'light', Component: Dos, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s35:seventyfive', 'cash', 0.08], ['s42:paid', 'coin', 0.08], ['s43:sued', 'thud', 0.08]] })
