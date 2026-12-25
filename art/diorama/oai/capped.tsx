// ---------------------------------------------------------------- s22–s40: the money problem and the capped-profit company
// A) s22–s24 three writing machines small → large, the largest gets stars on "best"; GPT-2 (2019) prints a short paper
//            strip of paragraphs; GPT-3 (2020) is far bigger and prints a long one.
// B) s25–s26 the letters G P T unfold into GENERATIVE / PRE-TRAINED / TRANSFORMER; pages pour into the machine on "text" and
//            a word strip ONCE UPON A ___ fills with TIME on "next word".
// C) s27–s28 each bigger machine plugs into more server racks; a coin meter spins on "costs a fortune"; the greenhouse has only
//            a small donation jar ("only spend what people give").
// D) s29–s36 the new shape: the greenhouse on top, a company box slides in underneath on "underneath"; investor coins enter it;
//            a glass ceiling line 100× on "limit"/"hundred"; worked example: a $10M stack grows up to the $1B line; coins above
//            the line float up into the greenhouse on "charity"; tag CAPPED PROFIT.
// E) s37–s40 a MICROSOFT tower sends a $1B sack and its cloud racks; the chat box plugs into Microsoft's products; a front-row
//            seat with MICROSOFT on it; an empty spotlit stage on "a product people could see".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Cal, ChatBox, Coin, Day, Defs, G, Grain, Greenhouse, IN, Mark, Night, O, Rack, Sack, Shade, Tag, Tower, cues, easeInOut, fadeIn, lerp, on, pop, rnd, scene, span, clamp01 } from './kit'
import { Chair } from './hook'

const M = {
  researchers22: 's22:researchers', best22: 's22:best', biggest22: 's22:biggest',
  nineteen23: 's23:nineteen', gpt223: 's23:gpt2', paragraphs23: 's23:paragraphs', human23: 's23:human',
  later24: 's24:later', gpt324: 's24:gpt3', bigger24: 's24:bigger',
  gpt25: 's25:gpt', generative25: 's25:generative', pretrained25: 's25:pretrained', transformer25: 's25:transformer',
  plain26: 's26:plain', text26: 's26:text', next26: 's26:next', write26: 's26:write',
  bigger27: 's27:bigger', computer27: 's27:computer', costs27: 's27:costs', fortune27: 's27:fortune',
  charity28: 's28:charity', spend28: 's28:spend', give28: 's28:give',
  nineteen29: 's29:nineteen', unusual29: 's29:unusual',
  charity30: 's30:charity', top30: 's30:top', underneath30: 's30:underneath', investors30: 's30:investors', money30: 's30:money',
  limit31: 's31:limit', earn31: 's31:earn', first31: 's31:first', hundred31: 's31:hundred', times31: 's31:times',
  works32: 's32:works', ten33: 's33:ten', million33: 's33:million',
  well34: 's34:well', billion34: 's34:billion', hundred34: 's34:hundred',
  above35: 's35:above', line35: 's35:line', charity35: 's35:charity',
  capped36: 's36:capped', profit36: 's36:profit',
  microsoft37: 's37:microsoft', billion37: 's37:billion', cloud37: 's37:cloud', computers37: 's37:computers',
  agree38: 's38:agree', return38: 's38:return', technology38: 's38:technology', products38: 's38:products',
  cash39: 's39:cash', computers39: 's39:computers', frontrow39: 's39:frontrow', seat39: 's39:seat',
  money40: 's40:money', product40: 's40:product', see40: 's40:see',
}
const EXTRA: string[] = ["s26:trained","s34:get","s37:same","s37:its","s40:didn't"]

// # a writing machine of size s with a paper strip (strip 0..1)
const Writer: React.FC<{ x: number; y: number; s: number; f: number; strip?: number; label?: string; o?: number; stars?: number }> = ({ x, y, s, f, strip = 0, label, o = 1, stars = 0 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><Shade x={0} y={0} w={420} />
    <rect x={-170} y={-360} width={340} height={360} rx={40} fill={O.tealL} /><rect x={-170} y={-360} width={80} height={360} rx={40} fill="#fff" opacity={0.15} />
    <rect x={-130} y={-320} width={260} height={150} rx={20} fill={O.teal} />{[0, 1, 2].map((k) => <rect key={k} x={-104} y={-296 + k * 40} width={lerp(60, 200, 0.5 + 0.5 * Math.sin(f / 8 + k * 2))} height={16} rx={8} fill={O.mint} />)}
    <rect x={-110} y={-80} width={220} height={18} rx={9} fill={O.ink} />
    {strip > 0 && <g><rect x={-90} y={-70} width={180} height={300 * strip} fill="#fff" />{Array.from({ length: Math.floor(strip * 7) }, (_, k) => <path key={k} d={`M-70 ${-40 + k * 40} q18 -12 36 0 t36 0 t36 0 t36 0`} stroke={O.ink2} strokeWidth={4} fill="none" />)}</g>}
    {label && <text y={-390} textAnchor="middle" fill={O.ink} style={BB(64)}>{label}</text>}
    {Array.from({ length: Math.round(stars * 3) }, (_, k) => <path key={k} d="M0 -26 L8 -8 L26 -6 L12 8 L16 26 L0 16 L-16 26 L-12 8 L-26 -6 L-8 -8 Z" fill={O.sun} transform={`translate(${-80 + k * 80} -430)`} />)}
  </g>
)

const Capped: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s25') - 4, BC = c('s27') - 4, CD = c('s29') - 4, DE = c('s37') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = scene(f, CD, DE), Es = fadeIn(f, DE)
  const box = easeInOut(span(f, t.underneath30 - 6, t.investors30 + 6))
  const grow = easeInOut(span(f, t.well34, t.billion34 + 10))
  const capY = 300 // # the 100× ceiling line (for the $10M → $1B example)
  return (
    <g>
      <Defs />
      {/* ---------------- A) bigger systems write better: GPT-2, GPT-3 ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} />
        <g opacity={1 - on(f, t.nineteen23 - 6, 8)}>{[[480, 0.45], [960, 0.7], [1480, 1.0]].map(([x, s], k) => <Writer key={k} x={x} y={G} s={s} f={f + k * 9} o={on(f, t.researchers22 - 4 + k * 4, 8)} stars={k === 2 ? on(f, t.best22, 10) : 0} />)}</g>
        {f >= t.nineteen23 - 10 && <g opacity={on(f, t.nineteen23 - 6, 8)}>
          <Writer x={560} y={G} s={0.55} f={f} label="GPT-2 · 2019" strip={span(f, t.paragraphs23 - 4, t.human23 + 10) * 0.5} o={on(f, t.gpt223 - 4, 8)} />
          <Writer x={1300} y={G} s={1.15} f={f} label="GPT-3 · 2020" strip={span(f, t.gpt324, t.bigger24 + 20)} o={on(f, t.gpt324 - 4, 8)} />
          <Tag x={1300} y={G + 80} text="FAR BIGGER" size={46} bg={O.coral} o={on(f, t.bigger24 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- B) what GPT means, in plain words ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} arches={false} />
        <g opacity={1 - on(f, t.plain26 - 6, 8)}>{[['G', 'GENERATIVE', t.generative25, O.coral], ['P', 'PRE-TRAINED', t.pretrained25, O.mintD], ['T', 'TRANSFORMER', t.transformer25, O.lilac]].map(([l, w, a, col], k) => <g key={k} transform={`translate(${420 + k * 540} 520)`} opacity={on(f, t.gpt25 - 4, 8)}>
          <rect x={-200} y={-200} width={400} height={400} rx={50} fill={col as string} /><text y={70} textAnchor="middle" fill="#fff" style={BB(220)}>{l}</text>
          <Tag x={0} y={270} text={w as string} size={48} bg={O.ink} o={on(f, (a as number) - 2, 8)} /></g>)}</g>
        {f >= t.plain26 - 10 && <g opacity={on(f, t.plain26 - 6, 8)}>
          <Writer x={1460} y={G} s={0.9} f={f} />
          {Array.from({ length: 6 }, (_, k) => { const p = span(f, t.text26 - 6 + k * 3, t.text26 + 14 + k * 3); return p > 0 && p < 1 && <g key={k} transform={`translate(${lerp(100, 1300, p)} ${lerp(300, 560, p)}) rotate(${p * 160})`}><rect x={-40} y={-50} width={80} height={100} rx={8} fill="#fff" />{[0, 1, 2].map((j) => <rect key={j} x={-26} y={-30 + j * 22} width={52} height={8} rx={4} fill={O.inkL} />)}</g> })}
          {['ONCE', 'UPON', 'A'].map((w, k) => <g key={k} transform={`translate(${260 + k * 230} 760)`}><rect x={-100} y={-50} width={200} height={100} rx={24} fill="#fff" /><text y={20} textAnchor="middle" fill={O.ink} style={BB(64)}>{w}</text></g>)}
          <g transform="translate(950 760)"><rect x={-100} y={-50} width={200} height={100} rx={24} fill={on(f, t.next26, 8) > 0.5 ? O.mintL : O.sunL} /><text y={20} textAnchor="middle" fill={O.ink} style={BB(64)}>{on(f, t.next26, 8) > 0.5 ? 'TIME' : '?'}</text></g>
        </g>}
      </g>}

      {/* ---------------- C) computer power costs a fortune; a charity only spends gifts ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Night f={f} />
        <g opacity={1 - on(f, t.charity28 - 6, 8)}>
          {[0, 1, 2].map((k) => <Writer key={k} x={300 + k * 420} y={G} s={0.45 + k * 0.2} f={f} o={on(f, t.bigger27 - 4 + k * 4, 8)} />)}
          {Array.from({ length: 6 }, (_, k) => <Rack key={k} x={1440 + (k % 3) * 150} y={G - Math.floor(k / 3) * 0} s={0.55} f={f} seed={k} o={on(f, t.computer27 - 2 + k * 2, 6)} />).slice(0, 3)}
          <g transform="translate(1590 300)" opacity={on(f, t.costs27 - 4, 8)}><circle r={110} fill={O.sunL} /><g transform={`rotate(${f * 12})`}><rect x={-6} y={-90} width={12} height={90} rx={6} fill={O.coralD} /></g><text y={60} textAnchor="middle" fill={O.ink} style={BB(46)}>$$$</text></g>
          <Tag x={1590} y={450} text="A FORTUNE" size={48} bg={O.coral} o={on(f, t.fortune27 - 2, 8)} />
        </g>
        {f >= t.charity28 - 8 && <g opacity={on(f, t.charity28 - 6, 8)}>
          <Greenhouse x={760} y={G} s={0.9} sign="CHARITY" />
          <g><rect x={1220} y={G - 200} width={200} height={200} rx={30} fill="#fff" fillOpacity={0.5} stroke="#fff" strokeWidth={6} /><rect x={1236} y={G - 60} width={168} height={50} rx={16} fill={O.sun} /></g>
          {[0, 1].map((k) => { const p = ((f - t.give28) / 30 + k / 2) % 1; return f > t.give28 - 4 && <Coin key={k} x={1320} y={lerp(G - 400, G - 70, p)} r={26} o={1 - p} /> })}
          <Tag x={1320} y={G + 80} text="ONLY WHAT PEOPLE GIVE" size={42} bg={O.ink} o={on(f, t.spend28 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- D) the capped-profit company: 100x limit ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Day f={f} />
        <Cal x={230} y={330} s={0.7} top="THE YEAR" big="2019" o={on(f, t.nineteen29 - 4, 8) * (1 - on(f, t.works32 - 6, 8))} />
        <g transform={`translate(0 ${lerp(0, -310, box)})`}><Greenhouse x={760} y={G} s={0.75} sign="CHARITY" glow={on(f, t.charity35, 12) * 0.8} /></g>
        <g transform={`translate(${lerp(-700, 0, box)} 0)`} opacity={on(f, t.underneath30 - 6, 8)}>
          <rect x={560} y={G - 220} width={400} height={220} rx={24} fill={O.coral} /><rect x={580} y={G - 205} width={360} height={30} rx={12} fill="#fff" opacity={0.25} /><text x={760} y={G - 90} textAnchor="middle" fill="#fff" style={BB(60)}>THE COMPANY</text>
        </g>
        {[0, 1, 2].map((k) => { const p = span(f, t.money30 - 4 + k * 4, t.money30 + 14 + k * 4); return p > 0 && p < 1 && <Coin key={k} x={lerp(1900, 820 + k * 60, p)} y={G - 160} r={28} spin={f / 5} /> })}
        {/* # the 100x glass ceiling and the worked example */}
        <g opacity={on(f, t.limit31 - 4, 8)}>
          <rect x={1100} y={capY} width={700} height={10} rx={5} fill={O.ink} /><rect x={1100} y={capY - 14} width={700} height={38} rx={19} fill="#fff" fillOpacity={0.4} />
          <Tag x={1450} y={capY - 60} text="LIMIT: 100× WHAT THEY PUT IN" size={42} bg={O.ink} o={on(f, t.hundred31 - 2, 8) * (1 - on(f, t.billion34, 8))} />
          <Tag x={1450} y={capY - 60} text="$1 BILLION LINE" size={44} bg={O.ink} o={on(f, t.billion34, 8)} />
          <rect x={1340} y={G - lerp(40, G - capY, grow)} width={220} height={lerp(40, G - capY, grow)} rx={16} fill={O.sun} opacity={on(f, t.ten33 - 4, 8)} />
          <Tag x={1450} y={G + 80} text="$10M PUT IN" size={44} bg={O.sunD} o={on(f, t.ten33 - 2, 8)} />
          {[0, 1, 2].map((k) => { const p = ((f - t.above35) / 26 + k / 3) % 1; return f > t.above35 - 2 && <Coin key={k} x={lerp(1450, 760, p)} y={lerp(capY - 30, 380, p) - Math.sin(p * Math.PI) * 100} r={24} o={on(f, t.above35 - 2, 6) * (1 - span(f, t.capped36 + 20, t.capped36 + 30))} /> })}
        </g>
        <Tag x={760} y={G + 80} text="CAPPED PROFIT" size={50} bg={O.coral} o={on(f, t.capped36 - 2, 8)} />
      </g>}

      {/* ---------------- E) Microsoft: cash and computers, a front-row seat ---------------- */}
      {Es > 0 && <g opacity={Es}>
        <Day f={f} />
        <g opacity={1 - on(f, t.money40 - 6, 8)}>
          <Tower x={1560} y={G} w={340} h={640} name="MICROSOFT" color="#BFD8E6" lit={0.8} />
          <Greenhouse x={560} y={G} s={0.7} sign="OPENAI" />
          <g transform={`translate(${lerp(1400, 860, easeInOut(span(f, t.billion37 - 4, t.billion37 + 16)))} ${G})`} opacity={on(f, t.billion37 - 4, 8)}><Sack x={0} y={0} s={0.7} text="$1B" /></g>
          {[0, 1].map((k) => <Rack key={k} x={1000 + k * 140} y={G} s={0.5} f={f} seed={k + 20} o={on(f, t.cloud37 - 2 + k * 3, 8) * (1 - on(f, t.agree38 - 6, 8))} />)}
          <g opacity={on(f, t.technology38 - 4, 8)}><ChatBox x={1100} y={520} s={0.5} f={f} /><path d={`M1220 520 L${lerp(1220, 1390, on(f, t.products38 - 2, 14))} 520`} stroke={O.mintD} strokeWidth={12} strokeLinecap="round" /></g>
          <Tag x={1100} y={300} text="USED IN ITS PRODUCTS" size={40} bg={O.ink} o={on(f, t.products38 - 2, 8) * (1 - on(f, t.cash39 - 4, 8))} />
          <g opacity={on(f, t.frontrow39 - 4, 8)}><Chair x={1100} y={G} s={0.8} color={O.skyD} /><Tag x={1100} y={G + 80} text="A FRONT-ROW SEAT" size={42} bg={O.skyD} /></g>
        </g>
        {f >= t.money40 - 10 && <g opacity={on(f, t.money40 - 6, 8)}>
          <path d="M960 0 L640 900 L1280 900 Z" fill={O.sunL} opacity={0.5} />
          <rect x={560} y={G - 60} width={800} height={60} rx={14} fill={O.ink2} />
          <text x={960} y={620} textAnchor="middle" fill={O.ink2} style={BB(120)} opacity={on(f, t.product40 - 2, 8)}>?</text>
          <Tag x={960} y={300} text="A PRODUCT PEOPLE CAN SEE?" size={50} bg={O.ink} o={on(f, t.see40 - 4, 8)} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.researchers22, 'BIGGER WRITES BETTER', O.ink, 104], [t.gpt25, 'WHAT GPT MEANS', O.ink, 104], [t.bigger27, 'COMPUTER POWER COSTS A FORTUNE', O.white, 92], [t.charity28, 'A CHARITY CAN ONLY SPEND GIFTS', O.white, 92], [t.nineteen29, 'A NEW SHAPE', O.ink, 110], [t.works32, 'HOW THE LIMIT WORKS', O.ink, 104], [t.microsoft37, 'MICROSOFT ARRIVES', O.ink, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const OA_CAPPED = makePiece('oa-capped', 'The money problem: three writing machines small to large, the largest gets stars; GPT-2 · 2019 prints a short strip, GPT-3 · 2020 is far bigger with a long strip; big letters G, P, T unfold into GENERATIVE, PRE-TRAINED, TRANSFORMER; pages pour into a machine and ONCE UPON A ? fills with TIME; on a blueprint night, bigger machines plug into server racks and a coin meter spins (A FORTUNE); a CHARITY greenhouse with a small donation jar (ONLY WHAT PEOPLE GIVE); 2019: the greenhouse lifts and a coral box THE COMPANY slides underneath, investor coins go in, a glass ceiling LIMIT: 100× WHAT THEY PUT IN, a $10M bar grows up to the $1 BILLION LINE and coins above it float up to the charity (CAPPED PROFIT); a MICROSOFT tower slides a $1B sack and cloud racks to OpenAI, the chat box is plugged into Microsoft (USED IN ITS PRODUCTS), A FRONT-ROW SEAT; an empty spotlit stage (A PRODUCT PEOPLE CAN SEE?)', {
  mood: 'light', Component: Capped, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s34:billion', 'ding', 0.08], ['s37:billion', 'thud', 0.08]] })
