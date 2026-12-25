// ---------------------------------------------------------------- s86–s104: renting out computers
// A) s86–s88 a new figure (SATYA NADELLA) pins a cobalt cloud in the middle of a corkboard plan on "center"; the cloud
//            gets its name AZURE and a FEB 2010 calendar.
// B) s89–s96 step 1: a data-center hall builds up (DATA CENTER); step 2: a little online shop with a web page; a glowing
//            cable runs from the shop to the hall (RENTS OVER THE INTERNET); step 3: crowds at the shop and every rack
//            lights (BUSY DAY), then only two racks light (QUIET DAY); step 4: a meter ticks (PAY FOR WHAT YOU USE);
//            a box of machines + wrench is crossed for the shop; coins flow from the hall on "earns money".
// C) s97–s104 an Office box (BOUGHT ONCE) turns into a monthly calendar (MICROSOFT 365); A MADE-UP EXAMPLE: two jars,
//            $120 ONCE and $10 A MONTH; after year 1 both reach $120; after 5 years the monthly jar fills to $600 (5×);
//            a loop arrow PAID AGAIN AND AGAIN.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { Arrow, BB, Block, Cal, Cloud, Coin, Cross, Defs, Desk, Doc, G, Grain, Hall, K, Mark, Shade, Tag, WinGlyph, cues, easeInOut, easeOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  microsoft86: 's86:microsoft', named86: 's86:named', satya86: 's86:satya', nadella86: 's86:nadella',
  cloud87: 's87:cloud', center87: 's87:center', plans87: "s87:microsoft's",
  azure88: 's88:azure', paying88: 's88:paying', february88: 's88:february', ten88: 's88:ten',
  works89: 's89:works', step89: 's89:step',
  one90: 's90:one', builds90: 's90:builds', buildings90: 's90:buildings', computers90: 's90:computers', data90: 's90:data', centers90: 's90:centers',
  two91: 's91:two', shop91: 's91:shop', website91: 's91:website',
  buying92: 's92:buying', rents92: 's92:rents', internet92: 's92:internet',
  three93: 's93:three', busy93: 's93:busy', more93: 's93:more', quiet93: 's93:quiet', less93: 's93:less',
  four94: 's94:four', pays94: 's94:pays', uses94: 's94:uses', electricity94: 's94:electricity', bill94: 's94:bill',
  never95: 's95:never', buy95: 's95:buy', fix95: 's95:fix', replace95: 's95:replace', machine95: 's95:machine',
  earns96: 's96:earns', money96: 's96:money', work96: 's96:work',
  office97: 's97:office', similar97: 's97:similar',
  box98: 's98:box', once98: 's98:once',
  businesses99: 's99:businesses', microsoft99: 's99:microsoft', sixtyfive99: 's99:sixtyfive', month99: 's99:month', year99: 's99:year',
  madeup100: 's100:madeup', example100: 's100:example',
  program101: 's101:program', twenty101: 's101:twenty', once101: 's101:once', ten101: 's101:ten', month101: 's101:month',
  year102: 's102:year', same102: 's102:same', twenty102: 's102:twenty',
  five103: 's103:five', six103: 's103:six', times103: 's103:times',
  renting104: 's104:renting', subscriptions104: 's104:subscriptions', again104: 's104:again', once104: 's104:once',
}
const EXTRA: string[] = ["s88:microsoft's","s91:let's","s100:matters","s103:plan","s104:company"]

// # a glass jar filled to p (0..1) with gold coins, a label under it
const Jar: React.FC<{ x: number; p: number; label: string; value: string; color: string; o?: number }> = ({ x, p, label, value, color, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${G})`}><Shade x={0} y={0} w={320} />
    <rect x={-120} y={-560 * p} width={240} height={560 * p} rx={8} fill="url(#mw-gold)" />
    {Array.from({ length: Math.floor(p * 14) }, (_, k) => <ellipse key={k} cx={0} cy={-k * 40 - 20} rx={110} ry={10} fill={K.mustardD} opacity={0.35} />)}
    <path d="M-140 -600 L-140 -10 Q-140 0 -130 0 L130 0 Q140 0 140 -10 L140 -600" stroke="#fff" strokeWidth={10} fill="#DCEBFF" fillOpacity={0.18} />
    <rect x={-150} y={-620} width={300} height={26} rx={10} fill={color} />
    <text y={-560 * p - 24} textAnchor="middle" fill={K.ink} style={BB(70)}>{value}</text>
    <Tag x={0} y={70} text={label} size={40} bg={color} />
  </g>
)

const CloudP: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s89') - 4, BC = c('s97') - 4, CD = c('s100') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const pin = easeInOut(span(f, t.center87 - 8, t.center87 + 8))
  const build = easeOut(span(f, t.builds90 - 4, t.computers90 + 6))
  const cable = easeInOut(span(f, t.rents92 - 2, t.internet92 + 10))
  const busy = f >= t.busy93 - 2 && f < t.quiet93 - 2, quiet = f >= t.quiet93 - 2
  const crowd = on(f, t.busy93 - 4, 8) * (1 - on(f, t.quiet93 - 4, 8))
  const meter = Math.max(0, f - t.four94) * 0.37
  const calOn = easeInOut(span(f, t.businesses99 - 4, t.sixtyfive99 + 6))
  // # the example: once jar = 120 after year 1 (and stays), monthly jar = 120 after 1 year, 600 after 5 years
  const y1 = easeInOut(span(f, t.year102 - 4, t.twenty102 + 6)), y5 = easeInOut(span(f, t.five103 - 4, t.six103 + 8))
  const monthly = lerp(lerp(0, 120, y1), 600, y5), once = f >= t.once101 - 2 ? 120 : 0
  return (
    <g>
      <Defs />
      {/* ---------------- A) Nadella puts the cloud at the center ---------------- */}
      {A > 0 && <g opacity={A}>
        <Desk f={f} />
        <g transform="translate(1080 470)"><rect x={-420} y={-300} width={840} height={560} rx={20} fill={K.oakD} /><rect x={-400} y={-280} width={800} height={520} rx={12} fill="#D9B98A" />
          {[[-280, -180, -6], [260, -170, 5], [-270, 140, 4], [270, 150, -5]].map(([x, y, r], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-90} y={-60} width={180} height={120} fill="#FFF8E4" />{[0, 1, 2].map((j) => <rect key={j} x={-70} y={-40 + j * 30} width={j === 2 ? 80 : 140} height={10} rx={5} fill={K.inkL} />)}<circle cy={-50} r={9} fill={K.tomato} /></g>)}
          <g transform={`translate(${lerp(-700, 0, pin)} ${lerp(200, 0, pin)}) scale(${lerp(0.5, 0.8, pin)})`} opacity={on(f, t.cloud87 - 4, 8)}><Cloud x={0} y={0} label={f >= t.azure88 - 2 ? 'AZURE' : ''} /><circle cy={-150} r={16} fill={K.tomato} opacity={pin} /></g>
        </g>
        <Mini look="hero" x={460} y={G + 120} scale={1.3} frame={f} seed={401} />
        <Tag x={460} y={G - 230} text="SATYA NADELLA" size={42} bg={K.ink} o={on(f, t.satya86 - 2, 8)} />
        <Cal x={1660} y={780} s={0.55} top="FEBRUARY" big="2010" o={on(f, t.february88 - 2, 8)} />
      </g>}

      {/* ---------------- B) how the cloud works, step by step ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Desk f={f} />
        <Hall x={1280} y={G} s={0.95} f={f} racks={6} build={build} lit={quiet ? 0.12 : 1} o={on(f, t.one90 - 4, 8)} />
        {quiet && <g>{[0, 1].map((k) => <rect key={k} x={1280 + (-300 + k * 120) * 0.95 - 32} y={G - 40 * 0.95 - 190} width={64} height={190} rx={6} fill="#FFE7A8" opacity={0.25} />)}</g>}
        <Tag x={1280} y={G - 400} text="DATA CENTER" size={46} bg={K.cobaltD} o={on(f, t.data90 - 2, 8)} />
        <Tag x={960} y={290} text={f >= t.four94 - 2 ? 'STEP 4' : f >= t.three93 - 2 ? 'STEP 3' : f >= t.two91 - 2 ? 'STEP 2' : 'STEP 1'} size={46} bg={K.tomato} o={on(f, t.one90 - 2, 8)} />
        <g opacity={on(f, t.shop91 - 4, 8)}>
          <Block x={420} y={G} w={300} h={260} color={K.tomatoL} roof={K.tomato} lit={0.5} />
          <path d="M260 640 L580 640 L560 690 L280 690 Z" fill={K.tomato} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${280 + k * 70} 690 q35 30 70 0`} fill="#fff" />)}
          <g transform="translate(420 520)" opacity={on(f, t.website91 - 2, 8)}><rect x={-110} y={-70} width={220} height={140} rx={12} fill="#fff" stroke={K.ink2} strokeWidth={5} /><rect x={-110} y={-70} width={220} height={28} rx={12} fill={K.cobalt} /><rect x={-90} y={-26} width={80} height={70} rx={6} fill={K.mustardL} /><rect x={10} y={-26} width={80} height={14} rx={7} fill={K.inkL} /><rect x={10} y={0} width={60} height={14} rx={7} fill={K.inkL} /><rect x={10} y={26} width={70} height={20} rx={10} fill={K.tomato} /></g>
          <Tag x={420} y={370} text="ONLINE SHOP" size={40} bg={K.tomatoD} o={on(f, t.shop91 - 2, 8) * (1 - on(f, t.busy93 - 4, 6))} />
        </g>
        {cable > 0 && <g><path d={`M560 760 Q860 ${600} 900 760`} stroke={K.mustard} strokeWidth={10} fill="none" strokeDasharray={600} strokeDashoffset={600 * (1 - cable)} />
          {[0, 1, 2].map((k) => { const q = ((f / 30 + k / 3) % 1); return cable > 0.95 && <circle key={k} cx={lerp(560, 900, q)} cy={760 - 120 * Math.sin(q * Math.PI)} r={9} fill="#fff" /> })}
          <Tag x={790} y={520} text="RENTS OVER THE INTERNET" size={36} bg={K.ink} o={on(f, t.rents92, 8) * (1 - on(f, t.three93 - 4, 8))} /></g>}
        {crowd > 0 && <g opacity={crowd}>{Array.from({ length: 6 }, (_, k) => <Mini key={k} look={['buyer', 'worker', 'investor', 'owner', 'max', 'zoe'][k]} x={180 + k * 90} y={G + 140} scale={0.7} frame={f} seed={410 + k} />)}<Tag x={420} y={370} text="BUSY DAY: RENT MORE" size={38} bg={K.sageD} /></g>}
        <Tag x={420} y={370} text="QUIET DAY: RENT LESS" size={38} bg={K.ink2} o={on(f, t.quiet93 - 2, 8) * (1 - on(f, t.four94 - 4, 8))} />
        {f >= t.four94 - 6 && <g opacity={on(f, t.four94 - 4, 8) * (1 - on(f, t.never95 - 4, 8))} transform="translate(760 360)"><circle r={110} fill="#fff" stroke={K.ink2} strokeWidth={10} /><path d="M-80 30 A86 86 0 0 1 80 30" stroke={K.inkL} strokeWidth={6} fill="none" /><g transform={`rotate(${-70 + (meter * 6) % 140})`}><path d="M0 0 L0 -80" stroke={K.tomato} strokeWidth={8} strokeLinecap="round" /></g><circle r={12} fill={K.ink} /><rect x={-60} y={44} width={120} height={36} rx={6} fill={K.ink} /><text y={72} textAnchor="middle" fill={K.mustardL} style={BB(32)}>{`$${meter.toFixed(0).padStart(4, '0')}`}</text>
          <Tag x={0} y={180} text="PAY FOR WHAT YOU USE" size={36} bg={K.ink} o={on(f, t.uses94 - 2, 8)} /></g>}
        {f >= t.never95 - 6 && <g opacity={on(f, t.never95 - 4, 8) * (1 - on(f, t.earns96 - 4, 8))} transform="translate(760 380)"><rect x={-90} y={-70} width={180} height={140} rx={10} fill="#47507A" /><circle cx={-40} cy={-30} r={8} fill={K.sage} /><circle cx={-10} cy={-30} r={8} fill={K.mustard} /><path d="M40 40 L110 -40 M95 -55 q30 -10 30 20 q-20 10 -30 -20" stroke={K.ink2} strokeWidth={14} strokeLinecap="round" fill="none" /><Cross x={0} y={0} s={0.9} p={on(f, t.fix95, 12)} /></g>}
        {f >= t.earns96 - 6 && Array.from({ length: 4 }, (_, k) => { const q = ((f - t.earns96 + k * 12) % 48) / 48; return <Coin key={k} x={1640} y={lerp(G - 340, 300, q)} r={30} o={on(f, t.earns96 - 2, 8) * (1 - q)} /> })}
      </g>}

      {/* ---------------- C) Office: bought once → every month ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Desk f={f} />
        <g transform={`translate(${lerp(960, 560, calOn)} ${G})`} opacity={on(f, t.office97 - 4, 8)}><Shade x={0} y={0} w={340} /><rect x={-150} y={-380} width={300} height={380} rx={10} fill={K.tomato} /><rect x={-150} y={-380} width={50} height={380} fill={K.tomatoD} /><Doc x={25} y={-210} s={0.6} kind="word" /><text x={25} y={-40} textAnchor="middle" fill="#fff" style={BB(54)}>OFFICE</text></g>
        <Tag x={lerp(960, 560, calOn)} y={G - 450} text="BOUGHT ONCE" size={44} bg={K.ink2} o={on(f, t.once98 - 2, 8)} />
        <g opacity={calOn}><Cal x={1340} y={560} s={1.1} top={f >= t.month99 - 2 ? 'EVERY MONTH' : ' '} big={f >= t.sixtyfive99 - 2 ? '365' : ''} color={K.cobalt} /><Tag x={1340} y={800} text="MICROSOFT 365" size={46} bg={K.cobaltD} o={on(f, t.sixtyfive99 - 2, 8)} /></g>
      </g>}

      {/* ---------------- D) the made-up example: once vs monthly ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Desk f={f} window={false} />
        <Tag x={1640} y={360} text="A MADE-UP EXAMPLE" size={40} bg={K.mustardD} o={on(f, t.madeup100 - 2, 8)} />
        <Jar x={640} p={once / 600 * 0.9} label="$120 ONCE" value={once ? '$120' : ''} color={K.tomatoD} o={on(f, t.twenty101 - 4, 8)} />
        <Jar x={1280} p={monthly / 600 * 0.9} label="$10 A MONTH" value={monthly > 1 ? `$${Math.round(monthly / 10) * 10}` : ''} color={K.cobaltD} o={on(f, t.ten101 - 4, 8)} />
        <Tag x={1640} y={470} text={f >= t.five103 - 2 ? 'AFTER 5 YEARS' : 'AFTER 1 YEAR'} size={40} bg={K.ink} o={on(f, t.year102 - 2, 8)} />
        <g opacity={on(f, t.times103 - 4, 8)} transform={`translate(1640 620) scale(${pop(f, t.times103 - 4, 12)})`}><circle r={80} fill={K.sageD} /><text y={28} textAnchor="middle" fill="#fff" style={BB(84)}>5×</text></g>
        <g opacity={on(f, t.renting104 - 4, 8)}><g transform={`translate(1640 790) rotate(${(f - t.renting104) * 3})`}><path d="M-60 0 A60 60 0 1 1 0 60" stroke={K.sageD} strokeWidth={12} fill="none" /><path d="M-20 70 L0 60 L-14 40" stroke={K.sageD} strokeWidth={12} fill="none" /></g></g>
        <Tag x={1690} y={930} text="PAID AGAIN AND AGAIN" size={44} bg={K.sageD} o={on(f, t.again104 - 2, 8)} />
      </g>}

      <Headline f={f} lines={[[t.named86, 'A NEW CHIEF EXECUTIVE', K.ink, 100], [t.cloud87, 'THE CLOUD', K.ink, 110], [t.works89, 'HOW THE CLOUD WORKS', K.ink, 104], [t.office97, 'OFFICE CHANGES TOO', K.ink, 104], [t.example100, 'WHY IT MATTERS', K.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const MW_CLOUD = makePiece('mw-cloud', 'Renting out computers: SATYA NADELLA beside a corkboard plan where a cobalt cloud is pinned in the middle and named AZURE (FEBRUARY 2010); STEP 1 a data-center hall builds up (DATA CENTER); STEP 2 a little ONLINE SHOP with a web page; a glowing cable RENTS OVER THE INTERNET; STEP 3 a crowd at the shop and every rack lit (BUSY DAY: RENT MORE) then only a few (QUIET DAY: RENT LESS); STEP 4 a meter ticks (PAY FOR WHAT YOU USE); a server box with a wrench is crossed; coins rise from the hall; an OFFICE box BOUGHT ONCE slides aside for an EVERY MONTH 365 calendar (MICROSOFT 365); A MADE-UP EXAMPLE: a $120 ONCE jar and a $10 A MONTH jar, equal after 1 year, the monthly one fills to $600 after 5 years (5×); a turning loop arrow PAID AGAIN AND AGAIN', {
  mood: 'light', Component: CloudP, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s90:centers', 'thud', 0.06], ['s103:six', 'cash', 0.08]] })
