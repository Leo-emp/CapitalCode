// ---------------------------------------------------------------- s130–s137: back to grandma
// A) s130–s131 the phone from the opening with grandma's warm reply; the request beside it falls apart into token blocks.
// B) s132–s133 the radio-machine guesses: token blocks hop out of it one by one onto grandma's card; then the four brass
//              plaques ring round it again: GUESS → CHECK → NUDGE → REPEAT.
// C) s134      a graphics card, then a data-center building, then a coin stack: $1.5 BILLION A DAY (THREE COMPANIES).
// D) s135      the drawn brain gets its red cross again, and the dashed line to grandma's photo too.
// E) s136–s137 one big brass dial: VERY GOOD GUESSER, needle high; then the phone again, the reply appearing word by
//              word as the last line is said, the little radio-machine beside it.
import React from 'react'
import { lerp, on, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline } from '../aimoney/common'
import { EXTRA } from './extra'
import { DataCenter } from './stakes'
import { Arrow, Block, Bubble, Cabinet, Chip, Coins, Cross, Mark, Meter, Phone, Photo, RDefs, RGrain, R, Tag, Tomato, Workshop, blockW, cues, fadeIn, scene } from './kit'

const K = {
  remember130: 's130:remember', birthday130: 's130:birthday', grandma130: 's130:grandma',
  started131: 's131:started', tokens131: 's131:tokens', chunks131: 's131:chunks', words131: 's131:words',
  model132: 's132:model', billions132: 's132:billions', guessed132: 's132:guessed', again132: 's132:again#2', patterns132: 's132:patterns', text132: 's132:text',
  knobs133: 's133:knobs', loop133: 's133:loop', guess133: 's133:guess', check133: 's133:check', nudge133: 's133:nudge', repeat133: 's133:repeat', millions133: 's133:millions#2',
  loop134: 's134:loop', chips134: 's134:chips', games134: 's134:games', centers134: 's134:centers', three134: 's134:three', half134: 's134:half', billion134: 's134:billion', day134: 's134:day',
  mind135: 's135:mind', grandma135: 's135:grandma',
  good136: 's136:good#2', guesser136: 's136:guesser', world136: 's136:world', betting136: 's136:betting', get136: 's136:get',
  next137: 's137:next', answer137: 's137:answer', appears137: 's137:appears', word137: 's137:word#2', happening137: "s137:happening", machine137: 's137:machine', best137: 's137:best', guess137: 's137:guess',
}
const REPLY = 'Happy birthday, Grandma! May your tomatoes grow as sweet as you are.'
const TOK = ['WRITE', 'A', 'BIRTHDAY', 'MESSAGE', 'FOR', 'MY', 'GRANDMA']
const End: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = c('s132') - 4, BC = c('s134') - 4, CD = c('s135') - 4, DE = c('s136') - 4
  const A = scene(f, -20, AB), Bs = scene(f, AB, BC), Cs = scene(f, BC, CD), Ds = scene(f, CD, DE), Es = fadeIn(f, DE)
  const ws = TOK.map((w) => blockW(w, 44) + 16), tot = ws.reduce((a, b) => a + b, 0)
  let x0 = 1290 - tot / 2
  const xs = ws.map((w) => { const x = x0 + w / 2; x0 += w; return x })
  const apart = on(f, t.tokens131 - 4, 12)
  const ring = on(f, t.loop133 - 4, 10)
  const finalN = f < t.answer137 ? 0 : Math.ceil(lerp(1, 13, span(f, t.answer137, t.guess137 + 10)))
  const plates: [string, number][] = [['GUESS', t.guess133], ['CHECK', t.check133], ['NUDGE', t.nudge133], ['REPEAT', t.repeat133]]
  return (
    <g>
      <RDefs />
      <Workshop />
      {A > 0 && <g opacity={A}>
        <Phone x={480} y={560} s={0.9}><Bubble x={10} y={240} text={REPLY} o={on(f, t.birthday130 - 4, 8)} w={290} /></Phone>
        <g opacity={on(f, t.started131 - 4, 8)}>
          {apart < 0.5 ? <g><rect x={x0 - tot - 20} y={500} width={tot + 40} height={110} rx={10} fill="#FFFDF5" stroke="#D8CDB5" strokeWidth={4} /><text x={1290} y={575} textAnchor="middle" fill={R.ink} style={{ font: '400 50px "Bebas Neue"', letterSpacing: 2 }}>WRITE A BIRTHDAY MESSAGE FOR MY GRANDMA</text></g>
            : TOK.map((w, k) => <Block key={w} x={xs[k]} y={555 + (k % 2 ? 40 : -40) * (apart - 0.5) * 2} text={w} size={44} />)}
          <Tag x={1290} y={800} text="TOKENS" size={52} bg={R.ink} o={on(f, t.tokens131 - 2, 8)} />
        </g>
      </g>}
      {Bs > 0 && <g opacity={Bs}>
        <Cabinet x={ring > 0 ? 960 : 640} y={ring > 0 ? 760 : 940} s={ring > 0 ? 0.6 : 1} knobs={[20, -40, 60, 0, -70, 30, 45, -20].map((a, k) => a + Math.sin(f / 6 + k) * 6)} meter={0.8} />
        {ring <= 0 && <g>
          <rect x={1100} y={330} width={640} height={460} rx={16} fill="#FFF6EA" stroke={R.tomato} strokeWidth={7} />
          {['HAPPY', 'BIRTHDAY', 'GRANDMA'].map((w, k) => { const a = t.guessed132 + k * 18, p = span(f, a, a + 16)
            return p > 0 ? <Block key={w} x={lerp(760, [1300, 1540, 1420][k], p)} y={lerp(560, [460, 460, 600][k], p) - Math.sin(p * Math.PI) * 140} text={w} size={50} color={R.brassL} /> : null })}
          <Tomato x={1180} y={730} r={30} /><Tomato x={1660} y={730} r={30} kind="yellow" />
          <Tag x={640} y={300} text="BILLIONS OF KNOBS" size={44} bg={R.brassD} o={on(f, t.billions132 - 2, 8)} />
        </g>}
        {ring > 0 && plates.map(([w, a], k) => { const ang = -Math.PI / 2 + k * Math.PI / 2, x = 960 + Math.cos(ang) * 470, y = 600 + Math.sin(ang) * 270, lit = on(f, a - 4, 8)
          return <g key={w} opacity={ring}><rect x={x - 150} y={y - 55} width={300} height={110} rx={18} fill={lit > 0.5 ? 'url(#rk-brass)' : R.paperD} stroke={R.woodD} strokeWidth={4} /><text x={x} y={y + 22} textAnchor="middle" fill={R.woodDD} style={{ font: '400 64px "Bebas Neue"', letterSpacing: 4 }}>{w}</text></g> })}
      </g>}
      {Cs > 0 && <g opacity={Cs}>
        <Chip x={400} y={640} s={0.6} f={f} label="GAMING CHIP" o={on(f, t.chips134 - 4, 8)} />
        <Arrow x1={600} y1={640} x2={720} y2={640} p={on(f, t.centers134 - 8, 8)} color={R.inkSoft} w={10} />
        <DataCenter x={960} y={800} s={0.8} f={f} o={on(f, t.centers134 - 4, 8)} />
        <Arrow x1={1200} y1={640} x2={1320} y2={640} p={on(f, t.half134 - 8, 8)} color={R.inkSoft} w={10} />
        <Coins x={1560} y={860} n={Math.round(lerp(0, 6, span(f, t.half134 - 4, t.billion134 + 6)))} rx={100} />
        <Tag x={1560} y={460} text="$1.5 BILLION A DAY" size={54} bg={R.tomato} o={on(f, t.billion134 - 2, 8)} />
        <Tag x={1560} y={960} text="THREE COMPANIES ALONE" size={40} bg={R.ink} o={on(f, t.three134 - 2, 8)} />
      </g>}
      {Ds > 0 && <g opacity={Ds}>
        <g transform="translate(440 520)"><path d="M0 -110 C-90 -130 -170 -60 -150 10 C-170 70 -90 120 0 100 C90 120 170 70 150 10 C170 -60 90 -130 0 -110 Z" fill="#F4A9B4" stroke="#C9707F" strokeWidth={6} /><path d="M0 -105 V95 M-90 -60 q30 30 0 60 q-30 30 10 60 M90 -60 q-30 30 0 60 q30 30 -10 60" stroke="#C9707F" strokeWidth={6} fill="none" /></g>
        <Cross x={440} y={520} r={120} p={span(f, t.mind135 - 4, t.mind135 + 8)} />
        <Tag x={440} y={760} text="NOT A MIND" size={48} bg={R.ink} o={on(f, t.mind135 - 2, 8)} />
        <Cabinet x={1020} y={900} s={0.6} knobs={[20, -40, 60, 0, -70, 30, 45, -20]} meter={0.6} />
        <Photo x={1560} y={480} s={1.0} r={-3} caption="GRANDMA"><circle cx={0} cy={-20} r={44} fill="#F1C7A3" /><path d="M-44 -30 q44 -70 88 0 q-10 -30 -44 -34 q-34 4 -44 34" fill="#E6E2DC" /><circle cx={-15} cy={-24} r={5} fill={R.ink} /><circle cx={15} cy={-24} r={5} fill={R.ink} /><path d="M-70 88 q70 -90 140 0" fill={R.teal} /></Photo>
        <path d={`M1200 640 L${lerp(1200, 1420, on(f, t.mind135, 12))} 540`} stroke={R.inkSoft} strokeWidth={8} strokeDasharray="20 16" fill="none" />
        <Cross x={1310} y={590} r={56} p={span(f, t.grandma135 - 4, t.grandma135 + 8)} />
        <Tag x={1560} y={760} text="DOESN'T KNOW HER" size={44} bg={R.ink} o={on(f, t.grandma135 - 2, 8)} />
      </g>}
      {Es > 0 && <g opacity={Es}>
        <g opacity={1 - on(f, t.next137 - 6, 8)}>
          <Meter x={960} y={760} r={340} v={lerp(0.5, 0.93, on(f, t.good136 - 4, 16)) + Math.sin(f / 7) * 0.015} ticks={['BAD', 'OK', 'GREAT']} />
          <Tag x={960} y={880} text="A VERY GOOD GUESSER" size={60} bg={R.brassD} o={on(f, t.guesser136 - 2, 8)} />
          <Tag x={960} y={990} text="THE WORLD IS BETTING ON HOW GOOD" size={44} bg={R.tomato} o={on(f, t.betting136 - 2, 8)} />
        </g>
        <g opacity={on(f, t.next137 - 4, 10)}>
          <Phone x={1180} y={560} s={0.95}><Bubble x={50} y={110} me text="Write a short birthday message for my grandma, who loves her tomato garden." w={280} /><Bubble x={10} y={400} text={REPLY} n={finalN} w={290} o={on(f, t.answer137 - 2, 6)} /></Phone>
          <Cabinet x={560} y={940} s={0.8} knobs={[20, -40, 60, 0, -70, 30, 45, -20].map((a, k) => a + Math.sin(f / 6 + k) * 5)} meter={0.9} name="BEST GUESS" />
        </g>
      </g>}
      <Headline f={f} lines={[[t.remember130, 'BACK TO GRANDMA', R.ink, 100], [t.model132, 'BILLIONS OF KNOBS, GUESSING', R.ink, 96], [t.loop134, 'GAMING CHIPS, GIANT BUILDINGS', R.ink, 96], [t.mind135, 'NOT A MIND', R.ink, 100], [t.good136, 'A VERY GOOD GUESSER', R.ink, 100]]} until={c('s137') - 4} />
      <Mark f={f} at={(EXTRA['rk-end'] ?? []).map(c)} />
      <RGrain />
    </g>
  )
}

export const RK_END = makePiece('rk-end', "Back to grandma: the opening phone with grandma's warm reply as the request falls apart into token blocks; the radio-machine guesses and token blocks hop out one by one onto grandma's card, then the four brass plaques ring round it again (guess, check, nudge, repeat); a gaming chip → a data-center building → a coin stack ($1.5 billion a day, three companies alone); the drawn brain and the dashed line to grandma's photo crossed out again (not a mind, doesn't know her); one big brass dial with the needle high (a very good guesser, the world is betting on how good); then the phone again, the reply appearing word by word beside the little radio-machine (best guess)", {
  mood: 'light', Component: End, beats: [...Object.values(K), ...(EXTRA['rk-end'] ?? [])],
  sfx: [['s133:repeat', 'chime', 0.06], ['s134:billion', 'coin', 0.06], ['s135:mind', 'thud', 0.06]] })
