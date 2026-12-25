// ---------------------------------------------------------------- s39–s45: ChatGPT, Claude goes public, the family, Claude Code, Cowork
// A) s39      November 2022: a rival chat machine (CHATGPT) on a stage under a spotlight; the night sky turns to day on
//             "overnight" as a crowd of little people gathers, cheering ("famous").
// B) s40      early 2023: a paper curtain rises on "released" and the lantern steps out to a crowd ("public").
// C) s41      the family: three lanterns in a row, small → large; tags SMALL · FAST · CHEAP and LARGE · MORE CAPABLE.
// D) s42–s43  "no longer just chats": a chat bubble gets a cross; February 2025: a laptop (CLAUDE CODE) with four steps
//             around it lighting on their words: PLAN (checklist), WRITE (code lines), TEST (test tube), FIX (wrench).
// E) s44      Claude Cowork: an office desk; documents and a spreadsheet fill in, step by step; the worker relaxes.
// F) s45      a huge paper bill unrolls from the top on "bill", "ONE THING?" circled at the bottom on "thing".
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Bubble, Cal, Check, Cross, Cut, Day, Defs, Desk, G, Grain, IN, K, Lantern, Laptop, Mark, Night, Room, Tag, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'

const M = {
  november39: 's39:november', rival39: 's39:rival', chatbot39: 's39:chatbot', chatgpt39: 's39:chatgpt', famous39: 's39:famous', overnight39: 's39:overnight',
  months40: 's40:months', early40: 's40:early', released40: 's40:released', public40: 's40:public',
  family41: 's41:family', small41: 's41:small', fast41: 's41:fast', cheap41: 's41:cheap', large41: 's41:large', capable41: 's41:capable',
  longer42: 's42:longer', chats42: 's42:chats',
  february43: 's43:february', code43: 's43:code', suggest43: 's43:suggest', plans43: 's43:plans', writes43: 's43:writes', tests43: 's43:tests', fixes43: 's43:fixes',
  cowork44: 's44:cowork', same44: 's44:same', long44: 's44:long', work44: 's44:work', office44: 's44:office', jobs44: 's44:jobs',
  program45: 's45:program', huge45: 's45:huge', bill45: 's45:bill', attached45: 's45:attached', most45: 's45:most', thing45: 's45:thing',
}
const EXTRA: string[] = ["s41:claude","s43:showed"]

// # the rival chat machine on a stage
const Rival: React.FC<{ x: number; y: number; s?: number; o?: number; f: number }> = ({ x, y, s = 1, o = 1, f }) => o <= 0.01 ? null : (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <Cut d={8}><rect x={-170} y={-330} width={340} height={330} rx={40} fill={K.sageD} /></Cut>
    <rect x={-130} y={-290} width={260} height={150} rx={20} fill="url(#an-screen)" />
    <Bubble x={0} y={-215} w={200} text="Hi!" size={44} fill={K.paperL} />
    {[-60, 0, 60].map((d, k) => <circle key={d} cx={d} cy={-80} r={18} fill={K.paperL} opacity={0.5 + 0.5 * Math.sin(f / 6 + k)} />)}
    <text y={-360} textAnchor="middle" fill={K.ink} style={BB(60, 3)}>CHATGPT</text>
  </g>
)

const Make3: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s40') - 4, BC = c('s41') - 4, CD = c('s42') - 4, DE = c('s44') - 4, EF = c('s45') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = scene(f, CD, DE), Es = scene(f, DE, EF), Fs = fadeIn(f, EF)
  const day = on(f, t.overnight39 - 6, 18)
  const curtain = easeInOut(span(f, t.released40 - 6, t.released40 + 14))
  const steps: [string, number][] = [['PLAN', t.plans43], ['WRITE', t.writes43], ['TEST', t.tests43], ['FIX', t.fixes43]]
  const fill44 = span(f, t.same44, t.jobs44 + 10)
  const unroll = easeInOut(span(f, t.huge45 - 6, t.attached45 + 10))
  return (
    <g>
      <Defs />
      {/* ---------------- A) November 2022: ChatGPT gets famous overnight ---------------- */}
      {A > 0 && <g opacity={A}>
        <Night f={f} />
        <g opacity={day}><Day f={f} /></g>
        <Cal x={300} y={380} top="NOVEMBER" big="2022" color={K.navyL} o={on(f, t.november39 - 4, 10)} />
        <path d="M960 0 L700 900 L1220 900 Z" fill={K.goldL} opacity={0.25 * on(f, t.rival39, 10)} />
        <Cut d={8}><rect x={700} y={G - 60} width={520} height={60} rx={10} fill="#8E5F37" /></Cut>
        <Rival x={960} y={G - 60} f={f} o={on(f, t.rival39 - 4, 10)} />
        {Array.from({ length: 12 }, (_, k) => { const x = k < 6 ? 140 + k * 90 : 1300 + (k - 6) * 90, a = t.famous39 - 30 + k * 3
          return <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k % 6]} x={x} y={G + 120 - (pop(f, a, 8) > 0.5 ? 8 * Math.abs(Math.sin(f / 5 + k)) : 0)} scale={0.8} frame={f} seed={k + 100} mood="happy" /> }).filter((_, k) => f >= t.famous39 - 30 + k * 3)}
      </g>}

      {/* ---------------- B) early 2023: Claude goes public ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Room wall="#F1E3CE" window={false} />
        <Cal x={300} y={380} top="EARLY" big="2023" o={on(f, t.early40 - 4, 10)} />
        <Lantern x={1100} y={lerp(560, 600, curtain)} s={0.85} f={f} glow={curtain} />
        <g transform={`translate(0 ${-curtain * 760})`}><Cut d={10}><rect x={760} y={250} width={680} height={630} fill={K.terraD} /></Cut>{Array.from({ length: 8 }, (_, k) => <rect key={k} x={780 + k * 84} y={250} width={30} height={630} fill="#000" opacity={0.12} />)}</g>
        {Array.from({ length: 8 }, (_, k) => <Mini key={k} look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF', 'investor', 'zoe'][k]} x={k < 4 ? 620 - k * 110 : 1580 + (k - 4) * 100} y={G + 120} scale={0.85} frame={f} seed={k + 120} mood={f > t.public40 ? 'happy' : 'neutral'} />).filter((_, k) => f >= t.public40 - 12 + k * 2)}
      </g>}

      {/* ---------------- C) a family of models ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} />
        {[[420, 0.38, t.family41 - 6, K.sky], [960, 0.62, t.family41 + 2, K.terraL], [1500, 0.95, t.family41 + 10, K.terra]].map(([x, s, at, col], k) => <Lantern key={k} x={x as number} y={G - 60 - (s as number) * 200} s={s as number} f={f + k * 20} tint={col as string} o={on(f, (at as number) - 4, 10)} />)}
        {[0, 1, 2].map((k) => <rect key={k} x={250 - k * 30} y={640 + k * 40} width={90} height={10} rx={5} fill={K.skyD} opacity={on(f, t.fast41, 6) * 0.8} />)}
        <Tag x={420} y={G + 70} text="SMALL · FAST · CHEAP" size={40} bg={K.skyD} o={on(f, t.small41, 8)} />
        <Tag x={1500} y={G + 70} text="LARGE · MORE CAPABLE" size={40} bg={K.terra} o={on(f, t.large41, 8)} />
      </g>}

      {/* ---------------- D) Claude Code: plans, writes, tests, fixes ---------------- */}
      {Ds > 0 && <g opacity={Ds}>
        <Room wall="#E8ECEF" />
        <g opacity={1 - on(f, t.february43 - 4, 8)}><Bubble x={960} y={520} w={480} text="Just chatting..." size={48} fill={K.terraL} /><Cross x={960} y={520} s={1.2} p={on(f, t.chats42 - 2, 12)} /></g>
        {f >= t.february43 - 8 && <g opacity={on(f, t.february43 - 4, 8)}>
          <Cal x={250} y={330} s={0.8} top="FEBRUARY" big="2025" />
          <Desk x={960} y={760} w={800} />
          <Laptop x={960} y={760} s={1} o={1}>
            <text x={-200} y={-90} fill={K.gold} style={{ font: '700 34px "JetBrains Mono"' }}>{'> claude code'}</text>
            {Array.from({ length: Math.floor(span(f, t.writes43 - 4, t.fixes43 + 10) * 5) }, (_, k) => <rect key={k} x={-200 + (k % 2) * 30} y={-50 + k * 34} width={[260, 200, 300, 180, 240][k]} height={16} rx={8} fill={[K.sage, K.sky, K.terraL, K.goldL, K.sage][k]} />)}
          </Laptop>
          <Tag x={960} y={830} text="CLAUDE CODE" size={50} bg={K.ink} o={on(f, t.code43 - 2, 8)} />
          {steps.map(([name, at], k) => { const pos = [[330, 640], [610, 300], [1310, 300], [1590, 640]][k]; const o = on(f, at - 2, 8); return o > 0.01 && <g key={k} transform={`translate(${pos[0]} ${pos[1]}) scale(${0.85 + 0.15 * pop(f, at - 2, 12)})`} opacity={o}>
            <Cut d={6}><circle r={100} fill={[K.goldL, K.skyL, K.sageL, K.terraL][k]} /></Cut>
            {k === 0 && <g><rect x={-46} y={-56} width={92} height={112} rx={10} fill="#fff" />{[0, 1, 2].map((j) => <g key={j}><rect x={-30} y={-36 + j * 32} width={16} height={16} rx={3} fill={K.green} /><rect x={-6} y={-32 + j * 32} width={40} height={8} rx={4} fill={K.inkL} /></g>)}</g>}
            {k === 1 && <text y={20} textAnchor="middle" fill={K.navy} style={{ font: '700 64px "JetBrains Mono"' }}>{'</>'}</text>}
            {k === 2 && <g transform="rotate(20)"><rect x={-20} y={-60} width={40} height={100} rx={18} fill="#fff" stroke={K.ink} strokeWidth={5} /><rect x={-16} y={0} width={32} height={36} rx={14} fill={K.green} /></g>}
            {k === 3 && <g transform="rotate(-40)"><rect x={-10} y={-20} width={20} height={90} rx={8} fill={K.ink} /><path d="M-36 -60 Q-36 -20 0 -20 Q36 -20 36 -60 L18 -60 L18 -36 L-18 -36 L-18 -60 Z" fill={K.ink} /></g>}
            <text y={150} textAnchor="middle" fill={K.ink} style={BB(52)}>{name}</text>
          </g> })}
        </g>}
      </g>}

      {/* ---------------- E) Claude Cowork: long step-by-step office work ---------------- */}
      {Es > 0 && <g opacity={Es}>
        <Room wall="#F0E7D8" />
        <Desk x={1000} y={720} w={1000} />
        <Person f={f} who="worker" beats={[[0, 'typeSit', 'thinking'], [t.office44, 'leanBack', 'smiling']]} x={460} y={1045} s={0.72} />
        {[0, 1, 2].map((k) => { const p = clamp01(fill44 * 3 - k); return <g key={k} transform={`translate(${780 + k * 260} ${560}) rotate(${(k - 1) * 4})`}>
          <Cut d={5}><rect x={-110} y={-150} width={220} height={300} rx={12} fill={K.paperL} /></Cut>
          {k === 1 ? Array.from({ length: 5 }, (_, r) => Array.from({ length: 3 }, (_, cc) => <rect key={`${r}${cc}`} x={-90 + cc * 62} y={-120 + r * 52} width={54} height={40} rx={4} fill={clamp01(p * 15 - r * 3 - cc) > 0.5 ? K.sageL : K.paper2} />))
            : Array.from({ length: 6 }, (_, r) => <rect key={r} x={-86} y={-120 + r * 42} width={172 * clamp01(p * 6 - r)} height={14} rx={7} fill={K.ink2} />)}
          <Check x={80} y={130} s={0.4} p={on(f, t.long44 + 20 + k * 14, 8)} />
        </g> })}
        <Lantern x={1560} y={470} s={0.42} f={f} />
        <Tag x={1040} y={860} text="CLAUDE COWORK" size={50} bg={K.ink} o={on(f, t.cowork44 - 2, 8)} />
      </g>}

      {/* ---------------- F) a huge bill ---------------- */}
      {Fs > 0 && <g opacity={Fs}>
        <Night f={f} skyline={false} />
        <Lantern x={480} y={620} s={0.7} f={f} />
        <g transform="translate(1180 230)">
          <Cut d={10}><path d={`M-260 0 L260 0 L260 ${80 + 600 * unroll} ${Array.from({ length: 10 }, (_, k) => `L${260 - k * 52 - 26} ${80 + 600 * unroll + (k % 2 ? 0 : 22)}`).join(' ')} L-260 ${80 + 600 * unroll} Z`} fill={K.paperL} /></Cut>
          <text y={70} textAnchor="middle" fill={K.ink} style={BB(64, 6)}>THE BILL</text>
          {Array.from({ length: Math.floor(unroll * 6) }, (_, k) => <g key={k}><rect x={-210} y={120 + k * 72} width={240} height={14} rx={7} fill={K.inkL} /><rect x={110} y={120 + k * 72} width={100} height={14} rx={7} fill={K.inkL} /></g>)}
          <g opacity={on(f, t.thing45 - 4, 8)}><rect x={-230} y={540} width={460} height={110} rx={20} fill="none" stroke={K.red} strokeWidth={10} /><text y={616} textAnchor="middle" fill={K.red} style={BB(70)}>MOSTLY ONE THING</text></g>
        </g>
      </g>}

      <Headline f={f} lines={[[t.november39, 'A RIVAL GOES FIRST', K.ink, 100], [t.months40, 'CLAUDE GOES PUBLIC', K.ink, 100], [t.family41, 'A FAMILY OF MODELS', K.ink, 100], [t.longer42, 'NOT JUST CHAT', K.ink, 104], [t.cowork44, 'WORK FOR OFFICES', K.ink, 100], [t.program45, 'A HUGE BILL', K.paperL, 104]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}

export const AN_MAKE3 = makePiece('an-make3', 'November 2022: a rival chat machine CHATGPT on a spotlit stage, night turns to day as a cheering crowd gathers; early 2023: a red paper curtain rises and the Claude lantern meets a crowd; a family of three lanterns from SMALL · FAST · CHEAP to LARGE · MORE CAPABLE; a "Just chatting" bubble gets crossed; February 2025: a CLAUDE CODE laptop with four stations PLAN, WRITE, TEST, FIX lighting up as code lines fill the screen; Claude Cowork fills documents and a spreadsheet while a worker leans back; a huge paper bill unrolls on a navy night, MOSTLY ONE THING circled', {
  mood: 'light', Component: Make3, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s40:released', 'swish', 0.08], ['s43:fixes', 'ding', 0.08], ['s45:bill', 'flutter', 0.08]] })
