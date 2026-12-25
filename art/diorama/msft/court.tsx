// ---------------------------------------------------------------- s61–s73: the case that nearly split it (night)
// A) s61–s64 a lamp-lit courthouse; MAY 1998; US GOVERNMENT + 20 STATES: twenty little star badges pop in a row; a web
//            browser window with a globe (WEB BROWSER) and pages flying out on "websites"; the browser drops INTO a big
//            Windows screen (INTERNET EXPLORER); a rival browser window (NETSCAPE) is squeezed off the desk.
// B) s65–s70 2000: a gavel strikes and the Microsoft building cracks into two halves (WINDOWS | EVERYTHING ELSE,
//            LIKE OFFICE); an APPEAL paper flies up to a higher court; June 2001: BREAK-UP THROWN OUT and the halves
//            slide back together; the settlement: two figures shake hands, SHARE TECHNICAL DETAILS, a 5-YEAR calendar
//            of OUTSIDE CHECKS; a check mark on "one piece".
// C) s71–s73 EUROPE: a bag €497 MILLION FINE; then the courthouse dims and a glowing phone rises out of a jeans pocket.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Arrow, BB, Bag, Block, Cal, Check, Court, Cross, Defs, G, Gavel, Grain, K, Mark, Night, Phone, Shade, Tag, WinGlyph, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  may61: 's61:may', ninetyeight61: 's61:ninetyeight', government61: 's61:government', twenty61: 's61:twenty', states61: 's61:states#2', court61: 's61:court',
  browser62: 's62:browser', program62: 's62:program', visit62: 's62:visit', websites62: 's62:websites',
  own63: 's63:own', internet63: 's63:internet', explorer63: 's63:explorer', inside63: 's63:inside', windows63: 's63:windows',
  grip64: 's64:grip', squeeze64: 's64:squeeze', rival64: 's64:rival', netscape64: 's64:netscape',
  thousand65: 's65:thousand', judge65: 's65:judge', ruled65: 's65:ruled', law65: 's65:law', split65: 's65:split', two65: 's65:two#2',
  windows66: 's66:windows', everything66: 's66:everything', office66: 's66:office',
  appealed67: 's67:appealed',
  june68: 's68:june', higher68: 's68:higher', threw68: 's68:threw', order68: 's68:order',
  settled69: 's69:settled', share69: 's69:share', technical69: 's69:technical', checks69: 's69:checks', five69: 's69:five', years69: 's69:years',
  stayed70: 's70:stayed', piece70: 's70:piece',
  europe71: 's71:europe', regulators71: 's71:regulators', fined71: 's71:fined', ninetyseven71: 's71:ninetyseven', euros71: 's71:euros',
  danger72: 's72:danger', courtroom72: 's72:courtroom',
  show73: 's73:show', pockets73: 's73:pockets',
}
const EXTRA: string[] = ["s64:microsoft","s69:later","s69:companies"]

// # a browser window with a globe (our drawing)
const Browser: React.FC<{ x: number; y: number; s?: number; o?: number; color?: string; f: number }> = ({ x, y, s = 1, o = 1, color = K.sage, f }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-130} width={340} height={260} rx={16} fill="#fff" /><rect x={-170} y={-130} width={340} height={44} rx={16} fill={color} /><rect x={-170} y={-100} width={340} height={14} fill={color} />
    <rect x={-120} y={-118} width={200} height={20} rx={10} fill="#fff" opacity={0.7} />
    <g transform={`translate(0 20) rotate(${f * 0.6})`}><circle r={70} fill={K.cobaltL} stroke={K.cobalt} strokeWidth={6} /><ellipse rx={30} ry={70} fill="none" stroke={K.cobalt} strokeWidth={5} /><line x1={-70} y1={0} x2={70} y2={0} stroke={K.cobalt} strokeWidth={5} /></g></g>
)

const CourtP: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s65') - 4, BC = c('s71') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const drop = easeInOut(span(f, t.internet63 - 4, t.inside63 + 6))
  const squeeze = easeInOut(span(f, t.netscape64 + 8, t.netscape64 + 34))
  const crack = easeInOut(span(f, t.split65 - 2, t.two65 + 10))
  const rejoin = easeInOut(span(f, t.threw68 - 2, t.order68 + 8))
  const apart = crack * (1 - rejoin)
  const phone = easeOut(span(f, t.show73 - 4, t.pockets73 + 16))
  return (
    <g>
      <Defs night />
      {/* ---------------- A) 1998: the browser case ---------------- */}
      {A > 0 && <g opacity={A}>
        <Night f={f} />
        <g opacity={1 - on(f, t.browser62 - 6, 8)}>
          <Court x={960} y={G} s={1.25} sign="COURT" night o={on(f, t.ninetyeight61 - 6, 8)} />
          <Cal x={280} y={380} s={0.7} top="MAY" big="1998" o={on(f, t.may61 - 2, 8)} />
          <Tag x={1560} y={360} text="US GOVERNMENT" size={44} bg={K.cobaltD} o={on(f, t.government61 - 2, 8)} />
          {Array.from({ length: 20 }, (_, k) => <g key={k} opacity={on(f, t.twenty61 + k, 4)} transform={`translate(${1360 + (k % 5) * 100} ${470 + Math.floor(k / 5) * 80})`}><circle r={30} fill={K.mustard} /><path d="M0 -18 L5 -5 L19 -5 L8 4 L12 18 L0 9 L-12 18 L-8 4 L-19 -5 L-5 -5 Z" fill={K.mustardD} /></g>)}
          <Tag x={1560} y={810} text="+ 20 STATES" size={42} bg={K.ink2} o={on(f, t.states61 - 2, 8)} />
        </g>
        {f >= t.browser62 - 8 && <g opacity={on(f, t.browser62 - 6, 8)}>
          <g opacity={1 - drop}>
            <Browser x={960} y={480} s={1.2} f={f} color={K.cobalt} />
            <Tag x={960} y={700} text="WEB BROWSER" size={46} bg={K.ink} o={on(f, t.browser62 - 2, 8)} />
            {[0, 1, 2].map((k) => { const p = easeOut(span(f, t.websites62 - 2 + k * 3, t.websites62 + 14 + k * 3)); return p > 0 && <rect key={k} x={lerp(1080, 1400 + k * 90, p)} y={lerp(420, 300 + k * 110, p)} width={120} height={90} rx={10} fill="#fff" opacity={1 - p * 0.2} /> })}
          </g>
          {f >= t.own63 - 6 && <g opacity={on(f, t.own63 - 4, 8)}>
            <g transform={`translate(760 ${G})`}><Shade x={0} y={0} w={620} night /><rect x={-300} y={-520} width={600} height={500} rx={24} fill="#3A3F4D" /><rect x={-280} y={-500} width={560} height={460} rx={14} fill="url(#mw-screen)" /><WinGlyph x={-210} y={-430} s={0.3} /><rect x={-80} y={-20} width={160} height={20} fill="#3A3F4D" /></g>
            <Browser x={lerp(960, 760, drop)} y={lerp(480, 640, drop)} s={lerp(1.2, 0.95, drop)} f={f} color={K.cobalt} />
            <Tag x={760} y={250} text="INTERNET EXPLORER" size={48} bg={K.cobaltD} o={on(f, t.explorer63 - 2, 8)} />
            <g transform={`translate(${lerp(1440, 2200, squeeze)} ${lerp(560, 700, squeeze)}) rotate(${20 * squeeze})`} opacity={on(f, t.rival64 - 2, 8)}><Browser x={0} y={0} s={0.9} f={f} color={K.tomato} /><Tag x={0} y={190} text="NETSCAPE" size={44} bg={K.tomatoD} o={on(f, t.netscape64 - 2, 8)} /></g>
            <path d="M1080 640 L1260 640" stroke={K.mustard} strokeWidth={16} strokeLinecap="round" opacity={on(f, t.squeeze64 - 2, 8) * (1 - squeeze)} />
          </g>}
        </g>}
      </g>}

      {/* ---------------- B) split order, appeal, settlement ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Night f={f} />
        <Cal x={250} y={360} s={0.62} top={f >= t.june68 - 2 ? 'JUNE' : 'THE YEAR'} big={f >= t.june68 - 2 ? '2001' : '2000'} o={1 - on(f, t.settled69 - 6, 8)} />
        <g opacity={1 - on(f, t.settled69 - 6, 8)}>
          <Gavel x={360} y={G - 40} s={1.2} p={on(f, t.ruled65, 10)} o={on(f, t.judge65 - 4, 8) * (1 - on(f, t.appealed67 - 4, 8))} />
          <g transform={`translate(${960 - 180 * apart} 0)`}><Block x={-120} y={G} w={240} h={560} color={K.plumL} roof={K.cobaltD} lit={0.8} night /></g>
          <g transform={`translate(${960 + 180 * apart} 0)`}><Block x={120} y={G} w={240} h={560} color={K.plumL} roof={K.cobaltD} lit={0.8} night /></g>
          <Tag x={960} y={G - 650} text="MICROSOFT" size={46} bg={K.cobaltD} o={1 - apart} />
          {apart > 0.05 && <path d={`M960 ${G - 560} L940 ${G - 420} L980 ${G - 300} L945 ${G - 150} L960 ${G}`} stroke={K.mustard} strokeWidth={6} fill="none" opacity={apart} />}
          <Tag x={600} y={G - 650} text="WINDOWS" size={44} bg={K.cobalt} o={on(f, t.windows66 - 2, 8) * apart} />
          <Tag x={1320} y={G - 650} text="EVERYTHING ELSE" size={44} bg={K.tomatoD} o={on(f, t.everything66 - 2, 8) * apart} />
          <Tag x={1320} y={G - 580} text="LIKE OFFICE" size={36} bg={K.ink2} o={on(f, t.office66 - 2, 8) * apart} />
          <g opacity={on(f, t.appealed67 - 2, 8) * (1 - on(f, t.higher68 - 4, 8))} transform={`translate(${lerp(560, 1500, easeInOut(span(f, t.appealed67, t.appealed67 + 30)))} ${lerp(600, 300, easeInOut(span(f, t.appealed67, t.appealed67 + 30)))}) rotate(-10)`}><rect x={-80} y={-100} width={160} height={200} rx={8} fill="#FFF8E4" /><text y={10} textAnchor="middle" fill={K.ink} style={BB(40)}>APPEAL</text></g>
          <g opacity={on(f, t.higher68 - 4, 8)}><Court x={1600} y={G} s={0.6} sign="HIGHER COURT" night /></g>
          <Tag x={1600} y={400} text="BREAK-UP THROWN OUT" size={44} bg={K.sageD} o={on(f, t.threw68 - 2, 8)} />
        </g>
        {f >= t.settled69 - 8 && <g opacity={on(f, t.settled69 - 6, 8)}>
          <Person f={f} who="investor" beats={[[0, 'handshake', 'neutral']]} x={760} y={1045} s={0.6} />
          <Person f={f} who="worker" beats={[[0, 'handshake', 'neutral']]} x={1000} y={1045} s={0.6} flip />
          <Tag x={880} y={350} text="SETTLED" size={52} bg={K.ink} o={on(f, t.settled69, 8)} />
          <Tag x={1480} y={440} text="SHARE TECHNICAL DETAILS" size={40} bg={K.cobaltD} o={on(f, t.technical69 - 2, 8)} />
          <Cal x={1480} y={700} s={0.6} top="OUTSIDE CHECKS" big="5 YRS" color={K.sageD} o={on(f, t.five69 - 2, 8)} />
          <Check x={360} y={520} s={1.2} p={on(f, t.piece70 - 2, 10)} />
          <Tag x={360} y={680} text="STILL ONE COMPANY" size={40} bg={K.sageD} o={on(f, t.piece70, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) Europe's fine, then the danger in people's pockets ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Night f={f} />
        <g opacity={1 - on(f, t.danger72 - 4, 12)}>
          <Court x={700} y={G} s={0.9} sign="EUROPE" night />
          <Bag x={1340} y={G} s={0.95} text="€497 MILLION" color={K.tomatoD} night o={on(f, t.ninetyseven71 - 4, 8)} />
          <Tag x={1340} y={G - 290} text="FINE" size={50} bg={K.ink} o={on(f, t.fined71 - 2, 8)} />
        </g>
        {f >= t.show73 - 8 && <g opacity={on(f, t.show73 - 6, 8)}>
          <g transform={`translate(960 ${G + 40})`}><path d="M-260 0 L-240 -260 Q0 -300 240 -260 L260 0 Z" fill="#3A4C7A" /><path d="M-200 -250 Q0 -150 200 -250" stroke="#2A3858" strokeWidth={10} fill="#2A3858" /><path d="M-240 -260 Q0 -300 240 -260" stroke={K.mustard} strokeWidth={5} fill="none" strokeDasharray="12 10" /></g>
          <circle cx={960} cy={lerp(G - 160, 480, phone)} r={260} fill="url(#mw-glow)" opacity={phone * 0.6} />
          <Phone x={960} y={lerp(G - 120, 480, phone)} s={1.1} color={K.sage} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.court61, 'TAKEN TO COURT', K.cream, 110], [t.ruled65, 'ORDERED TO SPLIT', K.cream, 110], [t.appealed67, 'THE APPEAL', K.cream, 110], [t.settled69, 'THE SETTLEMENT', K.cream, 110], [t.europe71, 'EUROPE', K.cream, 110], [t.danger72, 'THE BIGGER DANGER', K.cream, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} color={K.mustard} />
      <Grain />
    </g>
  )
}

export const MW_COURT = makePiece('mw-court', 'The case that nearly split it (night): a lamp-lit COURT, MAY 1998, US GOVERNMENT and twenty little star badges (+ 20 STATES); a WEB BROWSER window with a spinning globe throws pages out; the browser drops into a big Windows screen (INTERNET EXPLORER) while a red rival browser (NETSCAPE) is pushed off the desk; a gavel strikes and the MICROSOFT building cracks into WINDOWS and EVERYTHING ELSE (LIKE OFFICE); an APPEAL paper flies to a HIGHER COURT, BREAK-UP THROWN OUT, the halves slide back; two figures shake hands (SETTLED), SHARE TECHNICAL DETAILS, a 5 YRS OUTSIDE CHECKS calendar, a check mark STILL ONE COMPANY; EUROPE court and a €497 MILLION FINE bag; the court dims and a glowing phone rises out of a jeans pocket', {
  mood: 'dark', Component: CourtP, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s65:ruled', 'thud', 0.1], ['s65:split', 'crack', 0.08], ['s68:threw', 'swish', 0.08]] })
