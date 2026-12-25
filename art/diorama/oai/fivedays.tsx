// ---------------------------------------------------------------- s55–s66: the five days (November 2023)
// A) s55–s58 blueprint night: a board table of six seats; Altman's chair slides out on "fired"; a LOST CONFIDENCE note;
//            Brockman's chair slides out too on "quit"; one board member (Sutskever) later holds a REGRET card on "regretted".
// B) s59–s61 the shape again: the greenhouse (charity) holds the board; the investors' tower below has no rope up to it
//            (CAN'T OVERRULE); MICROSOFT opens a door for Altman on "hire".
// C) s62–s63 a calendar of five days ticks; 738 OF 770 employees line up with a signed letter; the office empties as they
//            lean toward the door on "leave"; the building goes dim on "nothing left".
// D) s64–s66 day five: Altman's chair slides back on "back"; most old board seats change colour (NEW BOARD); a reverse arrow
//            UNDONE; then the lights come back on and the team goes back to building.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Cal, Cross, Day, Defs, G, Grain, Greenhouse, Mark, Night, O, Shade, Tag, Tower, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'
import { Chair } from './hook'

const M = {
  november55: 's55:november', board55: 's55:board', fired55: 's55:fired', boss55: 's55:boss', altman55: 's55:altman',
  lost56: 's56:lost', confidence56: 's56:confidence', details56: 's56:details',
  chairman57: 's57:chairman', brockman57: 's57:brockman', removed57: 's57:removed', quit57: 's57:quit',
  voted58: 's58:voted', remove58: 's58:remove', ilya58: 's58:ilya', deeply58: 's58:deeply', regretted58: 's58:regretted',
  remember59: 's59:remember', charity59: 's59:charity', investors59: 's59:investors',
  investors60: 's60:investors', microsoft60: 's60:microsoft', overrule60: 's60:overrule',
  microsoft61: 's61:microsoft', hire61: 's61:hire', instead61: 's61:instead',
  seven62: 's62:seven', seventy62: 's62:seventy', employees62: 's62:employees', signed62: 's62:signed', letter62: 's62:letter', leave62: 's62:leave',
  company63: 's63:company', people63: 's63:people', nothing63: 's63:nothing', left63: 's63:left',
  five64: 's64:five', fired64: 's64:fired', back64: 's64:back', executive64: 's64:executive', old64: 's64:old', gone64: 's64:gone',
  power65: 's65:power', within65: 's65:within', undone65: 's65:undone',
  building66: 's66:building', looking66: 's66:looking', money66: 's66:money',
}
const EXTRA: string[] = ["s55:twentythree", "s58:one","s58:few","s62:openai's","s65:board","s65:move","s66:after"]

const Fivedays: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s59') - 4, BC = c('s62') - 4, CD = c('s64') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = fadeIn(f, CD)
  const out1 = easeInOut(span(f, t.fired55 - 2, t.altman55 + 14)), out2 = easeInOut(span(f, t.removed57, t.quit57 + 10))
  const back = easeInOut(span(f, t.back64 - 6, t.executive64 + 6))
  const lean = easeInOut(span(f, t.leave62 - 8, t.leave62 + 14)), dim = on(f, t.nothing63 - 4, 14)
  const table = (fx: number, extraBack: number) => <g>
    <rect x={460} y={700} width={1000} height={44} rx={16} fill={O.ink2} />
    {Array.from({ length: 6 }, (_, k) => { const x = 560 + k * 160; const dx = k === 0 ? lerp(0, -380, fx === 1 ? out1 * (1 - back) : out1) : k === 1 ? lerp(0, -260, out2) : 0
      return <g key={k} transform={`translate(${x + dx} 0)`}><Chair x={0} y={700} s={0.62} color={k === 0 ? O.coral : k === 1 ? O.sun : k === 3 && extraBack > 0 ? O.mint : O.skyD} /></g> })}
  </g>
  return (
    <g>
      <Defs />
      {/* ---------------- A) fired ---------------- */}
      {A > 0 && <g opacity={A}>
        <Night f={f} />
        <Cal x={250} y={330} s={0.75} top="NOV 17" big="2023" color={O.tealL} o={on(f, t.november55 - 4, 8)} />
        {table(0, 0)}
        <Tag x={560 - 380 * out1} y={760} text="ALTMAN" size={36} bg={O.coral} o={on(f, t.altman55 - 2, 8)} />
        <g transform="translate(1500 360) rotate(4)" opacity={on(f, t.lost56 - 2, 8) * (1 - on(f, t.chairman57 - 4, 8))}><rect x={-230} y={-80} width={460} height={160} rx={14} fill="#fff" /><text y={-10} textAnchor="middle" fill={O.ink} style={BB(52)}>"LOST CONFIDENCE"</text><text y={46} textAnchor="middle" fill={O.ink2} style={BB(36)} opacity={on(f, t.details56 - 2, 8)}>FEW OTHER DETAILS</text></g>
        <Tag x={720 - 260 * out2} y={760} text="BROCKMAN · QUIT" size={34} bg={O.sunD} o={on(f, t.brockman57 - 2, 8)} />
        <g opacity={on(f, t.ilya58 - 4, 8)}><Mini look="max" x={1040} y={G + 110} scale={1} frame={f} seed={700} mood={f > t.regretted58 ? 'sad' : 'neutral'} /><g transform="translate(1260 840)" opacity={on(f, t.deeply58 - 2, 8)}><rect x={-150} y={-60} width={300} height={120} rx={20} fill={O.lilacL} /><text y={20} textAnchor="middle" fill={O.ink} style={BB(56)}>REGRET</text></g>
          <Tag x={1040} y={G + 150} text="SUTSKEVER" size={34} bg={O.lilac} o={on(f, t.ilya58, 8)} /></g>
      </g>}

      {/* ---------------- B) the charity's board: investors can't overrule ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} />
        <Greenhouse x={620} y={560} s={0.6} sign="CHARITY BOARD" glow={on(f, t.charity59 - 4, 10) * 0.6} />
        <g opacity={on(f, t.investors59 - 4, 8)}><rect x={420} y={G - 200} width={400} height={200} rx={24} fill={O.coral} /><text x={620} y={G - 80} textAnchor="middle" fill="#fff" style={BB(50)}>INVESTORS</text></g>
        <g opacity={on(f, t.overrule60 - 6, 8)}><path d="M620 700 L620 600" stroke={O.ink} strokeWidth={8} strokeDasharray="10 10" /><Cross x={760} y={650} s={0.4} p={on(f, t.overrule60, 10)} /><Tag x={620} y={G + 80} text="CAN'T OVERRULE IT" size={42} bg={O.ink} /></g>
        <Tower x={1500} y={G} w={320} h={600} name="MICROSOFT" color="#BFD8E6" o={on(f, t.microsoft60 - 4, 8)} />
        <g opacity={on(f, t.hire61 - 4, 8)}><rect x={1440} y={G - 200} width={120} height={200} fill={O.sunL} /><Mini look="investor" x={lerp(1200, 1500, on(f, t.hire61, 20))} y={G + 110} scale={1} frame={f} seed={710} /><Tag x={1500} y={G + 80} text="WE'LL HIRE HIM" size={40} bg={O.skyD} o={on(f, t.instead61 - 2, 8)} /></g>
      </g>}

      {/* ---------------- C) 738 of 770 employees ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} tint={dim > 0.5 ? O.teal : undefined} />
        <rect x={1640} y={G - 300} width={200} height={300} rx={10} fill={O.ink} /><rect x={1650} y={G - 290} width={180} height={290} fill={O.sunL} opacity={lean} />
        {Array.from({ length: 24 }, (_, k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k % 6]} x={160 + (k % 12) * 120 + lean * 80} y={G + 20 + Math.floor(k / 12) * 110} scale={0.8} frame={f} seed={k + 720} mood={f > t.nothing63 ? 'sad' : 'neutral'} />).filter((_, k) => k < 23 || f < t.employees62)}
        <g transform="translate(960 380)" opacity={on(f, t.letter62 - 4, 8)}><rect x={-260} y={-120} width={520} height={240} rx={12} fill="#fff" />{[0, 1, 2].map((k) => <rect key={k} x={-210} y={-70 + k * 36} width={420 - k * 80} height={12} rx={6} fill={O.inkL} />)}{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-210 + k * 54} 80 q12 -18 24 0 t24 0`} stroke={O.ink} strokeWidth={3} fill="none" />)}</g>
        <Tag x={960} y={220} text="738 OF 770 STAFF" size={58} bg={O.coral} o={on(f, t.seventy62 - 2, 8)} />
        <Tag x={1740} y={G - 340} text="WE MIGHT LEAVE" size={36} bg={O.ink} o={on(f, t.leave62 - 2, 8)} />
      </g>}

      {/* ---------------- D) day five: back ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Day f={f} />
        <Cal x={250} y={330} s={0.75} top="5 DAYS LATER" big="BACK" o={on(f, t.five64 - 4, 8)} />
        <g transform={`translate(${lerp(-380, 0, back)} 0)`}><Chair x={560} y={700} s={0.62} color={O.coral} /></g>
        {Array.from({ length: 5 }, (_, k) => <Chair key={k} x={720 + k * 160} y={700} s={0.62} color={on(f, t.old64 + k * 3, 8) > 0.5 ? O.mint : O.skyD} />)}
        <rect x={460} y={700} width={1000} height={44} rx={16} fill={O.ink2} />
        <Tag x={560} y={780} text="ALTMAN IS BACK" size={40} bg={O.coral} o={on(f, t.back64 - 2, 8)} />
        <Tag x={1120} y={780} text="A NEW BOARD" size={40} bg={O.mintD} o={on(f, t.gone64 - 2, 8)} />
        <g transform="translate(1600 300)" opacity={on(f, t.undone65 - 4, 8) * (1 - on(f, t.building66 - 4, 8))}><path d="M80 0 A80 80 0 1 0 0 80" stroke={O.coral} strokeWidth={16} fill="none" /><path d="M-24 60 L0 92 L30 66" stroke={O.coral} strokeWidth={16} fill="none" /><Tag x={0} y={160} text="UNDONE" size={44} bg={O.coral} /></g>
        <g opacity={on(f, t.building66 - 2, 8)}>{[0, 1, 2].map((k) => <rect key={k} x={1500 + k * 90} y={G - 80 - k * 80} width={80} height={80 + k * 80} rx={10} fill={[O.mint, O.sun, O.coral][k]} />)}<Tag x={1590} y={G + 80} text="BACK TO BUILDING" size={40} bg={O.ink} /></g>
      </g>}

      <Headline f={f} lines={[[t.november55, 'THE BOARD FIRES THE BOSS', O.white, 100], [t.remember59, 'WHO HAD THE POWER', O.ink, 104], [t.seven62, 'THE STAFF PUSH BACK', O.ink, 104], [t.five64, 'FIVE DAYS LATER', O.ink, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const OA_FIVEDAYS = makePiece('oa-fivedays', "The five days: on a blueprint night a six-chair board table, Altman's coral chair slides away (NOV 17 2023), a note \"LOST CONFIDENCE\" FEW OTHER DETAILS, Brockman's chair slides away (BROCKMAN · QUIT), a board member SUTSKEVER holds a REGRET card; a CHARITY BOARD greenhouse above an INVESTORS box with a crossed dashed link (CAN'T OVERRULE IT), a MICROSOFT tower opens a door for Altman (WE'LL HIRE HIM); two rows of staff, a signed letter 738 OF 770 STAFF, they lean toward a lit doorway (WE MIGHT LEAVE) and the office dims; five days later Altman's chair slides back (ALTMAN IS BACK), board chairs turn mint (A NEW BOARD), an UNDONE arrow, blocks stack (BACK TO BUILDING)", {
  mood: 'dark', Component: Fivedays, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s55:fired', 'thud', 0.1], ['s64:back', 'chime', 0.08]] })
