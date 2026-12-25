// ---------------------------------------------------------------- s149–s164: what comes next, and the full picture
// A) s149–s153 June 2026: a sealed envelope IPO PAPERS (CONFIDENTIAL) slides into an SEC mailbox; little people reach for share
//            tickets ("anyone could buy"); September: a calendar flips 2026 → 2027 (NO IPO THIS YEAR); the rival Anthropic
//            lantern-shop lists first (NOV 19 · TRADING REPORTED).
// B) s154–s156 for now: a private glass room holding FOUNDATION, MICROSOFT, STAFF, INVESTORS; an open book of ACCOUNTS stays shut
//            until a public listing; a magnifier over a REPORTS pile.
// C) s157–s164 the full picture: one road with five stops, each drawn big in turn: the greenhouse with a 13¢ coin; greenhouse →
//            capped box → Microsoft → tower with shares; a $2B A MONTH sack; a chair that slides out and back + a gavel; a
//            huge BILLS scroll beside the server racks; the Foundation's quarter slice on top; a final open question mark.
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { Mini } from '../../rig/Mini'
import { BB, Cal, Coin, Day, Defs, G, Grain, Greenhouse, Mark, O, Rack, Sack, Shade, Tag, Ticket, Tower, cues, easeInOut, fadeIn, lerp, on, pop, scene, span, clamp01 } from './kit'
import { Chair } from './hook'

const M = {
  leave149: 's149:leave', today149: 's149:today',
  june150: 's150:june', quietly150: 's150:quietly', filed150: 's150:filed', papers150: 's150:papers', stock150: 's150:stock', ipo150: 's150:ipo',
  anyone151: 's151:anyone', buy151: 's151:buy', piece151: 's151:piece',
  september152: 's152:september', ipo152: 's152:ipo', year152: 's152:year', twentyseven152: 's152:twentyseven',
  rival153: 's153:rival', anthropic153: 's153:anthropic', left153: 's153:left', list153: 's153:list', first153: 's153:first', trading153: 's153:trading', november153: 's153:november',
  now154: 's154:now', privately154: 's154:privately', foundation154: 's154:foundation', microsoft154: 's154:microsoft', staff154: 's154:staff', investors154: 's154:investors',
  matters155: 's155:matters', public155: 's155:public', publish155: 's155:publish', accounts155: 's155:accounts',
  numbers156: 's156:numbers', reports156: 's156:reports', share156: 's156:share',
  together157: 's157:together',
  charity158: 's158:charity', owners158: 's158:owners', thirteen158: 's158:thirteen', cents158: 's158:cents',
  pay159: 's159:pay', capped159: 's159:capped', microsoft159: 's159:microsoft', full159: 's159:full', shares159: 's159:shares',
  chatgpt160: 's160:chatgpt', business160: 's160:business', two160: 's160:two', month160: 's160:month',
  fired161: 's161:fired', rehired161: 's161:rehired', court161: 's161:court', founders161: 's161:founders',
  promised162: 's162:promised', spend162: 's162:spend', earns162: 's162:earns', computer162: 's162:computer',
  charity163: 's163:charity', top163: 's163:top', quarter163: 's163:quarter',
  question164: 's164:question', open164: 's164:open', build164: 's164:build', pay164: 's164:pay', working164: 's164:working',
}
const EXTRA: string[] = ["s153:twentysix","s155:company","s158:started","s162:needed"]

const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, M)
  const AB = c('s154') - 4, BC = c('s157') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = fadeIn(f, BC)
  const env = easeInOut(span(f, t.filed150 - 4, t.papers150 + 12))
  const flip = on(f, t.twentyseven152 - 2, 10)
  const starts = [c('s158'), c('s159'), c('s160'), c('s161'), c('s162'), c('s163'), c('s164')]
  const sc = (k: number) => scene(f, starts[k] - 4, k < 6 ? starts[k + 1] - 4 : 9e9)
  const morph = span(f, t.pay159, t.shares159 + 6) * 3
  return (
    <g>
      <Defs />
      {/* ---------------- A) IPO papers, delayed to 2027, Anthropic first ---------------- */}
      {A > 0 && <g opacity={A}>
        <Day f={f} />
        <g opacity={1 - on(f, t.september152 - 6, 8)}>
          <Cal x={250} y={300} s={0.65} top="JUNE" big="2026" o={on(f, t.june150 - 4, 8)} />
          <g><rect x={1160} y={G - 420} width={280} height={240} rx={30} fill={O.skyD} /><rect x={1200} y={G - 330} width={200} height={20} rx={10} fill={O.ink} /><rect x={1290} y={G - 180} width={20} height={180} fill={O.ink2} /><text x={1300} y={G - 360} textAnchor="middle" fill="#fff" style={BB(40, 4)}>SEC</text></g>
          <g transform={`translate(${lerp(500, 1300, env)} ${lerp(500, G - 330, env)}) scale(${lerp(1, 0.5, env)})`} opacity={on(f, t.quietly150 - 4, 8) * (1 - span(f, t.papers150 + 8, t.papers150 + 14))}><rect x={-180} y={-110} width={360} height={220} rx={12} fill="#fff" /><path d="M-180 -110 L0 20 L180 -110" stroke={O.ink2} strokeWidth={6} fill="none" /><text y={70} textAnchor="middle" fill={O.ink} style={BB(40)}>IPO PAPERS</text></g>
          <Tag x={800} y={330} text="FILED QUIETLY (CONFIDENTIAL)" size={44} bg={O.ink} o={on(f, t.quietly150 - 2, 8) * (1 - on(f, t.anyone151 - 4, 8))} />
          <g opacity={on(f, t.anyone151 - 4, 8)}>{Array.from({ length: 6 }, (_, k) => <g key={k}><Mini look={['zoe', 'max', 'worker', 'owner', 'buyer', 'investorF'][k]} x={300 + k * 140} y={G + 120} scale={0.9} frame={f} seed={k + 980} mood="happy" /><Ticket x={320 + k * 140} y={G - 100 - 20 * Math.sin(f / 8 + k)} s={0.35} o={on(f, t.piece151 - 2 + k * 2, 6)} /></g>)}</g>
        </g>
        {f >= t.september152 - 8 && <g opacity={on(f, t.september152 - 6, 8)}>
          <g transform="translate(700 520)"><Cal x={0} y={0} s={1.2} top="SEPTEMBER" big={flip > 0.5 ? '2027' : '2026'} /><g opacity={1 - flip}><rect x={-160} y={-150} width={320} height={300} fill="none" /></g></g>
          <Tag x={700} y={850} text="NO IPO THIS YEAR" size={50} bg={O.coral} o={on(f, t.year152 - 2, 8)} />
          <g opacity={on(f, t.rival153 - 4, 8)}><Tower x={1480} y={G} w={300} h={500} name="ANTHROPIC" color={O.coralL} lit={0.7} /><Tag x={1480} y={G + 80} text="LISTS FIRST · NOV 19 (REPORTED)" size={36} bg={O.ink} o={on(f, t.trading153 - 2, 8)} /></g>
        </g>}
      </g>}

      {/* ---------------- B) still private; accounts not public yet ---------------- */}
      {Bs > 0 && <g opacity={Bs}>
        <Day f={f} />
        <g opacity={1 - on(f, t.matters155 - 6, 8)}>
          <rect x={360} y={300} width={1200} height={G - 300} rx={30} fill="#fff" fillOpacity={0.4} stroke="#fff" strokeWidth={8} />
          <text x={960} y={370} textAnchor="middle" fill={O.ink2} style={BB(48, 8)} opacity={on(f, t.privately154 - 2, 8)}>PRIVATELY OWNED</text>
          {[['FOUNDATION', t.foundation154, O.mintD], ['MICROSOFT', t.microsoft154, O.skyD], ['STAFF', t.staff154, O.sunD], ['INVESTORS', t.investors154, O.coral]].map(([n, a, col], k) => <g key={k} opacity={on(f, (a as number) - 2, 8)}><Mini look={['investorF', 'buyer', 'zoe', 'investor'][k]} x={520 + k * 300} y={G + 100} scale={1} frame={f} seed={k + 990} /><Tag x={520 + k * 300} y={500} text={n as string} size={38} bg={col as string} /></g>)}
        </g>
        {f >= t.matters155 - 8 && <g opacity={on(f, t.matters155 - 6, 8)}>
          <g transform="translate(700 560)"><rect x={-260} y={-200} width={520} height={400} rx={20} fill={O.ink2} /><rect x={-240} y={-180} width={480} height={360} rx={14} fill={O.stone} /><text y={-40} textAnchor="middle" fill={O.ink} style={BB(64)}>FULL ACCOUNTS</text><text y={40} textAnchor="middle" fill={O.ink2} style={BB(44)}>PUBLISHED AFTER</text><text y={100} textAnchor="middle" fill={O.ink2} style={BB(44)}>A PUBLIC LISTING</text></g>
          <g opacity={on(f, t.reports156 - 4, 8)}>{[0, 1, 2, 3].map((k) => <rect key={k} x={1300 + k * 10} y={G - 120 - k * 50} width={300} height={44} rx={6} fill="#fff" stroke={O.inkL} strokeWidth={3} />)}<Tag x={1460} y={G + 80} text="FOR NOW: REPORTS" size={42} bg={O.ink} /></g>
        </g>}
      </g>}

      {/* ---------------- C) the full picture ---------------- */}
      {Cs > 0 && <g opacity={Cs}>
        <Day f={f} />
        <rect x={140} y={G + 40} width={1640} height={20} rx={10} fill={O.stoneD} /><rect x={140} y={G + 40} width={1640 * easeInOut(span(f, t.together157, starts[6] + 20))} height={20} rx={10} fill={O.mint} />
        {sc(0) > 0 && <g opacity={sc(0)}><Greenhouse x={760} y={G} s={1} sign="CHARITY" /><Coin x={1300} y={560} r={110} label="13¢" o={on(f, t.thirteen158 - 2, 8)} /><Tag x={1300} y={720} text="OF EACH PROMISED $1" size={40} bg={O.ink} o={on(f, t.cents158, 8)} /></g>}
        {sc(1) > 0 && <g opacity={sc(1)}>{[['CHARITY', t.pay159], ['CAPPED CO.', t.capped159], ['MICROSOFT', t.microsoft159], ['COMPANY + SHARES', t.full159]].map(([n, a], k) => <g key={k} opacity={on(f, (a as number) - 2, 8)}><rect x={200 + k * 400} y={500} width={300} height={240} rx={30} fill={[O.mint, O.coral, O.skyD, O.coralD][k]} /><text x={350 + k * 400} y={640} textAnchor="middle" fill="#fff" style={BB(k === 3 ? 38 : 46)}>{n as string}</text>{k < 3 && <path d={`M${510 + k * 400} 620 L${590 + k * 400} 620`} stroke={O.ink} strokeWidth={10} strokeLinecap="round" opacity={clamp01(morph - k)} />}</g>)}</g>}
        {sc(2) > 0 && <g opacity={sc(2)}><Sack x={960} y={G} s={1.5} text="$2B" color={O.mintD} /><Tag x={960} y={G + 120} text="A MONTH" size={44} bg={O.mintD} o={on(f, t.month160 - 2, 8)} /></g>}
        {sc(3) > 0 && <g opacity={sc(3)}><g transform={`translate(${lerp(0, -300, win2(f, t.fired161 - 2, t.rehired161 + 8))} 0)`}><Chair x={700} y={G} s={0.9} /></g><Tag x={700} y={G + 120} text="FIRED → REHIRED" size={42} bg={O.coral} o={on(f, t.rehired161 - 2, 8)} />
          <g transform={`translate(1300 600) rotate(${-30 + 30 * Math.sin(f / 6)})`} opacity={on(f, t.court161 - 2, 8)}><rect x={-14} y={-20} width={28} height={200} rx={10} fill={O.coralD} /><rect x={-80} y={-80} width={160} height={70} rx={16} fill={O.ink} /></g><Tag x={1300} y={G + 120} text="WON VS A FOUNDER" size={42} bg={O.ink} o={on(f, t.founders161 - 2, 8)} /></g>}
        {sc(4) > 0 && <g opacity={sc(4)}>{[0, 1, 2].map((k) => <Rack key={k} x={460 + k * 170} y={G} s={0.65} f={f} seed={k + 40} />)}<g transform="translate(1340 200)"><rect x={-260} y={0} width={520} height={560 * on(f, t.spend162 - 4, 20)} fill="#fff" /><text y={120} textAnchor="middle" fill={O.coral} style={BB(80)} opacity={on(f, t.spend162, 8)}>PROMISED</text><text y={210} textAnchor="middle" fill={O.ink} style={BB(64)} opacity={on(f, t.earns162 - 2, 8)}>FAR MORE THAN</text><text y={290} textAnchor="middle" fill={O.ink} style={BB(64)} opacity={on(f, t.earns162 - 2, 8)}>IT EARNS</text></g></g>}
        {sc(5) > 0 && <g opacity={sc(5)}><Greenhouse x={760} y={G} s={0.9} sign="FOUNDATION" glow={0.5} /><g transform="translate(1340 520)" opacity={on(f, t.quarter163 - 4, 8)}><circle r={200} fill={O.stone} /><path d="M0 0 L0 -200 A200 200 0 0 1 200 0 Z" fill={O.mintD} /><Tag x={0} y={260} text="ABOUT A QUARTER" size={46} bg={O.mintD} /></g></g>}
        {sc(6) > 0 && <g opacity={sc(6)}><Greenhouse x={520} y={G} s={0.65} sign="" /><Rack x={960} y={G} s={0.6} f={f} /><Tower x={1400} y={G} w={260} h={520} color={O.coral} lit={0.8} /><text x={960} y={330} textAnchor="middle" fill={O.coral} style={BB(220)} opacity={on(f, t.open164 - 2, 10)}>?</text><Tag x={960} y={G + 120} text="FOR EVERYONE?" size={52} bg={O.ink} o={on(f, t.working164 - 2, 8)} /></g>}
      </g>}

      <Headline f={f} lines={[[t.leave149, 'WHAT COMES NEXT', O.ink, 104], [t.now154, 'FOR NOW', O.ink, 110], [t.together157, 'THE WHOLE STORY', O.ink, 110]]} />
      <Mark f={f} at={EXTRA.map(c)} />
      <Grain />
    </g>
  )
}
const win2 = (f: number, a: number, b: number, d = 8) => on(f, a, d) * (1 - clamp01((f - (b - d)) / d))

export const OA_END = makePiece('oa-end', 'What comes next: June 2026, an envelope IPO PAPERS slides into an SEC mailbox (FILED QUIETLY, CONFIDENTIAL); little people reach for share tickets; a September calendar flips 2026 → 2027 (NO IPO THIS YEAR); an ANTHROPIC tower (LISTS FIRST · NOV 19, REPORTED); a glass room PRIVATELY OWNED with FOUNDATION, MICROSOFT, STAFF, INVESTORS; a closed FULL ACCOUNTS book (PUBLISHED AFTER A PUBLIC LISTING) and a REPORTS pile; the full picture on one road: a CHARITY greenhouse and a 13¢ coin; CHARITY → CAPPED CO. → MICROSOFT → COMPANY + SHARES; a $2B A MONTH sack; a chair FIRED → REHIRED and a gavel WON VS A FOUNDER; server racks beside a scroll PROMISED FAR MORE THAN IT EARNS; the FOUNDATION with ABOUT A QUARTER slice; a big ? over greenhouse, rack and tower (FOR EVERYONE?)', {
  mood: 'light', Component: End, beats: [...Object.values(M), ...EXTRA],
  sfx: [['s150:papers', 'swish', 0.08], ['s152:twentyseven', 'flutter', 0.08]] })
