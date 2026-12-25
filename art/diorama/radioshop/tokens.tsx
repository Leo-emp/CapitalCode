// ---------------------------------------------------------------- s72–s76: tokens, one at a time
// A) s72–s73 your request on a paper strip slides under a brass cutter; on "chopped" it is sliced into wooden token
//            blocks; on "pieces" one word splits in two (GRAND + MA) to show a token can be part of a word.
// B) s74–s76 the radio-machine on the left; above it three candidate blocks with odds bars (made-up odds):
//            the tallest is chosen on "picks", on "adds" it slides onto grandma's card on the right; on "again"
//            the bars refill; then HAPPY · BIRTHDAY · GRANDMA land on the card one by one exactly as they are said.
import React from 'react'
import { lerp, on, span, easeInOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { Block, Cabinet, Mark, RDefs, RGrain, R, Tag, Tomato, Workshop, blockW, cues, fadeIn, scene } from './kit'

const K = {
  back72: 's72:back', grandma72: 's72:grandma',
  hit73: 's73:hit', send73: 's73:send', chopped73: 's73:chopped', tokens73: 's73:tokens', chunks73: 's73:chunks', whole73: 's73:whole', pieces73: 's73:pieces',
  works74: 's74:works', likely74: 's74:likely', next74: 's74:next', picks74: 's74:picks', adds74: 's74:adds', end74: 's74:end', again74: 's74:again',
  happy75: 's75:happy', birthday75: 's75:birthday', grandma75: 's75:grandma', token75: 's75:token', time75: 's75:time',
  answer76: 's76:answer', appears76: 's76:appears', word76: 's76:word',
}
const TOK = ['WRITE', 'A', 'BIRTHDAY', 'MESSAGE', 'FOR', 'MY', 'GRAND', 'MA']
const Tokens: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s74') - 4
  const A = scene(f, -20, AB), Bs = fadeIn(f, AB)
  const cut = on(f, t.chopped73 - 2, 12), split = on(f, t.pieces73 - 4, 10)
  const ws = TOK.map((w) => blockW(w, 50) + 20 * cut + (w === 'MA' ? 30 * split : 0)), tot = ws.reduce((a, b) => a + b, 0)
  let x0 = 960 - tot / 2
  const xs = ws.map((w) => { const x = x0 + w / 2; x0 += w; return x })
  const slide = easeInOut(span(f, t.send73 - 10, t.chopped73 - 2))
  const blade = f >= t.chopped73 - 6 && f < t.chopped73 + 14 ? Math.sin(span(f, t.chopped73 - 6, t.chopped73 + 14) * Math.PI) : 0
  const cands: [string, number][] = [['?', 0.62], ['?', 0.22], ['?', 0.1]], cands2: [string, number][] = [['?', 0.7], ['?', 0.12], ['?', 0.06]]
  const pickHappy = easeInOut(span(f, t.adds74 - 4, t.end74 + 6))
  const refill = on(f, t.again74 - 2, 12)
  const outs: [string, number][] = [['HAPPY', t.happy75], ['BIRTHDAY', t.birthday75], ['GRANDMA', t.grandma75]]
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        {/* # the brass cutter */}
        <g transform={`translate(960 ${lerp(470, 640, blade)})`} opacity={on(f, t.hit73 - 6, 8)}><rect x={-30} y={-300} width={60} height={220} fill={R.steelD} /><path d="M-160 -90 H160 L140 -10 H-140 Z" fill="url(#rk-steel)" stroke={R.steelD} strokeWidth={4} /><rect x={-180} y={-120} width={360} height={36} rx={10} fill="url(#rk-brass)" /></g>
        {cut < 0.05
          ? <g transform={`translate(${lerp(-900, 0, slide)} 0)`}><rect x={180} y={700} width={1560} height={120} rx={10} fill="#FFFDF5" stroke="#D8CDB5" strokeWidth={4} /><text x={960} y={782} textAnchor="middle" fill={R.ink} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 3 }}>WRITE A BIRTHDAY MESSAGE FOR MY GRANDMA…</text></g>
          : TOK.map((w, k) => { const merged = (w === 'GRAND' || w === 'MA') && split < 0.5
            if (w === 'MA' && merged) return null
            return <Block key={w} x={w === 'GRAND' && merged ? (xs[6] + xs[7]) / 2 : xs[k]} y={760} text={w === 'GRAND' && merged ? 'GRANDMA' : w} size={50} color={w === 'GRAND' || w === 'MA' ? (split > 0.5 ? R.brassL : R.woodL) : R.woodL} lift={Math.sin(k + f / 10) * 3 * cut} /> })}
        <Tag x={(xs[6] + xs[7]) / 2} y={930} text="PIECES OF A WORD" size={40} bg={R.brassD} o={split} />
        <Tag x={700} y={930} text="TOKENS" size={50} bg={R.ink} o={on(f, t.tokens73 - 2, 8)} />
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Cabinet x={520} y={960} s={0.85} knobs={[20, -40, 60, 0, -70, 30, 45, -20].map((a, k) => a + Math.sin(f / 6 + k) * 5)} meter={0.62} />
        {/* # candidate next tokens with odds bars */}
        <g opacity={on(f, t.likely74 - 6, 10) * (1 - on(f, t.happy75 - 8, 8))}>
          {(f >= t.again74 - 2 ? cands2 : cands).map(([w, p], k) => { const hgt = 220 * p, x = 330 + k * 190
            const moving = k === 0 && f < t.again74 - 2 ? pickHappy : 0
            return <g key={w + k} opacity={f >= t.again74 - 2 ? refill : 1}><rect x={x - 60} y={420 - hgt} width={120} height={hgt} rx={10} fill={k === 0 ? R.tomato : R.inkL} />
              <text x={x} y={410 - hgt} textAnchor="middle" fill={R.ink} style={{ font: '600 26px Inter' }}>{`${Math.round(p * 100)}%`}</text>
              <g transform={`translate(${lerp(0, 1220 - x, moving)} ${lerp(0, -40, moving)})`} opacity={moving > 0.98 ? 0 : 1}>
                <Block x={x} y={480} text={w} size={44} color={k === 0 && f >= t.picks74 - 2 ? R.brassL : R.woodL} /></g></g> })}
          <text x={520} y={230} textAnchor="middle" fill={R.inkSoft} style={{ font: '400 30px "Bebas Neue"', letterSpacing: 2 }}>MADE-UP ODDS</text>
        </g>
        {/* # grandma's card on the right fills token by token */}
        <g transform="translate(1340 560)">
          <rect x={-380} y={-260} width={760} height={520} rx={18} fill="#000" opacity={0.12} transform="translate(10 12)" />
          <rect x={-380} y={-260} width={760} height={520} rx={18} fill="#FFF6EA" stroke={R.tomato} strokeWidth={8} />
          <Tomato x={-300} y={190} r={36} /><Tomato x={300} y={190} r={36} kind="yellow" />
          {f < t.happy75 - 3 && pickHappy > 0.98 && <Block x={-120} y={-120} text="?" size={64} color={R.brassL} />}
          {outs.map(([w, a], k) => <Block key={w} x={[-120, 150, 0][k]} y={[-120, -120, 40][k]} text={w} size={64} color={R.brassL} o={on(f, a - 3, 6)} lift={lerp(40, 0, on(f, a - 3, 8))} />)}
        </g>
        <Tag x={1340} y={950} text="ONE TOKEN AT A TIME" size={50} bg={R.ink} o={on(f, t.token75 - 2, 8)} />
      </g>}
      <Headline f={f} lines={[[t.back72, 'BACK TO YOUR GRANDMA', R.ink, 100], [t.works74, 'PICK THE LIKELIEST NEXT TOKEN', R.ink, 94], [t.happy75, 'WORD BY WORD', R.ink, 100]]} />
      <Mark f={f} at={(EXTRA['rk-tokens'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_TOKENS = makePiece('rk-tokens', "Tokens: your request on a paper strip slides under a brass cutter and is chopped into wooden token blocks; GRANDMA splits into GRAND + MA (pieces of a word); then the radio-machine weighs three candidate next blocks with odds bars (made-up odds), picks the tallest and slides it onto grandma's card, the bars refill for the next one, and HAPPY · BIRTHDAY · GRANDMA land on the card one at a time exactly as they are said", {
  mood: 'light', Component: Tokens, beats: [...Object.values(K), ...(EXTRA['rk-tokens'] ?? [])],
  sfx: [['s73:chopped', 'crack', 0.06], ['s74:picks', 'click', 0.06], ['s75:happy', 'softpop', 0.06], ['s75:birthday', 'softpop', 0.06], ['s75:grandma', 'softpop', 0.06]] })
