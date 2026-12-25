// ---------------------------------------------------------------- s74–s85: the lost phone years
// A) s74–s75 a desk nameplate CHIEF EXECUTIVE passes from one figure (BILL GATES) to another (STEVE BALLMER) on
//            "handed"; a Windows screen and an Office page drop coins into a big jar on "plenty of money".
// B) s76–s78 a smartphone grows huge on "smartphone"; two phones (APPLE, GOOGLE) stand in the light while a small cobalt
//            phone gets a cross on "not Microsoft"; a race track: the two phones far ahead, the cobalt phone lagging.
// C) s79–s83 2013: a NOKIA PHONES building; a $7.2 BILLION bag slides over on "seven point two"; on "didn't work" the
//            phone cracks; 2015: a value bar drains by $7.6 BILLION WRITTEN DOWN; an account book shows WORTH FAR LESS.
// D) s84–s85 Microsoft's coin pile stays tall but a giant phone shadow walks past it (MISSED); a compass on the desk spins
//            and an empty chair in a spotlight waits on "new leader".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Arrow, BB, Bag, Bar, Block, Cal, Coin, Cross, Defs, Desk, Doc, G, Grain, K, Laptop, Mark, Phone, Shade, Tag, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  bill74: 's74:bill', gates74: 's74:gates', handed74: 's74:handed', chief74: 's74:chief', job74: 's74:job', steve74: 's74:steve', ballmer74: 's74:ballmer',
  windows75: 's75:windows', office75: 's75:office', plenty75: 's75:plenty', money75: 's75:money',
  next76: 's76:next', computer76: 's76:computer', smartphone76: 's76:smartphone',
  phones77: 's77:phones', bought77: 's77:bought', apple77: 's77:apple', google77: 's77:google', not77: 's77:not', microsoft77: 's77:microsoft',
  own78: "s78:microsoft's", phone78: 's78:phone', never78: 's78:never', caught78: 's78:caught',
  thirteen79: 's79:thirteen', buy79: 's79:buy', nokia79: "s79:nokia's", build79: 's79:build', phones79: 's79:phones',
  closed80: 's80:closed', april80: 's80:april', seven80: 's80:seven', billion80: 's80:billion',
  work81: "s81:didn't",
  fifteen82: 's82:fifteen', wrote82: 's82:wrote', six82: 's82:six', billion82: 's82:billion', phone82: 's82:phone',
  writedown83: 's83:writedown', admitting83: 's83:admitting', accounts83: 's83:accounts', paid83: 's83:paid', less83: 's83:less',
  rich84: 's84:rich', missed84: 's84:missed', biggest84: 's84:biggest', computer84: 's84:computer', generation84: 's84:generation',
  direction85: 's85:direction', leader85: 's85:leader',
}
const EXTRA: string[] = []

const Phones: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s76') - 4, BC = c('s79') - 4, CD = c('s84') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const pass = easeInOut(span(f, t.handed74 - 2, t.job74 + 10))
  const grow = easeOut(span(f, t.smartphone76 - 6, t.smartphone76 + 12))
  const race = easeInOut(span(f, t.own78 - 2, t.caught78 + 16))
  const bag = easeInOut(span(f, t.seven80 - 4, t.billion80 + 12))
  const drain = easeInOut(span(f, t.six82 - 4, t.billion82 + 14))
  const walk = easeInOut(span(f, t.missed84 - 6, t.generation84 + 10))
  return (
    <g>
      <Defs />
      {/* ---------------- A) 2000: Ballmer takes over; Windows + Office keep earning ---------------- */}
      {A > 0 && <g opacity={A}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.windows75 - 6, 8)}>
          <Mini look="max" x={620} y={G + 120} scale={1.3} frame={f} seed={301} />
          <Mini look="investor" x={1300} y={G + 120} scale={1.3} frame={f} seed={302} />
          <Tag x={620} y={G - 230} text="BILL GATES" size={42} bg={K.ink} o={on(f, t.gates74 - 4, 8)} />
          <Tag x={1300} y={G - 230} text="STEVE BALLMER" size={42} bg={K.ink2} o={on(f, t.ballmer74 - 4, 8)} />
          <g transform={`translate(${lerp(700, 1220, pass)} ${G - 140 - 120 * Math.sin(pass * Math.PI)})`}><path d="M-150 30 L-120 -40 L120 -40 L150 30 Z" fill={K.oakD} /><rect x={-150} y={30} width={300} height={20} fill={K.oak} /><text y={6} textAnchor="middle" fill={K.mustardL} style={BB(34, 3)}>CHIEF EXECUTIVE</text></g>
        </g>
        {f >= t.windows75 - 8 && <g opacity={on(f, t.windows75 - 6, 8)}>
          <Laptop x={560} y={G} s={0.7} f={f} />
          <Doc x={1360} y={G - 170} s={0.9} kind="word" o={on(f, t.office75 - 2, 8)} />
          <g transform={`translate(960 ${G})`}><Shade x={0} y={0} w={320} /><path d="M-130 -300 L130 -300 L150 0 L-150 0 Z" fill="#DCEBFF" opacity={0.6} stroke="#fff" strokeWidth={8} /><rect x={-140} y={-320} width={280} height={30} rx={10} fill={K.ink2} />
            {Array.from({ length: 12 }, (_, k) => { const q = clamp01((f - t.plenty75 + 2 - k * 2) / 8); return q > 0 && <Coin key={k} x={-80 + (k % 4) * 54} y={-36 - Math.floor(k / 4) * 60 - (1 - q) * 300} r={30} o={q} /> })}</g>
          <Tag x={960} y={500} text="PLENTY OF MONEY" size={46} bg={K.sageD} o={on(f, t.money75 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- B) the smartphone, and Microsoft falls behind ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.own78 - 6, 8)}>
          <Phone x={960} y={lerp(G - 120, 560, grow)} s={lerp(0.4, 1.35, grow)} color={K.sage} o={on(f, t.next76 - 2, 8) * (1 - on(f, t.phones77 - 4, 8))} />
          {f >= t.phones77 - 6 && <g opacity={on(f, t.phones77 - 4, 8)}>
            <circle cx={620} cy={560} r={280} fill="url(#mw-glow)" opacity={0.6} /><circle cx={1060} cy={560} r={280} fill="url(#mw-glow)" opacity={0.6} />
            <Phone x={620} y={560} s={1.05} color={K.inkL} label="APPLE" o={on(f, t.apple77 - 2, 8)} />
            <Phone x={1060} y={560} s={1.05} color={K.sage} label="GOOGLE" o={on(f, t.google77 - 2, 8)} />
            <Phone x={1520} y={600} s={0.75} color={K.cobalt} o={on(f, t.not77 - 4, 8)} />
            <Cross x={1520} y={600} s={0.9} p={on(f, t.microsoft77 - 2, 12)} />
            <Tag x={1520} y={810} text="MICROSOFT" size={36} bg={K.cobaltD} o={on(f, t.microsoft77 - 2, 8)} />
          </g>}
        </g>
        {f >= t.own78 - 8 && <g opacity={on(f, t.own78 - 6, 8)}>
          {[0, 1, 2].map((k) => <rect key={k} x={120} y={420 + k * 160} width={1680} height={8} rx={4} fill={K.oakD} opacity={0.4} />)}
          <rect x={1700} y={380} width={14} height={520} fill={K.ink} /><path d="M1714 380 L1800 410 L1714 440 Z" fill={K.tomato} />
          <Phone x={lerp(300, 1400, race)} y={360} s={0.5} color={K.inkL} r={8} />
          <Phone x={lerp(300, 1300, race)} y={520} s={0.5} color={K.sage} r={8} />
          <Phone x={lerp(300, 560, race)} y={680} s={0.5} color={K.cobalt} r={8} />
          <Tag x={560} y={830} text="NEVER CAUGHT UP" size={42} bg={K.cobaltD} o={on(f, t.caught78 - 2, 8)} />
        </g>}
      </g>}

      {/* ---------------- C) Nokia: $7.2B in, $7.6B written down ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Desk f={f} />
        <Cal x={250} y={360} s={0.65} top={f >= t.fifteen82 - 2 ? 'THE YEAR' : f >= t.april80 - 2 ? 'APRIL' : 'THE YEAR'} big={f >= t.fifteen82 - 2 ? '2015' : f >= t.april80 - 2 ? '2014' : '2013'} o={on(f, t.thirteen79 - 2, 8) * (1 - on(f, t.writedown83 - 6, 8))} />
        <g opacity={1 - on(f, t.fifteen82 - 6, 8)}>
          <Block x={1400} y={G} w={420} h={420} color="#D8DEE8" roof={K.sageD} lit={0.5} o={on(f, t.nokia79 - 4, 8)} />
          <Tag x={1400} y={G - 500} text="NOKIA PHONES" size={44} bg={K.sageD} o={on(f, t.nokia79 - 2, 8)} />
          <Block x={560} y={G} w={340} h={320} color={K.beige} roof={K.tomatoD} lit={0.6} />
          <Tag x={560} y={G - 400} text="MICROSOFT" size={42} bg={K.cobaltD} />
          <Bag x={lerp(820, 1060, bag)} y={G} s={0.8} text="$7.2 BILLION" o={on(f, t.seven80 - 4, 8)} />
          <Phone x={1400} y={G - 210} s={0.55} color={K.cobalt} crack={on(f, t.work81, 12)} o={on(f, t.build79 - 2, 8)} />
        </g>
        {f >= t.fifteen82 - 8 && <g opacity={on(f, t.fifteen82 - 6, 8)}>
          <g opacity={1 - on(f, t.writedown83 - 6, 8)}>
            <rect x={460} y={480} width={1000} height={130} rx={16} fill="#fff" stroke={K.inkL} strokeWidth={4} />
            <Bar x={470} y={490} w={980 * (1 - 0.9 * drain)} h={110} color={K.cobalt} label="PHONE BUSINESS VALUE" ls={40} />
            <Tag x={960} y={720} text="$7.6 BILLION WRITTEN DOWN" size={54} bg={K.tomatoD} o={on(f, t.billion82 - 2, 8)} />
          </g>
          {f >= t.writedown83 - 8 && <g opacity={on(f, t.writedown83 - 6, 8)} transform="translate(960 560)">
            <rect x={-420} y={-230} width={840} height={460} rx={16} fill={K.tomatoD} /><rect x={-400} y={-214} width={390} height={428} rx={8} fill="#FFF8E4" /><rect x={10} y={-214} width={390} height={428} rx={8} fill="#FFF8E4" />
            {[0, 1, 2, 3].map((k) => <rect key={k} x={-370} y={-170 + k * 60} width={330} height={10} rx={5} fill={K.inkL} />)}
            <text x={-205} y={150} textAnchor="middle" fill={K.ink2} style={BB(48)}>PAID</text>
            <g opacity={on(f, t.paid83 - 2, 8)}><rect x={60} y={-150} width={110} height={260} rx={8} fill={K.cobalt} /><rect x={220} y={60} width={110} height={50} rx={8} fill={K.tomato} opacity={on(f, t.less83 - 4, 8)} /></g>
            <text x={205} y={170} textAnchor="middle" fill={K.tomatoD} style={BB(44)} opacity={on(f, t.less83 - 2, 8)}>WORTH FAR LESS</text>
          </g>}
        </g>}
      </g>}

      {/* ---------------- D) still rich, but it missed the phone; a new direction ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Desk f={f} />
        <g opacity={1 - on(f, t.direction85 - 6, 8)}>
          {Array.from({ length: 8 }, (_, k) => <g key={k} transform={`translate(560 ${G - 30 - k * 46})`}><ellipse rx={140} ry={32} cy={8} fill={K.mustardD} /><ellipse rx={140} ry={32} fill="url(#mw-gold)" /></g>)}
          <Tag x={560} y={G - 460} text="STILL RICH" size={46} bg={K.ink} o={on(f, t.rich84 - 2, 8)} />
          <g transform={`translate(${lerp(2100, 1300, walk)} 0)`} opacity={on(f, t.missed84 - 4, 8)}><Phone x={0} y={560} s={1.6} color={K.sage} /></g>
          <Tag x={1300} y={880} text="MISSED THE PHONE" size={46} bg={K.tomatoD} o={on(f, t.computer84 - 2, 8)} />
        </g>
        {f >= t.direction85 - 8 && <g opacity={on(f, t.direction85 - 6, 8)}>
          <g transform="translate(700 600)"><circle r={170} fill={K.oakD} /><circle r={150} fill="#FFF8E4" /><g transform={`rotate(${lerp(-200, 40, easeOut(span(f, t.direction85 - 4, t.direction85 + 30))) + 6 * Math.sin(f / 8) * (1 - on(f, t.direction85 + 30, 10))})`}><path d="M0 -120 L22 0 L0 30 L-22 0 Z" fill={K.tomato} /><path d="M0 120 L22 0 L0 -30 L-22 0 Z" fill={K.inkL} /></g><circle r={14} fill={K.ink} /></g>
          <g opacity={on(f, t.leader85 - 4, 8)}><path d="M1260 0 L1340 0 L1560 900 L1040 900 Z" fill="#FFF1C2" opacity={0.5} /><g transform="translate(1300 900)"><rect x={-80} y={-330} width={160} height={190} rx={40} fill={K.cobalt} /><rect x={-100} y={-150} width={200} height={44} rx={18} fill={K.cobalt} /><rect x={-10} y={-106} width={20} height={70} fill={K.ink} /><path d="M-80 -20 L80 -20" stroke={K.ink} strokeWidth={10} strokeLinecap="round" /></g></g>
          <Tag x={1300} y={480} text="A NEW LEADER" size={46} bg={K.ink} o={on(f, t.leader85 - 2, 8)} />
        </g>}
      </g>}

      <Headline f={f} lines={[[t.bill74, 'A NEW BOSS', K.ink, 110], [t.smartphone76, 'THE SMARTPHONE', K.ink, 110], [t.nokia79, 'BUYING NOKIA PHONES', K.ink, 104], [t.wrote82, 'THE WRITE-DOWN', K.ink, 110], [t.missed84, 'A MISSED GENERATION', K.ink, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_PHONES = makePiece('mw-phones', 'The lost phone years: a wooden CHIEF EXECUTIVE nameplate arcs from BILL GATES to STEVE BALLMER; a laptop with our window drawing and an Office page fill a glass jar with coins (PLENTY OF MONEY); a smartphone grows huge; two phones in the light (APPLE, GOOGLE) and a small cobalt MICROSOFT phone crossed; a race track where two phones speed ahead and the cobalt one lags (NEVER CAUGHT UP); 2013/2014: a NOKIA PHONES building, a $7.2 BILLION bag slides to it and its phone cracks; 2015: a PHONE BUSINESS VALUE bar drains ($7.6 BILLION WRITTEN DOWN); an open account book PAID vs WORTH FAR LESS; a tall coin stack STILL RICH while a giant phone passes by (MISSED THE PHONE); a compass spins and settles; an empty cobalt chair in a spotlight (A NEW LEADER)', {
  mood: 'light', Component: Phones, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s76:smartphone', 'pop', 0.06], ['s81:didn\'t', 'crack', 0.08], ['s82:billion', 'thud', 0.08]] })
