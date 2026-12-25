// ---------------------------------------------------------------- s112–s124: the OpenAI bet
// A) s112–s114 2019: a small research lab with a flask sign (OPENAI); a $1 BILLION bag slides over from Microsoft; on
//              "computer power" a glowing cable runs from the lab to an Azure data-center hall (AZURE); Microsoft's
//              building gets two badges: INVESTOR and WHERE ITS AI RUNS.
// B) s115–s117 a chat window (CHATGPT, our own drawing) types; dots of people fill in (1 MILLION+ IN 5 DAYS); a $10 BILLION
//              (REPORTED) bag; small helper sparkles appear in a Word page, a spreadsheet and an email (COPILOT).
// C) s118–s119 Nov 2023: the lab's boss chair empties as one figure (SAM ALTMAN) walks toward Microsoft's open door; days
//              later he walks back into the lab; a check mark BET SAFE.
// D) s120–s124 Oct 2025: the lab becomes a share pie, a cobalt slice MICROSOFT ≈27%; ≈$135 BILLION AT THE TIME; a key
//              ACCESS UNTIL 2032; rows of office chairs fill (30 MILLION+ PAID SEATS); one chair = ONE WORKER'S LICENSE.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Bag, Block, Cal, Check, Cloud, Defs, Desk, Doc, G, Grain, Hall, K, Mark, Shade, Tag, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  microsoft112: 's112:microsoft', invested112: 's112:invested', billion112: 's112:billion', lab112: 's112:lab', openai112: 's112:openai',
  needed113: 's113:needed', power113: 's113:power', train113: 's113:train', moved113: 's113:moved', azure113: 's113:azure',
  both114: 's114:both', investor114: "s114:openai's", place114: 's114:place', ran114: 's114:ran',
  november115: 's115:november', released115: 's115:released', chatgpt115: 's115:chatgpt', million115: 's115:million', five115: 's115:five', days115: 's115:days',
  months116: 's116:months', bigger116: 's116:bigger', ten116: 's116:ten', billion116: 's116:billion',
  putting117: 's117:putting', products117: 's117:products', copilot117: 's117:copilot',
  twentythree118: 's118:twentythree', board118: "s118:openai's", removed118: 's118:removed', sam118: 's118:sam', hire118: 's118:hire',
  days119: 's119:days', back119: 's119:back', safe119: 's119:safe',
  october120: 's120:october', twentyfive120: 's120:twentyfive', shares120: 's120:shares', owning120: 's120:owning', seven120: 's120:twentyseven', percent120: 's120:percent',
  stake121: 's121:stake', thirtyfive121: 's121:thirtyfive', billion121: 's121:billion', time121: 's121:time',
  access122: 's122:access', technology122: 's122:technology', thirtytwo122: 's122:thirtytwo',
  summer123: 's123:summer', paying123: 's123:paying', thirty123: 's123:thirty', million123: 's123:million', seats123: 's123:seats', copilot123: 's123:copilot',
  seat124: 's124:seat', worker124: "s124:worker's", license124: 's124:license',
}
const EXTRA: string[] = ["s116:announced","s119:microsoft's","s120:company","s123:businesses"]

// # the research lab (our own drawing: a small white lab with a round-bottom flask sign)
export const Lab: React.FC<{ x: number; y: number; s?: number; o?: number; sign?: string }> = ({ x, y, s = 1, o = 1, sign = 'OPENAI' }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={420} />
    <rect x={-180} y={-300} width={360} height={300} rx={12} fill="#F4F6F8" /><rect x={-200} y={-320} width={400} height={30} rx={10} fill={K.sageD} />
    {[-110, 0, 110].map((d) => <rect key={d} x={d - 34} y={-250} width={68} height={70} rx={8} fill={K.cobaltL} />)}
    <rect x={-40} y={-120} width={80} height={120} rx={6} fill={K.sageD} />
    <g transform="translate(0 -390)"><circle r={50} fill="#fff" stroke={K.sageD} strokeWidth={8} /><path d="M-36 10 Q0 40 36 10" fill={K.sage} /><rect x={-14} y={-80} width={28} height={40} fill="#fff" stroke={K.sageD} strokeWidth={8} /></g>
    {sign && <Tag x={0} y={60} text={sign} size={40} bg={K.sageD} />}
  </g>
)
// # a share pie: slice (0..1) highlighted from the top
const Pie: React.FC<{ x: number; y: number; r: number; slice: number; o?: number }> = ({ x, y, r, slice, o = 1 }) => {
  if (o <= 0.01) return null
  const a = slice * Math.PI * 2, x1 = Math.sin(a) * r, y1 = -Math.cos(a) * r
  return <g opacity={o} transform={`translate(${x} ${y})`}><circle r={r + 10} fill="#000" opacity={0.1} cy={12} /><circle r={r} fill={K.sageL} />{slice > 0.001 && <path d={`M0 0 L0 ${-r} A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x1} ${y1} Z`} fill={K.cobalt} />}<circle r={r} fill="none" stroke="#fff" strokeWidth={8} /></g>
}

const OpenAI: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s115') - 4, BC = c('s118') - 4, CD = c('s120') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const bag1 = easeInOut(span(f, t.billion112 - 4, t.lab112 + 10))
  const cable = easeInOut(span(f, t.power113 - 2, t.azure113 + 8))
  const typed = clamp01((f - t.chatgpt115 + 2) / 30)
  const signups = easeOut(span(f, t.million115 - 4, t.days115 + 8))
  const out = easeInOut(span(f, t.removed118 - 2, t.hire118 + 14)), back = easeInOut(span(f, t.days119 - 4, t.back119 + 14))
  const walkX = lerp(lerp(560, 1260, out), 560, back)
  const pie = easeInOut(span(f, t.owning120 - 2, t.percent120 + 6))
  const seats = easeOut(span(f, t.thirty123 - 4, t.seats123 + 10))
  return (
    <g>
      <Defs />
      {/* ---------------- A) 2019: $1 billion; the AI runs on Azure ---------------- */}
      {A > 0 && <g opacity={A}>
        <Desk f={f} />
        <Cal x={240} y={340} s={0.6} top="THE YEAR" big="2019" o={1 - on(f, t.power113 - 6, 8)} />
        <Block x={560} y={G} w={340} h={320} color={K.beige} roof={K.tomatoD} lit={0.6} />
        <Tag x={560} y={G - 400} text="MICROSOFT" size={42} bg={K.cobaltD} />
        <Lab x={1380} y={G} s={0.95} o={on(f, t.lab112 - 4, 8)} sign={f >= t.openai112 - 2 ? 'OPENAI' : ''} />
        <Bag x={lerp(820, 1120, bag1)} y={G} s={0.7} text="$1 BILLION" o={on(f, t.billion112 - 4, 8) * (1 - on(f, t.power113 - 6, 8))} />
        {f >= t.power113 - 8 && <g opacity={on(f, t.power113 - 6, 8)}>
          <Hall x={960} y={G} s={0.55} f={f} racks={5} />
          <Tag x={960} y={G - 260} text="AZURE" size={44} bg={K.cobalt} o={on(f, t.azure113 - 2, 8)} />
          <path d={`M1240 ${G - 200} Q1110 ${G - 380} 1100 ${G - 180}`} stroke={K.mustard} strokeWidth={10} fill="none" strokeDasharray={500} strokeDashoffset={500 * (1 - cable)} />
          <Tag x={560} y={G - 500} text="INVESTOR" size={40} bg={K.sageD} o={on(f, t.investor114 - 2, 8)} />
          <Tag x={960} y={G - 360} text="WHERE ITS AI RUNS" size={40} bg={K.ink} o={on(f, t.place114 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- B) ChatGPT; $10 billion; Copilot ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.putting117 - 6, 8)}>
          <g transform="translate(620 520)" opacity={on(f, t.released115 - 4, 8)}><rect x={-240} y={-220} width={480} height={440} rx={30} fill={K.ink} /><rect x={-224} y={-204} width={448} height={408} rx={20} fill="#fff" /><rect x={-224} y={-204} width={448} height={54} rx={20} fill={K.sage} /><rect x={-224} y={-172} width={448} height={22} fill={K.sage} />
            {[0, 1, 2].map((k) => clamp01(typed * 3 - k) > 0 && <rect key={k} x={k % 2 ? -200 : -40} y={-120 + k * 90} width={240 * clamp01(typed * 3 - k)} height={60} rx={22} fill={k % 2 ? K.sageL : K.cobaltL} />)}
            <rect x={-200} y={150} width={400} height={36} rx={18} fill="#fff" stroke={K.inkL} strokeWidth={3} />{Math.floor(f / 15) % 2 === 0 && <rect x={-180} y={158} width={4} height={20} fill={K.ink} />}</g>
          <Tag x={620} y={820} text="CHATGPT" size={50} bg={K.sageD} o={on(f, t.chatgpt115 - 2, 8)} />
          <g opacity={1 - on(f, t.ten116 - 6, 8)}>{Array.from({ length: 60 }, (_, k) => clamp01(signups * 60 - k) > 0 && <circle key={k} cx={1160 + (k % 10) * 54} cy={360 + Math.floor(k / 10) * 54} r={18} fill={[K.tomato, K.cobalt, K.mustard, K.sageD][k % 4]} opacity={clamp01(signups * 60 - k)} />)}</g>
          <Tag x={1400} y={760} text="1 MILLION+ IN 5 DAYS" size={46} bg={K.ink} o={on(f, t.days115 - 2, 8) * (1 - on(f, t.ten116 - 4, 8))} />
          <Bag x={1400} y={G} s={0.75} text="$10 BILLION" o={on(f, t.ten116 - 2, 8)} />
          <Tag x={1400} y={G - 260} text="REPORTED" size={36} bg={K.ink2} o={on(f, t.billion116, 8)} />
        </g>
        {f >= t.putting117 - 8 && <g opacity={on(f, t.putting117 - 6, 8)}>
          {(['word', 'sheet', 'mail'] as const).map((k, i) => <g key={k}><Doc x={560 + i * 400} y={560} s={1.15} kind={k} o={on(f, t.products117 - 4 + i * 3, 8)} />
            <g transform={`translate(${560 + i * 400 + 110} ${410}) scale(${pop(f, t.copilot117 - 2 + i * 3, 12)}) rotate(${f * 2})`} opacity={on(f, t.copilot117 - 2 + i * 3, 8)}><path d="M0 -40 L10 -10 L40 0 L10 10 L0 40 L-10 10 L-40 0 L-10 -10 Z" fill={K.mustard} stroke="#fff" strokeWidth={4} /></g></g>)}
          <Tag x={960} y={850} text="COPILOT" size={60} bg={K.mustardD} o={on(f, t.copilot117 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) November 2023: five days ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Desk f={f} tint={K.plumL} />
        <Cal x={1660} y={340} s={0.55} top="NOVEMBER" big="2023" o={on(f, t.twentythree118 - 2, 8)} />
        <Lab x={560} y={G} s={1} sign="OPENAI" />
        <Block x={1360} y={G} w={340} h={320} color={K.beige} roof={K.tomatoD} lit={0.6} />
        <Tag x={1360} y={G - 400} text="MICROSOFT" size={42} bg={K.cobaltD} />
        <g transform={`translate(1360 ${G})`}><rect x={-50} y={-130} width={100} height={130} fill="#FFF1C2" opacity={on(f, t.hire118 - 4, 8)} /><rect x={-50} y={-130} width={100 * (1 - on(f, t.hire118 - 4, 10) * 0.85)} height={130} fill={K.oakD} /></g>
        <Mini look="investor" x={walkX} y={G + 140} scale={1.1} frame={f} seed={601} />
        <Tag x={walkX} y={G - 60} text="SAM ALTMAN" size={38} bg={K.ink} o={on(f, t.sam118 - 2, 8)} />
        <Check x={260} y={560} s={1} p={on(f, t.safe119 - 2, 10)} />
        <Tag x={260} y={690} text="BET SAFE" size={44} bg={K.sageD} o={on(f, t.safe119, 8)} />
      </g>}

      {/* ---------------- D) 2025: about 27%; access to 2032; 30M+ seats ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.summer123 - 6, 8)}>
          <Cal x={260} y={360} s={0.6} top="OCTOBER" big="2025" o={on(f, t.twentyfive120 - 2, 8)} />
          <Pie x={760} y={540} r={250} slice={0.27 * pie} o={on(f, t.shares120 - 4, 8)} />
          <Tag x={760} y={860} text="OPENAI'S SHARES" size={40} bg={K.sageD} o={on(f, t.shares120 - 2, 8)} />
          <Tag x={1180} y={360} text="MICROSOFT ≈27%" size={52} bg={K.cobaltD} o={on(f, t.percent120 - 2, 8)} />
          <Tag x={1360} y={520} text="≈$135 BILLION AT THE TIME" size={44} bg={K.ink} o={on(f, t.billion121 - 2, 8)} />
          <g opacity={on(f, t.access122 - 2, 8)} transform="translate(1400 720)"><circle cx={-120} r={56} fill="none" stroke={K.mustardD} strokeWidth={22} /><rect x={-70} y={-12} width={220} height={24} rx={8} fill={K.mustardD} /><rect x={100} y={0} width={20} height={50} fill={K.mustardD} /><rect x={130} y={0} width={20} height={36} fill={K.mustardD} /></g>
          <Tag x={1400} y={840} text="ACCESS UNTIL 2032" size={44} bg={K.mustardD} o={on(f, t.thirtytwo122 - 2, 8)} />
        </g>
        {f >= t.summer123 - 8 && <g opacity={on(f, t.summer123 - 6, 8)}>
          {Array.from({ length: 30 }, (_, k) => { const q = clamp01(seats * 30 - k); return q > 0 && <g key={k} transform={`translate(${380 + (k % 10) * 130} ${520 + Math.floor(k / 10) * 130}) scale(0.32)`} opacity={q}><rect x={-80} y={-330} width={160} height={190} rx={40} fill={k === 0 && f >= t.seat124 - 2 ? K.mustard : K.cobalt} /><rect x={-100} y={-150} width={200} height={44} rx={18} fill={k === 0 && f >= t.seat124 - 2 ? K.mustard : K.cobalt} /><rect x={-10} y={-106} width={20} height={70} fill={K.ink} /></g> })}
          <Tag x={960} y={330} text="30 MILLION+ PAID SEATS" size={54} bg={K.ink} o={on(f, t.seats123 - 2, 8)} />
          <Tag x={760} y={890} text="1 SEAT = ONE WORKER'S LICENSE" size={42} bg={K.mustardD} o={on(f, t.license124 - 2, 8)} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.microsoft112, 'A BET ON A SMALL LAB', K.ink, 104], [t.released115, 'CHATGPT TAKES OFF', K.ink, 104], [t.twentythree118, 'FIVE DAYS IN NOVEMBER', K.ink, 104], [t.october120, 'WHAT MICROSOFT OWNS', K.ink, 104], [t.summer123, 'COPILOT AT WORK', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_OPENAI = makePiece('mw-openai', 'The OpenAI bet: 2019, a $1 BILLION bag slides from MICROSOFT to a small white research lab with a flask sign (OPENAI); a glowing cable runs from the lab to an AZURE data-center hall; badges INVESTOR and WHERE ITS AI RUNS; a chat window (CHATGPT, our own drawing) types while dots of people fill in (1 MILLION+ IN 5 DAYS); a $10 BILLION bag (REPORTED); helper sparkles appear in a Word page, a spreadsheet and an email (COPILOT); November 2023: a figure (SAM ALTMAN) walks from the lab to Microsoft\'s glowing open door and back, check mark BET SAFE; October 2025: a share pie with a cobalt slice (OPENAI\'S SHARES, MICROSOFT ≈27%, ≈$135 BILLION AT THE TIME); a gold key ACCESS UNTIL 2032; rows of cobalt office chairs fill (30 MILLION+ PAID SEATS), one turns gold (1 SEAT = ONE WORKER\'S LICENSE)', {
  mood: 'light', Component: OpenAI, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s112:billion', 'cash', 0.08], ['s119:safe', 'ding', 0.08]] })
