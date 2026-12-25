// ============================================================
// MSX part e — s125–s165.
// ms-pile (s125–s141): back to the opening question — year to June 2026 $331.8B as ONE PILE OF $100: $39 CLOUD (+server
//   software), $31 WORK TOOLS, $5 WINDOWS + DEVICES, $25 EVERYTHING ELSE (games console, job network, search ads, home
//   Office) — Windows now a small slice; the money machine keeps $47 of every $100 (operating profit) after people,
//   buildings, machines; final profit higher still $133.7B (helped by gains on the AI-lab stake); Azure alone > $100B
//   for the first time; from July 2026 just TWO GROUPS — AGENTS & INFRA vs DEVICES & CONSUMER — $77B vs $15.5B (shrank).
// ms-risk (s142–s157): AI needs far more computer power; cranes everywhere building data centres; spending bars $64.6B →
//   $115.9B (almost doubled), $35 of every $100 brought in; latest quarter $39.4B (2× a year earlier); customers there
//   — Azure +48%, demand > supply (a queue at a sold-out counter); workers ~223,000 (5,000 fewer) — machines up, people
//   down; a seesaw: AI KEEPS GROWING → halls busy, paid again and again / DEMAND SLOWS → empty halls; NOBODY KNOWS YET.
// ms-end (s158–s165): the road back: 1975 two friends + the hobby box; 1981 the OS on IBM's PC and every lookalike; Office
//   on every desk → a monthly bill; today renting the computers behind the AI boom; each time the thing everyone else
//   builds on (a tower of layers with Microsoft at the base); $5 of every $100 from Windows and still ~$4T; it all
//   started with a $75,000 purchase and a program written in 8 weeks.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, rr, WGrade, Grad, Flash, Coin, Bill, Sparkle, Confetti,
  Calendar, Board, Lamp, Window, Phone, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag, Tiles, HobbyBox, BeigePC } from './a'

const q_ = (c: (k: string) => number, K: Record<string, string>) => Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<string, number>

// ------------------------------------------------------------ ms-pile (s125–s141)
const KP = {
  s125: 's125', answer: 's125:answer', question: 's125:question', start: 's125:start',
  s126: 's126', june: 's126:june', brought: 's126:brought', thirtyone: 's126:thirtyone', eight: 's126:eight', billion: 's126:billion',
  s127: 's127', imagine: 's127:imagine', pile: 's127:pile', hundred: 's127:hundred', split: 's127:split', reports: 's127:reports',
  s128: 's128', thirtynine: 's128:thirtynine', cloud: 's128:cloud', azure: 's128:azure', server: 's128:server', themselves: 's128:themselves',
  s129: 's129', thirtyone129: 's129:thirtyone', work: 's129:work', tools: 's129:tools', word: 's129:word', excel: 's129:excel', outlook: 's129:outlook', teams: 's129:teams',
  s130: 's130', new130: 's130:new', plus130: 's130:plus', only: 's130:only', five: 's130:five', windows: 's130:windows', devices: 's130:devices',
  s131: 's131', last: 's131:last', twentyfive: 's131:twentyfive', everything: 's131:everything', xbox: 's131:xbox', linkedin: 's131:linkedin', ads: 's131:ads', bing: 's131:bing', home: 's131:home',
  s132: 's132', name: 's132:name', know: 's132:know', smaller: 's132:smaller', parts: 's132:parts',
  s133: 's133', keeps: 's133:keeps', lot: 's133:lot', brings: 's133:brings',
  s134: 's134', paying: 's134:paying', daytoday: 's134:daytoday', people: 's134:people', buildings: 's134:buildings', machines: 's134:machines', kept: 's134:kept', fortyseven: 's134:fortyseven', every: 's134:every',
  s135: 's135', called: 's135:called', operating: 's135:operating', profit: 's135:profit', earns: 's135:earns', taxes: 's135:taxes',
  s136: 's136', point136: 's136:point', partly136: 's136:partly', final: 's136:final', higher: 's136:higher', thirtythree: 's136:thirtythree', gains: 's136:gains', stake: 's136:stake',
  s137: 's137', alone: 's137:alone', more: 's137:more', billion137: 's137:billion', first: 's137:first', time: 's137:time',
  s138: 's138', july: 's138:july', started: 's138:started', reporting: 's138:reporting', two: 's138:two', groups: 's138:groups',
  s139: 's139', cloud139: 's139:cloud', tools139: 's139:tools', devices139: 's139:devices', windows139: 's139:windows', xbox139: 's139:xbox', agents: 's139:agents', infra: 's139:infra', holds: 's139:holds', consumer: 's139:consumer', covers: 's139:covers',
  s140: 's140', latest: 's140:latest', side: 's140:side', seventyseven: 's140:seventyseven', billion140: 's140:billion',
  s141: 's141', fifteen: 's141:fifteen', half: 's141:half', shrank: 's141:shrank', little: 's141:little',
}
const Pile: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KP)
  const shot = cut(f, [[0, 'total'], [q.s127 - 4, 'split'], [q.s133 - 4, 'keep'], [q.s137 - 4, 'azure'], [q.s138 - 4, 'groups']] as [number, string][])
  const FL = 960
  const parts = [['CLOUD', 39, '#2AA4F0', q.thirtynine], ['WORK TOOLS', 31, '#F25A3A', q.thirtyone129], ['WINDOWS + DEVICES', 5, '#FFC21A', q.five], ['EVERYTHING ELSE', 25, '#7AC43A', q.twentyfive]] as [string, number, string, number][]
  return (
    <g>
      {shot === 'total' && (() => {
        // # the $100 bill from the opening returns with its $95? — then a huge cash mountain: YEAR TO JUNE 2026 $331.8B
        const n = lerp(0, 331.8, span(f, q.brought, q.billion + 10))
        return <g>
          <Grad id="mpt-sky" top="#FFD8A8" bottom="#FFF4E0" />
          <rect x={0} y={FL - 80} width={W} height={H - FL + 80} fill="#C8A87A" />
          {f < q.s126 && <g transform={`translate(960 520) scale(${pop(f, q.question)})`}><rect x={-500} y={-220} width={1000} height={440} rx={20} fill="#9ACF8A" stroke={INK} strokeWidth={8} /><text y={40} textAnchor="middle" style={BB(150)} fill="#2A5A2A">$95?</text><text y={-140} textAnchor="middle" style={BB(46)} fill="#2A5A2A">BACK TO THE QUESTION</text></g>}
          {f >= q.s126 && <g>
            <g transform={`translate(760 ${FL - 80})`}>{Array.from({ length: Math.round(span(f, q.brought, q.billion + 10) * 60) }, (_, k) => { const row = Math.floor(Math.sqrt(k * 2)); return <rect key={k} x={-500 + ((k * 137) % 1000) * (1 - row / 14)} y={-30 - row * 30} width={110} height={28} rx={3} fill={k % 2 ? '#6ABF7A' : '#5AAF6A'} stroke={INK} strokeWidth={2} /> })}</g>
            <Board x={1460} y={300} w={640} h={240} c="#0A1E2A"><text x={0} y={-50} textAnchor="middle" style={BB(40)} fill="#9AF0E0">YEAR TO JUNE 2026 · REVENUE</text><text x={0} y={70} textAnchor="middle" style={BB(120)} fill={C.gold}>${n.toFixed(1)}B</text></Board>
          </g>}
        </g>
      })()}
      {shot === 'split' && (() => {
        // # one pile of one hundred $1 coins sorted into four jars as each line lands: CLOUD 39 · WORK TOOLS 31 · WINDOWS 5 ·
        //   EVERYTHING ELSE 25; at the end the WINDOWS jar is ringed — ONE OF THE SMALLER PARTS
        return <g>
          <rect width={W} height={H} fill="#F4EEE0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          <Board x={960} y={110} w={820} h={90} c={C.navy} o={on(f, q.pile, 8)}><text x={0} y={32} textAnchor="middle" style={BB(50)} fill={C.gold}>EVERY $100 MICROSOFT BRINGS IN</text></Board>
          {parts.map(([t, v, col, at], k) => { const fill = on(f, at, 24); return <g key={t} transform={`translate(${300 + k * 440} ${FL})`}>
            <path d="M-150 0 V-480 H150 V0 Z" fill="#E8F4FF" opacity={0.5} stroke={INK} strokeWidth={6} />
            <rect x={-146} y={-v * 11.5 * fill} width={292} height={v * 11.5 * fill} fill={col} opacity={0.9} />
            {Array.from({ length: Math.round(v / 3 * fill) }, (_, j) => <Coin key={j} x={-110 + (j % 4) * 72} y={-20 - Math.floor(j / 4) * 30} s={0.45} />)}
            <text y={-v * 11.5 * fill - 30} textAnchor="middle" style={BB(80)} fill={INK} opacity={fill}>${v}</text>
            <text y={60} textAnchor="middle" style={BB(t.length > 12 ? 32 : 42)} fill="#FFFFFF">{t}</text>
            {k === 2 && <ellipse cx={0} cy={-120} rx={220} ry={180} fill="none" stroke={C.red} strokeWidth={10} opacity={on(f, q.smaller, 8)} />}</g> })}
          <Tag x={300} y={300} t="MOSTLY AZURE + SERVERS" s={0.55} fill="#FFF0D8" o={on(f, q.azure, 8) * (1 - on(f, q.s129, 8))} />
          <Tag x={740} y={300} t="WORD · EXCEL · OUTLOOK · TEAMS" s={0.55} fill="#FFF0D8" o={on(f, q.word, 8) * (1 - on(f, q.s130, 8))} />
          <Tag x={1620} y={300} t="XBOX · LINKEDIN · BING ADS · HOME" s={0.5} fill="#FFF0D8" o={on(f, q.xbox, 8) * (1 - on(f, q.s132, 8))} />
          <Tag x={1180} y={300} t="NOW ONE OF THE SMALLER PARTS" s={0.6} fill={C.red} ink="#FFFFFF" o={on(f, q.smaller, 8)} />
        </g>
      })()}
      {shot === 'keep' && (() => {
        // # the $100 stack walks past cost gates (PEOPLE, BUILDINGS, MACHINES) each taking a cut; $47 survives → OPERATING
        //   PROFIT (before taxes + investments); then a bigger trophy FINAL PROFIT $133.7B with a small "+ AI-LAB STAKE GAINS"
        const fin = f >= q.s136
        const left = Math.round(lerp(100, 47, span(f, q.paying, q.fortyseven)))
        return <g>
          <rect width={W} height={H} fill="#EAF2EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B8A0" />
          {!fin && <g>
            {['PEOPLE', 'BUILDINGS', 'MACHINES'].map((t, k) => <g key={t} transform={`translate(${520 + k * 360} ${FL})`} opacity={on(f, [q.people, q.buildings, q.machines][k], 8)}><rect x={-20} y={-360} width={40} height={360} fill="#5A6070" stroke={INK} strokeWidth={4} /><rect x={-130} y={-420} width={260} height={70} rx={10} fill={C.paper} stroke={INK} strokeWidth={4} /><text y={-374} textAnchor="middle" style={BB(38)} fill={INK}>{t}</text>{Array.from({ length: 3 }, (_, j) => <Coin key={j} x={40 + j * 30} y={-40 - j * 10} s={0.45} />)}</g>)}
            <g transform={`translate(${lerp(200, 1620, span(f, q.paying, q.fortyseven))} ${FL})`}>{Array.from({ length: Math.round(left / 5) }, (_, j) => <rect key={j} x={-90} y={-24 - j * 22} width={180} height={20} rx={3} fill="#5AAF6A" stroke={INK} strokeWidth={2} />)}<text y={60} textAnchor="middle" style={BB(56)} fill={INK}>${left}</text></g>
            <Board x={960} y={150} w={820} h={170} c="#0A1E2A" o={on(f, q.called, 8)}><text x={0} y={-24} textAnchor="middle" style={BB(56)} fill={C.gold}>OPERATING PROFIT: $47 / $100</text><text x={0} y={46} textAnchor="middle" style={BB(32)} fill="#9AF0E0">WHAT THE MAIN BUSINESS EARNS · BEFORE TAXES</text></Board>
          </g>}
          {fin && <g>
            <g transform={`translate(760 640) scale(${pop(f, q.final)})`}><path d="M-160 -220 H160 Q160 40 0 70 Q-160 40 -160 -220 Z" fill={C.gold} stroke={INK} strokeWidth={8} /><rect x={-40} y={70} width={80} height={100} fill={C.gold2} stroke={INK} strokeWidth={6} /><rect x={-140} y={170} width={280} height={60} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} /><text y={-110} textAnchor="middle" style={BB(44)} fill={INK}>FINAL PROFIT</text><text y={-40} textAnchor="middle" style={BB(70)} fill={INK}>$133.7B</text></g>
            <Tag x={1400} y={600} t="PARTLY GAINS ON ITS OPENAI STAKE" s={0.7} fill="#FFF0D8" o={on(f, q.gains, 8)} />
            <Tag x={1400} y={400} t="EVEN HIGHER" s={0.9} fill="#B8F0A0" o={on(f, q.higher, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'azure' && (() => {
        // # Azure alone: a blue cloud-shaped jar overflowing past a gold line $100B — FIRST TIME
        const lvl = on(f, q.more, 30)
        return <g>
          <Grad id="maz-sky" top="#2A6AC8" bottom="#9AD4FF" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#1E3A6A" />
          <g transform="translate(960 900)"><rect x={-260} y={-640} width={520} height={640} rx={30} fill="#FFFFFF" opacity={0.25} stroke={INK} strokeWidth={6} /><rect x={-256} y={-620 * lvl} width={512} height={620 * lvl} rx={26} fill="#2AA4F0" />
            <path d="M-320 -560 H320" stroke={C.gold} strokeWidth={10} strokeDasharray="30 16" /><text x={340} y={-550} style={BB(56)} fill={C.gold}>$100B</text></g>
          <Tag x={960} y={110} t="AZURE ALONE · FIRST TIME OVER $100B" s={0.8} fill={C.paper} o={on(f, q.alone, 8)} />
          {lvl > 0.92 && <Confetti f={f} at={q.first} />}
        </g>
      })()}
      {shot === 'groups' && (() => {
        // # from July 2026 just two groups: two big bins — AGENTS & INFRA (cloud + work tools) $77B, DEVICES & CONSUMER
        //   (Windows, Xbox, ads) $15.5B with a small down arrow SHRANK
        return <g>
          <rect width={W} height={H} fill="#F0F4FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C4D0" />
          <Calendar x={200} y={200} top="FROM JULY" big="2026" c={C.red} s={0.8} />
          {[['AGENTS & INFRA', 'CLOUD · WORK TOOLS', 77, '#2AA4F0', q.agents, q.seventyseven], ['DEVICES & CONSUMER', 'WINDOWS · XBOX · ADS', 15.5, '#FFC21A', q.consumer, q.fifteen]].map(([t, sub, v, col, at, at2], k) => { const h = (v as number) * 7 * Math.max(0.12, on(f, at2 as number, 24)); return <g key={t as string} transform={`translate(${720 + k * 640} ${FL})`} opacity={on(f, q.s138 + k * 6, 8)}>
            <rect x={-200} y={-h} width={400} height={h} fill={col as string} stroke={INK} strokeWidth={6} />
            <text y={-h - 40} textAnchor="middle" style={BB(80)} fill={INK} opacity={on(f, at2 as number, 8)}>${v as number}B</text>
            <text y={50} textAnchor="middle" style={BB(40)} fill="#FFFFFF">{t as string}</text>
            <text y={-h - 140} textAnchor="middle" style={BB(30)} fill={C.grey}>{sub as string}</text></g> })}
          <g transform="translate(1640 700)" opacity={on(f, q.shrank, 8)}><path d="M0 -60 V40 M-30 10 L0 50 L30 10" stroke={C.red} strokeWidth={12} fill="none" /><text y={110} textAnchor="middle" style={BB(40)} fill={C.red}>SHRANK</text></g>
          <Tag x={960} y={110} t="LATEST THREE MONTHS" s={0.8} fill={C.paper} o={on(f, q.latest, 8)} />
        </g>
      })()}
      <WGrade id="mpl" tint="#FFB86A" tintO={0.04} vig={0.36} />
      <Flash f={f} at={q.s126} /><Flash f={f} at={q.s127 - 4} /><Flash f={f} at={q.s133 - 4} /><Flash f={f} at={q.s136} /><Flash f={f} at={q.s137 - 4} /><Flash f={f} at={q.s138 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-risk (s142–s157)
const KR = {
  s142: 's142', story: 's142:story', gets: 's142:gets', risky: 's142:risky',
  s143: 's143', needs: 's143:needs', far: 's143:far', power: 's143:power', anything: 's143:anything', before: 's143:before',
  s144: 's144', building: 's144:building', data: 's144:data', centers: 's144:centers', fast: 's144:fast',
  s145: 's145', june145: 's145:june', spent: 's145:spent', fifteen: 's145:fifteen', nine: 's145:nine', billion: 's145:billion', buildings: 's145:buildings', equipment: 's145:equipment',
  s146: 's146', sixtyfour: 's146:sixtyfour', six: 's146:six',
  s147: 's147', spending: 's147:spending', almost: 's147:almost', doubled: 's147:doubled',
  s148: 's148', brought148: 's148:brought', another: 's148:another', every: 's148:every', hundred: 's148:hundred', thirtyfive: 's148:thirtyfive', machines: 's148:machines',
  s149: 's149', still: 's149:still', speeding: 's149:speeding', latest: 's149:latest', thirtynine: 's149:thirtynine', twice: 's149:twice', earlier: 's149:earlier',
  s150: 's150', customers: 's150:customers', there: 's150:there',
  s151: 's151', azure: 's151:azure', grew: 's151:grew', fortyeight: 's151:fortyeight', quarter: 's151:quarter', finance: 's151:finance', demand: 's151:demand', bigger: 's151:bigger', supply: 's151:supply',
  s152: 's152', june152: 's152:june', roughly152: 's152:roughly', meanwhile: 's152:meanwhile', twentythree: 's152:twentythree', workers: 's152:workers', five: 's152:five', fewer: 's152:fewer',
  s153: 's153', adding: 's153:adding', machines153: 's153:machines', people: 's153:people', shrinks: 's153:shrinks',
  s154: 's154', risk: 's154:risk', simple: 's154:simple',
  s155: 's155', keeps: 's155:keeps', growing: 's155:growing', busy: 's155:busy', paid: 's155:paid', again: 's155:again',
  s156: 's156', slows: 's156:slows', fortune: 's156:fortune', need: 's156:need', yet: 's156:yet',
  s157: 's157', nobody: 's157:nobody', knows: 's157:knows', which: 's157:which',
}
const Risk: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KR)
  const shot = cut(f, [[0, 'cranes'], [q.s145 - 4, 'bars'], [q.s150 - 4, 'queue'], [q.s152 - 4, 'staff'], [q.s154 - 4, 'seesaw']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'cranes' && (() => {
        // # the sky darkens to amber — RISKY; a hungry AI brain beside a power meter that spins off the dial; then a skyline of
        //   cranes racing to raise data-centre halls
        const build = f >= q.s144
        return <g>
          <Grad id="mrc-sky" top="#5A4A7A" bottom="#FFB86A" />
          <rect x={0} y={FL - 80} width={W} height={H - FL + 80} fill="#4A3E58" />
          {!build && <g>
            <g transform="translate(600 520)"><circle r={200} fill="#FF9AD5" opacity={0.25} /><path d="M-160 30 Q-190 -90 -90 -120 Q0 -180 90 -120 Q190 -90 160 30 Q150 100 60 100 L30 150 L-15 100 Q-150 115 -160 30 Z" fill="#F4B8C8" stroke={INK} strokeWidth={6} /><text y={220} textAnchor="middle" style={BB(46)} fill="#FFFFFF">AI</text></g>
            <g transform="translate(1300 520)"><circle r={220} fill="#FFFDF0" stroke={INK} strokeWidth={8} /><path d="M-170 0 A170 170 0 0 1 170 0" stroke={C.red} strokeWidth={20} fill="none" /><path d="M0 0 L0 -180" stroke={INK} strokeWidth={10} transform={`rotate(${lerp(-80, 80, on(f, q.far, 20)) + (f > q.far + 20 ? Math.sin(f / 2) * 10 : 0)})`} /><text y={120} textAnchor="middle" style={BB(46)} fill={INK}>COMPUTER POWER</text></g>
            <Tag x={960} y={120} t="HERE'S WHERE IT GETS RISKY" s={0.9} fill={C.red} ink="#FFFFFF" o={on(f, q.risky, 8)} />
          </g>}
          {build && Array.from({ length: 5 }, (_, k) => { const h = span(f, q.building + k * 6, q.fast + 60) * 300; return <g key={k} transform={`translate(${200 + k * 380} ${FL - 80})`}><rect x={-150} y={-h} width={300} height={h} fill="#2A3450" stroke={INK} strokeWidth={5} />{Array.from({ length: Math.floor(h / 60) }, (_, j) => <rect key={j} x={-120} y={-h + 20 + j * 60} width={240} height={30} fill="#7AF0C8" opacity={0.5} />)}<path d={`M160 0 V-460 M160 -460 H-120`} stroke={C.sun} strokeWidth={10} /><path d={`M-100 -460 V${-h - 20}`} stroke={INK} strokeWidth={3} /></g> })}
          {build && <Tag x={960} y={120} t="BUILDING DATA CENTERS AS FAST AS IT CAN" s={0.75} fill={C.paper} o={on(f, q.data, 8)} />}
        </g>
      })()}
      {shot === 'bars' && (() => {
        // # spending bars: year to June 2025 $64.6B, year to June 2026 $115.9B (ALMOST DOUBLED); a $100 slice chart: $35 of
        //   every $100 goes to new buildings + machines; the latest quarter $39.4B — twice a year earlier
        const ph = f < q.s148 ? 'bars' : f < q.s149 ? 'share' : 'q'
        return <g>
          <rect width={W} height={H} fill="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#8A6A4A" />
          {ph === 'bars' && <g>
            {[['TO JUNE 2025', 64.6, q.sixtyfour], ['TO JUNE 2026', 115.9, q.fifteen]].map(([t, v, at], k) => { const h = (v as number) * 6 * on(f, at as number, 24); return <g key={t as string} transform={`translate(${620 + k * 560} ${FL})`}><rect x={-160} y={-h} width={320} height={h} fill={k ? C.red : '#9AA4B0'} stroke={INK} strokeWidth={6} /><text y={-h - 30} textAnchor="middle" style={BB(70)} fill={INK} opacity={on(f, at as number, 8)}>${v as number}B</text><text y={60} textAnchor="middle" style={BB(40)} fill="#FFFFFF">{t as string}</text></g> })}
            <Tag x={1600} y={300} t="ALMOST DOUBLED" s={0.9} fill={C.red} ink="#FFFFFF" o={on(f, q.doubled, 8)} />
            <Tag x={900} y={110} t="SPENT ON BUILDINGS, COMPUTERS, EQUIPMENT" s={0.7} fill={C.paper} o={on(f, q.buildings, 8)} />
          </g>}
          {ph === 'share' && <g>
            <g transform="translate(760 540)"><rect x={-500} y={-200} width={1000} height={400} rx={20} fill="#9ACF8A" stroke={INK} strokeWidth={8} /><rect x={150} y={-200} width={350} height={400} fill={C.red} opacity={on(f, q.thirtyfive, 12) * 0.85} /><text x={325} y={20} textAnchor="middle" style={BB(110)} fill="#FFFFFF" opacity={on(f, q.thirtyfive, 8)}>$35</text><text x={-175} y={20} textAnchor="middle" style={BB(110)} fill="#2A5A2A">$100</text></g>
            <Tag x={1560} y={400} t="→ NEW BUILDINGS + MACHINES" s={0.7} fill="#FFF0D8" o={on(f, q.machines, 8)} />
          </g>}
          {ph === 'q' && <g>
            <Board x={760} y={400} w={760} h={300} c="#0A1E2A"><text x={0} y={-80} textAnchor="middle" style={BB(42)} fill="#9AF0E0">LATEST THREE MONTHS ALONE</text><text x={0} y={60} textAnchor="middle" style={BB(140)} fill={C.gold}>$39.4B</text></Board>
            <g transform={`translate(1500 400) scale(${pop(f, q.twice)})`}><circle r={150} fill={C.red} stroke={INK} strokeWidth={8} /><text y={-10} textAnchor="middle" style={BB(80)} fill="#FFFFFF">2×</text><text y={56} textAnchor="middle" style={BB(30)} fill="#FFFFFF">A YEAR EARLIER</text></g>
            <Tag x={760} y={760} t="STILL SPEEDING UP" s={0.9} fill="#FFF0D8" o={on(f, q.speeding, 8)} />
          </g>}
        </g>
      })()}
      {shot === 'queue' && (() => {
        // # customers are there: a long queue at a SOLD OUT Azure counter; a growth arrow +48%; the finance chief's speech
        //   bubble DEMAND > SUPPLY
        return <g>
          <rect width={W} height={H} fill="#EAF2FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8B4C4" />
          <g transform="translate(1500 960)"><rect x={-260} y={-340} width={520} height={340} fill="#2A6AC8" stroke={INK} strokeWidth={6} /><rect x={-260} y={-400} width={520} height={70} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-352} textAnchor="middle" style={BB(46)} fill="#2A6AC8">AZURE</text><g transform="translate(0 -180) rotate(-8)" opacity={on(f, q.supply, 8)}><rect x={-170} y={-44} width={340} height={88} rx={10} fill={C.red} stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" style={BB(50)} fill="#FFFFFF">SOLD OUT</text></g></g>
          {Array.from({ length: 22 }, (_, k) => <Mini key={k} x={1200 - k * 54} y={FL + 30 + (k % 2) * 10} s={2.2} c={MINI_C[k % 8]} skin={MINI_SKIN[k % 5]} hair={MINI_HAIR[k % 5]} o={on(f, q.customers + k, 4)} bob={-Math.abs(Math.sin(f / 6 + k)) * 5} />)}
          <g transform={`translate(560 340) scale(${pop(f, q.fortyeight)})`}><path d="M-200 120 L0 -80 L60 -20 L200 -160" stroke={C.green} strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M200 -160 l-60 6 l40 44 Z" fill={C.green} /><text x={0} y={-140} textAnchor="middle" style={BB(90)} fill={C.green2}>+48%</text></g>
          <Tag x={560} y={600} t="FINANCE CHIEF: DEMAND > SUPPLY" s={0.7} fill="#FFF0D8" o={on(f, q.demand, 8)} />
          <Tag x={960} y={110} t="FOR NOW, THE CUSTOMERS ARE THERE" s={0.8} fill={C.paper} o={on(f, q.there, 8)} />
        </g>
      })()}
      {shot === 'staff' && (() => {
        // # a balance: one side a growing stack of server racks, the other a row of desks thinning out: ~223,000 workers,
        //   ~5,000 FEWER than a year before
        const n = Math.round(lerp(14, 11, on(f, q.fewer, 20)))
        return <g>
          <rect width={W} height={H} fill="#F4F0EA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8A890" />
          <g transform="translate(560 960)">{Array.from({ length: Math.round(lerp(3, 10, on(f, q.adding, 30))) }, (_, j) => <rect key={j} x={-140 + (j % 2) * 150} y={-110 - Math.floor(j / 2) * 110} width={130} height={100} fill="#2A3450" stroke={INK} strokeWidth={4} />)}<text y={90} textAnchor="middle" style={BB(46)} fill={INK}>MACHINES ↑</text></g>
          <g transform="translate(1340 960)">{Array.from({ length: n }, (_, j) => <Mini key={j} x={-280 + (j % 7) * 90} y={-20 - Math.floor(j / 7) * 120} s={2.6} c={MINI_C[j % 8]} skin={MINI_SKIN[j % 5]} hair={MINI_HAIR[j % 5]} />)}<text y={90} textAnchor="middle" style={BB(46)} fill={INK}>PEOPLE ↓</text></g>
          <Board x={1340} y={260} w={620} h={200} c="#0A1E2A"><text x={0} y={-40} textAnchor="middle" style={BB(36)} fill="#9AF0E0">FULL-TIME WORKERS · JUNE 2026</text><text x={0} y={60} textAnchor="middle" style={BB(90)} fill={C.gold}>~223,000</text></Board>
          <Tag x={1340} y={460} t="~5,000 FEWER THAN A YEAR BEFORE" s={0.6} fill="#FFF0D8" o={on(f, q.fewer, 8)} />
        </g>
      })()}
      {shot === 'seesaw' && (() => {
        // # THE RISK: a seesaw; left seat AI KEEPS GROWING → busy halls + coins again and again; right seat DEMAND SLOWS → empty
        //   dark halls; the seesaw wobbles — NOBODY KNOWS YET
        const tilt = f < q.s156 ? -10 * on(f, q.growing, 10) : f < q.s157 ? 10 * on(f, q.slows, 10) : Math.sin(f / 8) * 10
        return <g>
          <Grad id="mss-sky" top="#9AB8E0" bottom="#F4F0E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#A8A090" />
          <path d="M960 960 L900 860 H1020 Z" fill="#5A6070" stroke={INK} strokeWidth={6} />
          <g transform={`translate(960 850) rotate(${tilt})`}><rect x={-760} y={-14} width={1520} height={28} rx={10} fill={C.wood} stroke={INK} strokeWidth={6} />
            <g transform="translate(-560 -20)"><rect x={-180} y={-260} width={360} height={260} fill="#2A3450" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-150 + (k % 4) * 76} y={-230 + Math.floor(k / 4) * 120} width={60} height={100} fill="#7AF0C8" opacity={(k + Math.floor(f / 5)) % 3 ? 0.85 : 0.4} />)}{f < q.s156 && Array.from({ length: 4 }, (_, k) => { const t = ((f - q.paid) / 24 + k / 4) % 1; return f > q.paid && <Coin key={k} x={-120 + k * 80} y={-300 - t * 120} s={0.5} /> })}</g>
            <g transform="translate(560 -20)"><rect x={-180} y={-260} width={360} height={260} fill="#2A3450" stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-150 + (k % 4) * 76} y={-230 + Math.floor(k / 4) * 120} width={60} height={100} fill="#1A2030" />)}{f >= q.s156 && <path d="M-60 -300 q20 -30 40 0 t40 0" stroke={C.grey} strokeWidth={6} fill="none" />}</g></g>
          <Tag x={400} y={300} t="AI KEEPS GROWING → PAID AGAIN AND AGAIN" s={0.6} fill="#B8F0A0" o={on(f, q.s155, 8)} />
          <Tag x={1520} y={300} t="DEMAND SLOWS → A FORTUNE ON EMPTY HALLS" s={0.6} fill="#FFD0C8" o={on(f, q.s156, 8)} />
          <Tag x={960} y={110} t={f >= q.s157 ? 'NOBODY KNOWS YET WHICH' : 'THE RISK IS SIMPLE'} s={0.9} fill={C.paper} o={on(f, q.risk, 8)} />
        </g>
      })()}
      <WGrade id="mrk" tint="#FFB86A" tintO={0.04} vig={0.38} />
      <Flash f={f} at={q.s144 - 4} /><Flash f={f} at={q.s145 - 4} /><Flash f={f} at={q.s148} /><Flash f={f} at={q.s149} /><Flash f={f} at={q.s150 - 4} /><Flash f={f} at={q.s152 - 4} /><Flash f={f} at={q.s154 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ ms-end (s158–s165)
const KE = {
  s158: 's158', back: 's158:back', started: 's158:started',
  s159: 's159', seventyfive: 's159:seventyfive', friends: 's159:friends', wrote: 's159:wrote', software: 's159:software', make: 's159:make',
  s160: 's160', ran160: 's160:ran', then160: 's160:then', eightyone: 's160:eightyone', sold: 's160:sold', system: 's160:system', lookalike: 's160:lookalike', computers: 's160:computers',
  s161: 's161', office: 's161:office', landed: 's161:landed', desks: 's161:desks', turned: 's161:turned', monthly: 's161:monthly', bill: 's161:bill',
  s162: 's162', today: 's162:today', rents: 's162:rents', behind: 's162:behind', ai: 's162:ai', boom: 's162:boom', including: 's162:including',
  s163: 's163', each: 's163:each', itself: 's163:itself', thing: 's163:thing', everyone: 's163:everyone', builds: 's163:builds',
  s164: 's164', only: 's164:only', five: 's164:five', windows: 's164:windows', worth: 's164:worth', four: 's164:four', trillion: 's164:trillion',
  s165: 's165', started165: 's165:started', thousand: 's165:thousand', purchase: 's165:purchase', program: 's165:program', written: 's165:written', eight: 's165:eight', weeks: 's165:weeks',
}
const End: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KE)
  const shot = cut(f, [[0, 'road'], [q.s163 - 4, 'tower'], [q.s165 - 4, 'origin']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'road' && (() => {
        // # the road back: a camera-free scroll of four roadside scenes, each lighting as its line lands —
        //   1975 hobby box + two friends · 1981 a PC + lookalikes all with an OS badge · office desks → a monthly bill ·
        //   today the AI data-centre glowing
        const stops = [q.s159, q.s160, q.s161, q.s162]
        return <g>
          <Grad id="mer-sky" top="#FFD0A0" bottom="#FFF4E0" />
          <rect x={0} y={760} width={W} height={H - 760} fill="#D8B890" />
          <path d={`M0 860 H${W}`} stroke="#8A6A4A" strokeWidth={70} /><path d={`M0 860 H${W}`} stroke="#FFE8A0" strokeWidth={6} strokeDasharray="30 24" />
          {stops.map((at, k) => <g key={k} transform={`translate(${240 + k * 480} 700)`} opacity={0.35 + 0.65 * on(f, at, 10)}>
            {k === 0 && <g><HobbyBox x={0} y={0} s={0.5} f={f} lit={on(f, q.wrote, 8)} /><Calendar x={0} y={-320} top="YEAR" big="1975" c={C.red} s={0.6} /></g>}
            {k === 1 && <g>{[-120, 0, 120].map((x, j) => <g key={j} transform={`translate(${x} 0) scale(0.3)`}><BeigePC x={0} y={0} dark={j > 0} screen={<text y={10} textAnchor="middle" style={BB(70)} fill="#5AE08A">DOS</text>} /></g>)}<Calendar x={0} y={-320} top="YEAR" big="1981" c={C.blue} s={0.6} /></g>}
            {k === 2 && <g><rect x={-180} y={-40} width={360} height={20} fill={C.wood} stroke={INK} strokeWidth={4} /><rect x={-60} y={-160} width={120} height={120} rx={8} fill="#F25A3A" stroke={INK} strokeWidth={4} /><text y={-90} textAnchor="middle" style={BB(28)} fill="#FFFFFF">OFFICE</text><g transform="translate(0 -320)" opacity={on(f, q.monthly, 8)}><rect x={-130} y={-50} width={260} height={100} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(36)} fill={INK}>MONTHLY BILL</text></g></g>}
            {k === 3 && <g><rect x={-200} y={-200} width={400} height={200} fill="#2A3450" stroke={INK} strokeWidth={5} />{Array.from({ length: 10 }, (_, j) => <rect key={j} x={-180 + (j % 5) * 74} y={-180 + Math.floor(j / 5) * 90} width={56} height={70} fill="#7AF0C8" opacity={(j + Math.floor(f / 5)) % 3 ? 0.85 : 0.4} />)}<g transform="translate(0 -320)"><Tag x={0} y={0} t="THE AI BOOM" s={0.6} fill="#FFE8F4" o={on(f, q.boom, 8)} /></g></g>}
          </g>)}
          <Cast who="hero" pose={act(f, [[q.s158, 'walkA', 'smiling', 'walkB', 10], [q.s162, 'walkA', 'smiling', 'walkB', 10]])} at={P(lerp(120, 1600, span(f, q.s158, q.s163)), 1000, 0.66)} f={f} />
          <Tag x={960} y={110} t="BACK TO WHERE WE STARTED" s={0.9} fill={C.paper} o={on(f, q.back, 8) * (1 - on(f, q.s159, 8))} />
        </g>
      })()}
      {shot === 'tower' && (() => {
        // # a tower of layers: APPS, BUSINESSES, AI LABS, GAMES stacked on a wide base slab with the window tiles — the thing
        //   everyone else builds on; then the $100 bill with its $5 sliver vs a ~$4 TRILLION board
        const bill = f >= q.s164
        return <g>
          <rect width={W} height={H} fill="#EAF2FA" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C4D0" />
          {!bill && <g>
            <g transform={`translate(960 ${FL})`}><rect x={-560} y={-120} width={1120} height={120} fill="#2A6AC8" stroke={INK} strokeWidth={6} /><Tiles x={-440} y={-60} s={0.6} /><text x={60} y={-44} textAnchor="middle" style={BB(56)} fill="#FFFFFF">MICROSOFT</text>
              {[['APPS', '#FFE8A0'], ['BUSINESSES', '#C8F0D8'], ['AI LABS', '#FFD0E8'], ['GAMES', '#D8E0FF']].map(([t, col], k) => <g key={t} transform={`translate(0 ${-120 - (k + 1) * 130 + (1 - on(f, q.s163 + k * 8, 14)) * -200})`} opacity={on(f, q.s163 + k * 8, 10)}><rect x={-420 + k * 50} y={0} width={840 - k * 100} height={120} rx={10} fill={col} stroke={INK} strokeWidth={5} /><text y={78} textAnchor="middle" style={BB(56)} fill={INK}>{t}</text></g>)}</g>
            <Tag x={960} y={110} t="THE THING EVERYONE ELSE BUILDS ON" s={0.85} fill={C.paper} o={on(f, q.thing, 8)} />
          </g>}
          {bill && <g>
            <g transform="translate(560 520)"><rect x={-380} y={-180} width={760} height={360} rx={18} fill="#9ACF8A" stroke={INK} strokeWidth={8} /><rect x={300} y={-180} width={80} height={360} fill="#FFC21A" stroke={INK} strokeWidth={6} /><text y={30} textAnchor="middle" style={BB(110)} fill="#2A5A2A">$100</text><text x={340} y={-210} textAnchor="middle" style={BB(40)} fill={INK}>$5 WINDOWS</text></g>
            <Board x={1440} y={520} w={600} h={260} c="#0A1E2A" o={on(f, q.worth, 8)}><text x={0} y={-60} textAnchor="middle" style={BB(42)} fill="#9AF0E0">AND STILL WORTH ALMOST</text><text x={0} y={70} textAnchor="middle" style={BB(120)} fill={C.gold}>$4T</text></Board>
          </g>}
        </g>
      })()}
      {shot === 'origin' && (() => {
        // # final: back in the 1975 dorm — a $75,000 receipt pinned to the wall, the hobby box blinking, a calendar "8 WEEKS",
        //   the two friends typing; slow warm glow
        return <g>
          <rect width={W} height={H} fill="#2A2440" />
          <Window id="mor-w" x={120} y={100} w={360} h={300} night={1} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#5A3A2A" />
          <rect x={300} y={720} width={1100} height={30} fill={C.wood} stroke={INK} strokeWidth={5} />
          <Lamp x={860} y={0} on={1} len={240} />
          <HobbyBox x={860} y={720} s={0.6} f={f} lit={1} />
          <g transform={`translate(1500 320) rotate(4) scale(${pop(f, q.purchase)})`}><rect x={-180} y={-120} width={360} height={240} fill="#FFFDF0" stroke={INK} strokeWidth={5} /><text y={-60} textAnchor="middle" style={BB(32)} fill={INK}>RECEIPT · 1981</text><text y={30} textAnchor="middle" style={BB(70)} fill={C.green2}>$75,000</text><text y={90} textAnchor="middle" style={BB(28)} fill={C.grey}>ONE OPERATING SYSTEM</text></g>
          <Calendar x={680} y={300} top="WEEKS" big="8" c={C.red} s={0.8} />
          <Cast who="msFounderA" pose={act(f, [[q.s165, 'typeSit', 'smiling']])} at={P(420, FL + 80, 0.78)} f={f} seed={2} />
          <Cast who="msFounderB" pose={act(f, [[q.s165, 'explain', 'smiling'], [q.weeks, 'pointUp', 'smiling']])} at={P(1240, FL + 80, 0.78)} f={f} flip seed={3} />
          <Tiles x={960} y={200} s={0.8} o={on(f, q.weeks, 12)} />
        </g>
      })()}
      <WGrade id="men" tint="#FFB86A" tintO={0.06} vig={0.36} />
      <Flash f={f} at={q.s163 - 4} /><Flash f={f} at={q.s164} /><Flash f={f} at={q.s165 - 4} />
    </g>
  )
}

export const MSX_E = [
  makePiece('ms-pile', 'Alive redraw, s125–s141: the opening $95? bill returns, then a cash mountain YEAR TO JUNE 2026 · REVENUE $331.8B; EVERY $100 MICROSOFT BRINGS IN sorted into four glass jars filling with coins — CLOUD $39 (MOSTLY AZURE + SERVERS), WORK TOOLS $31 (WORD · EXCEL · OUTLOOK · TEAMS), WINDOWS + DEVICES $5 (ringed red: NOW ONE OF THE SMALLER PARTS), EVERYTHING ELSE $25 (XBOX · LINKEDIN · BING ADS · HOME); a $100 stack shrinking past PEOPLE / BUILDINGS / MACHINES gates to $47, OPERATING PROFIT; a gold FINAL PROFIT $133.7B trophy, PARTLY GAINS ON ITS OPENAI STAKE; a blue jar overflowing a gold $100B line, AZURE ALONE · FIRST TIME; FROM JULY 2026 two bins AGENTS & INFRA $77B vs DEVICES & CONSUMER $15.5B with a red SHRANK arrow', {
    mood: 'light', Component: Pile, beats: Object.values(KP), sfx: [['s134:fortyseven', 'pop', 0.05], ['s137:first', 'pop', 0.05]] }),
  makePiece('ms-risk', 'Alive redraw, s142–s157: an amber sky, HERE\'S WHERE IT GETS RISKY, a hungry AI brain beside a COMPUTER POWER gauge spinning into the red; five data-centre halls rising under cranes; spending bars TO JUNE 2025 $64.6B → TO JUNE 2026 $115.9B, ALMOST DOUBLED; a $100 bill with a red $35 slice → NEW BUILDINGS + MACHINES; LATEST THREE MONTHS ALONE $39.4B, 2× A YEAR EARLIER, STILL SPEEDING UP; a long queue at a SOLD OUT Azure counter, +48%, FINANCE CHIEF: DEMAND > SUPPLY; machines stacking up while a crowd of workers thins, ~223,000, ~5,000 FEWER; a seesaw between busy glowing halls with coins (AI KEEPS GROWING) and dark empty halls (DEMAND SLOWS), wobbling — NOBODY KNOWS YET WHICH', {
    mood: 'light', Component: Risk, beats: Object.values(KR), sfx: [['s147:doubled', 'pop', 0.05], ['s157:nobody', 'tick', 0.05]] }),
  makePiece('ms-end', 'Alive redraw, s158–s165: you walk a sunset roadside past four lit stops — 1975 the blinking hobby box, 1981 a row of PCs all booting DOS, an OFFICE desk turning into a MONTHLY BILL, a glowing data centre THE AI BOOM; a tower of APPS / BUSINESSES / AI LABS / GAMES layers dropping onto a wide MICROSOFT base slab, THE THING EVERYONE ELSE BUILDS ON; the $100 bill with its yellow $5 WINDOWS sliver beside AND STILL WORTH ALMOST $4T; back in the 1975 night dorm with a pinned RECEIPT $75,000, a WRITTEN IN 8 WEEKS calendar and the two friends at work as the four window tiles glow above', {
    mood: 'light', Component: End, beats: Object.values(KE), sfx: [['s164:trillion', 'pop', 0.05], ['s165:weeks', 'pop', 0.05]] }),
]
