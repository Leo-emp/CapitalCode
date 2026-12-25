// ---------------------------------------------------------------- s1–s11: the hook, inside THE EMPTY STAGE.
// A) A packed keynote hall: Jensen (approved caricature) fills the giant LED screen in his leather jacket while his
//    backlit silhouette on stage lifts a glowing chip; phones flash in the audience. 33 years count up on the screen,
//    and the chip beams into three AI apps. "Gone": the lights flicker, the screen tears to static and dies, the
//    silhouette is gone, and the spotlight swings onto one EMPTY STOOL.
// B) You walk on holding one Nvidia share; the dead screen wakes as a price board: OCT HIGH $239 → FRIDAY $163 (only
//    the two sourced closes, joined by a falling red line), while the tag on your share counts down. "Finished?":
//    the curtains begin to close on the empty stool.
// C) The curtains part again: two plinths rise with two drawn apples, 1985 and 2011. The first shrivels (90 DAYS FROM
//    BROKE), the second swells and turns gold (×14 BIGGER); Nvidia's chip glows faintly between them.
// D) You relax (no chip knowledge needed) and a gold-framed theatre programme lowers from the flies with tonight's
//    five acts, each lighting on its word.
import React from 'react'
import { lerp, on, pop, span } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Label, Person, hand, win, type Beat } from '../aimoney/common'
import { AppleFruit, Chip, Crowd, GOLD, GREEN, Hall, JensenLive, Plinth, Presenter, RED, Screen, Spot, Stool, TXT, WHITE, CREAM, INK } from './kit'
import { JacketStand, Paper, Riser, SeeSaw, SignPanel } from './props'

const K = {
  seen: 's1:seen', man: 's1:man', jacket: 's1:jacket', stage: 's1:stage', holding: 's1:holding', chip1: 's1:chip',
  years: 's2:years', thirty: 's2:thirtythree', jensen2: 's2:jensen', ran: 's2:ran', nvidia2: 's2:nvidia', chips2: 's2:chips', ai2: 's2:ai', tools: 's2:tools',
  last3: 's3:last', thursday3: 's3:thursday', gone: 's3:gone',
  imagine: 's4:imagine', owned: 's4:owned', share4: 's4:share', october: 's4:october', high: 's4:high', two39: 's4:thirtynine',
  friday: 's5:friday', same: 's5:same', worth: 's5:worth', one63: 's5:sixtythree',
  thinking6: 's6:thinking', man6: 's6:man', leaving: 's6:leaving', finished: 's6:finished', without6: 's6:without',
  strange: 's7:strange', apple7: 's7:apple', question: 's7:question', twice: 's7:twice',
  first8: 's8:first', ninety: 's8:ninety', days: 's8:days', money8: 's8:money',
  second9: 's9:second', grew: 's9:grew', fourteen: 's9:fourteen', bigger: 's9:bigger',
  need10: 's10:need', chips10: 's10:chips', follow: 's10:follow', okay: 's10:okay',
  step11: 's11:step', happened: 's11:happened', person: 's11:person', price11: 's11:price', stays: 's11:stays', leaves: 's11:leaves', apple11: 's11:apple', today: 's11:today',
}
type Key = keyof typeof K

// # three tiny AI apps on the screen (chat, picture, robot), fed by the chip's beams
const AppTile: React.FC<{ x: number; y: number; k: number; o: number }> = ({ x, y, k, o }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * o})`} opacity={o}>
    <rect x={-56} y={-56} width={112} height={112} rx={24} fill={['#2F6BFF', '#FF7A3A', '#9B5BFF'][k]} stroke={INK} strokeWidth={5} />
    {k === 0 && <g><path d="M-30 -22 h60 a10 10 0 0 1 10 10 v26 a10 10 0 0 1 -10 10 h-34 l-18 14 v-14 h-8 a10 10 0 0 1 -10 -10 v-26 a10 10 0 0 1 10 -10 Z" fill={WHITE} /><circle cx={-14} cy={0} r={5} fill={INK} /><circle cx={2} cy={0} r={5} fill={INK} /><circle cx={18} cy={0} r={5} fill={INK} /></g>}
    {k === 1 && <g><rect x={-34} y={-28} width={68} height={56} rx={6} fill={WHITE} /><path d="M-28 22 L-6 -4 L8 10 L18 0 L30 22 Z" fill="#2E9E6A" /><circle cx={14} cy={-12} r={8} fill={GOLD} /></g>}
    {k === 2 && <g><rect x={-30} y={-22} width={60} height={48} rx={12} fill={WHITE} /><circle cx={-12} cy={0} r={7} fill={INK} /><circle cx={12} cy={0} r={7} fill={INK} /><path d="M0 -22 L0 -36" stroke={WHITE} strokeWidth={5} /><circle cx={0} cy={-38} r={6} fill={GREEN} /></g>}
  </g>
)

// # your one Nvidia share: a cream certificate with a gold seal and a hanging price tag
const ShareCert: React.FC<{ x: number; y: number; s?: number; price: number; red: number; o?: number }> = ({ x, y, s = 1, price, red, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-6)`} opacity={o}>
    <rect x={-120} y={-150} width={240} height={170} rx={10} fill={CREAM} stroke={INK} strokeWidth={6} />
    <rect x={-106} y={-136} width={212} height={142} rx={6} fill="none" stroke={GOLD} strokeWidth={4} />
    <Label x={0} y={-92} text="1 SHARE" size={44} font="Bebas Neue" color={INK} />
    <Label x={0} y={-52} text="NVIDIA" size={34} font="Bebas Neue" color="#3E9A1E" />
    <circle cx={70} cy={-14} r={20} fill={GOLD} stroke={INK} strokeWidth={4} />
    <path d="M100 20 L120 70" stroke={INK} strokeWidth={4} />
    <g transform="translate(130 110) rotate(8)">
      <rect x={-70} y={-36} width={140} height={72} rx={12} fill={red > 0.5 ? RED : '#2E9E6A'} stroke={INK} strokeWidth={5} />
      <circle cx={-48} cy={0} r={8} fill={CREAM} stroke={INK} strokeWidth={3} />
      <Label x={14} y={16} text={`$${Math.round(price)}`} size={48} font="Bebas Neue" color={WHITE} />
    </g>
  </g>
)

const Hook: React.FC<PieceProps> = ({ f, c, from }) => {
  const q = Object.fromEntries(Object.entries(K).map(([k, v]) => [k, c(v)])) as Record<Key, number>
  const AB = q.imagine - 8, BC = q.strange - 8, CD = q.need10 - 8
  const A = win(f, from - 10, AB), B = win(f, AB - 8, BC), Cc = win(f, BC - 8, CD), D = on(f, CD - 8, 10)

  // # A: the keynote → gone
  const raise = on(f, q.holding, 18), flicker = f > q.last3 && f < q.gone ? 0.5 + 0.5 * Math.sin(f * 1.7) : 1
  const glitch = win(f, q.gone - 10, q.gone + 8, 4), dead = on(f, q.gone + 4, 6)
  const year = Math.round(lerp(1993, 2026, span(f, q.thirty, q.jensen2 + 10)))
  const spotX = lerp(1545, 960, on(f, q.gone, 20)), spotY = lerp(880, 990, on(f, q.gone, 20))

  // # B: your share and the price board
  const fall = span(f, q.friday, q.one63 + 6)
  const price = lerp(239, 163, fall)
  const you: Beat[] = [[AB, 'walkA', 'smiling', 'walkB', 10], [q.share4, 'present', 'smiling'], [q.high, 'present', 'smiling'], [q.friday, 'present', 'worried'], [q.one63, 'shock', 'shocked'],
    [q.thinking6, 'think', 'thinking'], [q.finished, 'despair', 'worried']]
  const youX = lerp(-120, 330, on(f, AB, 40)), youY = 1000, youS = 0.82
  const hp = hand(f, you, youX, youY, youS)
  const close = lerp(0, 0.38, on(f, q.finished, 24)) * (1 - on(f, BC, 20))

  // # C: the two apples
  const rise1 = on(f, q.apple7, 16), rise2 = on(f, q.twice, 16)
  const rot = on(f, q.ninety, 30), grow = on(f, q.fourteen, 30)

  // # D: relax + the programme
  const me: Beat[] = [[CD, 'relax', 'smiling'], [q.chips10, 'shrug', 'smiling'], [q.okay, 'thumbsUp', 'smiling'], [q.step11, 'walkA', 'smiling', 'walkB', 10]]
  const meX = lerp(420, -260, on(f, q.step11, 40)) // # you step aside: the five acts take the stage
  const lit = [q.happened, q.person, q.stays, q.leaves, q.apple11].map((a) => on(f, a, 8))

  // # owner 2026-11-16: no zoom in / zoom out — the camera stays still; the drawing itself moves

  return (
    <g>
      <g>
        <Hall id="jx-hook" f={f} lights={A > 0.01 ? flicker * lerp(1, 0.75, dead) : 1} close={close} warm={A > 0.01 ? 1 : 0.8} screenGlow={A > 0.01 ? 1 - dead : 0.3} />

        {/* # A) the keynote, then gone */}
        {A > 0.001 && <g opacity={A}>
          <Screen id="jx-hs1" f={f} glitch={glitch} off={dead}>
            <rect x={500} y={190} width={920} height={500} fill="#0D2418" />
            <ellipse cx={960} cy={480} rx={420} ry={260} fill={GREEN} opacity={0.12} />
            <JensenLive f={f} x={960} y={620} s={0.6} raise={raise} mood={f > q.last3 ? 'calm' : 'smiling'} />
            <g opacity={on(f, q.thirty, 8)}>
              <rect x={540} y={600} width={420} height={70} rx={10} fill="#000" opacity={0.6} />
              <text x={560} y={652} fill={GOLD} style={TXT(50, 2)}>{`1993 → ${year}`}</text>
            </g>
            {[0, 1, 2].map((k) => { const at = q.ai2 + k * 4, ty = 300 + k * 140
              return <g key={k}>
                <path d={`M1158 456 L1340 ${ty}`} stroke={GREEN} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-f * 2} opacity={on(f, at, 8)} />
                <AppTile x={1340} y={ty} k={k} o={on(f, at, 8)} />
              </g> })}
          </Screen>
          <Spot id="jx-hsp" f={f} x={spotX} y={spotY} o={flicker} />
          <Presenter f={f} x={1545} y={880} s={0.95} raise={raise} o={1 - on(f, q.gone, 6)} />
          <Stool x={960} y={975} s={0.9} glow={on(f, q.gone + 6, 14)} />
          <Crowd f={f} flash={win(f, q.chip1, q.years + 20, 6)} o={1 - on(f, q.gone, 20)} />
        </g>}

        {/* # B) your share, the price board, finished? */}
        {B > 0.001 && <g opacity={B}>
          <Screen id="jx-hs2" f={f} off={Math.max(1 - on(f, q.share4, 12), 0.75 * on(f, q.finished, 14))}>
            <rect x={500} y={190} width={920} height={500} fill="#0B0E14" />
            <text x={540} y={258} fill={WHITE} style={TXT(46, 3)}>NVIDIA · ONE SHARE</text>
            {[330, 430, 530, 630].map((y) => <path key={y} d={`M540 ${y} L1380 ${y}`} stroke="#FFFFFF" strokeOpacity={0.08} strokeWidth={2} />)}
            <path d={`M640 330 L${lerp(640, 1260, fall)} ${lerp(330, 600, fall)}`} stroke={RED} strokeWidth={10} strokeLinecap="round" />
            <g opacity={on(f, q.october, 8)} transform={`translate(640 330) scale(${pop(f, q.october)})`}><circle r={18} fill={GREEN} stroke={INK} strokeWidth={4} />
              <text x={30} y={-24} fill={GREEN} style={TXT(48, 2)}>OCT HIGH · $239</text></g>
            <g opacity={on(f, q.one63 - 4, 8)} transform={`translate(1260 600) scale(${pop(f, q.one63 - 4)})`}><circle r={18} fill={RED} stroke={INK} strokeWidth={4} />
              <text x={0} y={70} textAnchor="middle" fill={RED} style={TXT(48, 2)}>FRIDAY · $163</text></g>
          </Screen>
          <Spot id="jx-hsp2" f={f} x={960} y={990} o={0.9} />
          <Stool x={960} y={975} s={0.9} glow={on(f, q.finished, 10)} />
          <Person f={f} who="investorF" beats={you} x={youX} y={youY} s={youS} />
          <ShareCert x={hp.x + 30} y={hp.y + 40} s={0.62} price={price} red={fall} o={on(f, q.share4 - 4, 6)} />
        </g>}

        {/* # C) two apples */}
        {Cc > 0.001 && <g opacity={Cc}>
          <Screen id="jx-hs3" f={f} off={0.6}><Chip x={960} y={440} s={1.2} glow={0.6 + 0.2 * Math.sin(f / 10)} /></Screen>
          <Spot id="jx-hsp3a" f={f} x={560} o={rise1} w={200} />
          <Spot id="jx-hsp3b" f={f} x={1360} o={rise2} w={200} />
          <Stool x={960} y={975} s={0.85} glow={0.6} />
          <g transform={`translate(0 ${lerp(320, 0, rise1)})`}>
            <Plinth x={560} y={900} t="1985" sub={rot > 0.3 ? '90 DAYS FROM BROKE' : 'JOBS LEAVES'} col={rot > 0.3 ? RED : GOLD} />
            <AppleFruit x={560} y={560} s={lerp(1, 0.78, rot)} rot={rot} />
          </g>
          <g transform={`translate(0 ${lerp(320, 0, rise2)})`}>
            <Plinth x={1360} y={900} t="2011" sub={grow > 0.3 ? '×14 BIGGER' : 'JOBS STEPS DOWN'} col={grow > 0.3 ? GREEN : GOLD} />
            <AppleFruit x={1360} y={lerp(560, 500, grow)} s={lerp(1, 1.45, grow)} gold={grow} />
          </g>
        </g>}

        {/* # D) no expertise needed; tonight's programme */}
        {D > 0.001 && <g opacity={D}>
          <Screen id="jx-hs4" f={f} off={lerp(0.4, 1, on(f, q.chips10, 12))}><Chip x={960} y={440} s={1.2} glow={0.6} /></Screen>
          <Spot id="jx-hsp4" f={f} x={420} o={0.9} />
          <Person f={f} who="investorF" beats={me} x={meX} y={1000} s={0.82} />
          {/* # the five acts rise through stage traps, each lit by its own spotlight as it is named */}
          {[0, 1, 2, 3, 4].map((k) => { const x = 400 + k * 280, up = on(f, q.step11 + k * 3, 16), l = lit[k]
            return <g key={k}>
              <Spot id={`jx-act${k}`} f={f} x={x} y={950} w={150} o={0.25 + 0.75 * l} />
              <g transform={`translate(0 ${lerp(300, 0, up)}) translate(${x} 1010) scale(0.84) translate(${-x} -1010)`}>
                <Riser x={x} y={1010} n={k + 1} t={['WHAT HAPPENED', 'ONE PERSON', 'WHAT STAYS', 'WHAT LEAVES', 'WHICH APPLE?'][k]} lit={l} />
                <g opacity={0.45 + 0.55 * l} transform={`translate(0 ${-14 * pop(f, [q.happened, q.person, q.stays, q.leaves, q.apple11][k])})`}>
                  {k === 0 && <Paper x={x} y={730} s={0.95} r={-5 + 3 * Math.sin(f / 30)} />}
                  {k === 1 && <SeeSaw x={x} y={884} tilt={l} s={0.85} />}
                  {k === 2 && <Chip x={x} y={760} s={0.9} glow={l} />}
                  {k === 3 && <JacketStand x={x} y={884} leave={on(f, q.leaves + 6, 24)} s={0.95} />}
                  {k === 4 && <g><AppleFruit x={x - 72} y={800} s={0.5} rot={1} /><AppleFruit x={x + 72} y={790} s={0.62} gold={1} /><text x={x} y={680} textAnchor="middle" fill={GOLD} style={TXT(90)}>?</text></g>}
                </g>
              </g>
            </g> })}
        </g>}
      </g>
      <SignPanel />
      <Headline f={f} y={124} lines={[[q.seen, 'YOU’VE SEEN HIM', WHITE, 96], [q.years, '33 YEARS IN CHARGE', WHITE, 96], [q.gone, 'THEN… GONE', RED, 120],
        [q.imagine, 'IMAGINE ONE SHARE', WHITE, 96], [q.friday, '$239 → $163', RED, 112], [q.finished, 'IS NVIDIA FINISHED?', WHITE, 104],
        [q.twice, 'APPLE: TWICE', WHITE, 104], [q.ninety, '1985: 90 DAYS FROM BROKE', RED, 92], [q.fourteen, '2011: 14× BIGGER', GREEN, 104],
        [q.need10, 'NO CHIP KNOWLEDGE NEEDED', WHITE, 92], [q.step11, 'STEP BY STEP', GOLD, 104]]} />
    </g>
  )
}

export const JX_HOOK = makePiece('jx-hook', 'Hook in a grand keynote theatre (plum hall, red velvet curtains, gold spotlights, giant LED screen): Jensen Huang (approved caricature) fills the screen in his leather jacket lifting a glowing green chip while his backlit silhouette on stage does the same and phones flash in the audience; 1993 → 2026 counts up and the chip beams into three AI app tiles; the lights flicker, the screen tears to static and dies, the silhouette vanishes and the spotlight swings to one empty stool; you walk on with a one-share certificate whose tag counts $239 → $163 as the screen draws OCT HIGH $239 → FRIDAY $163 in red; the curtains start to close (IS NVIDIA FINISHED?); two plinths rise with two drawn apples, 1985 shrivels (90 DAYS FROM BROKE) and 2011 swells gold (×14 BIGGER) around Nvidia\'s faint chip; you relax and you step aside and five acts rise through stage traps on numbered risers, each spotlit as named: a BREAKING newspaper, a see-saw where one person flings up a price tag, the glowing chip, the leather jacket lifting off its stand, and the two apples with a question mark.', {
  mood: 'dark', Component: Hook, beats: Object.values(K),
  sfx: [['s1:chip', 'pop', 0.2], ['s3:gone', 'thud', 0.3], ['s5:sixtythree', 'impact', 0.22], ['s6:finished', 'whoosh', 0.18], ['s8:ninety', 'thud', 0.18], ['s9:fourteen', 'ding', 0.2], ['s11:step', 'whoosh', 0.18]] })
