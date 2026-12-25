// ---------------------------------------------------------------- s1–s11: the hook
// A) s1–s3  VISUAL HOOK: a bright room, a big glowing phone; on "paid" a burst of gold coins streams out of the phone
//           and flies off through the window toward the walled garden; then the storage, music, app-store and game
//           tiles light one by one as named, each sending its own coin.
// B) s4–s5  the walled garden: a mountain of gold rises behind the gate ($132 billion of profit); a day page tears
//           off and a $362 million stack lands beside it (every single day).
// C) s6–s8  you think "it sells iPhones": two gold heaps, the iPhone heap bigger (more than half); then the phone is
//           handed over (one sale, one coin) and keeps dripping coins into a jar long after (the best money comes after).
// D) s9–s11 the four stops of the video along the garden path light as named: the phone on a plinth, the wall, the
//           tollbooth at the gate, the coin fountain under a crescent moon; then two equal stacks: DAY 1 vs AFTER.
import React from 'react'
import { lerp, on, span, easeInOut, easeOut } from '../kit'
import { makePiece, type PieceProps } from '../registry'
import { Headline, Person } from '../aimoney/common'
import { A, ADefs, AGrain, AppTile, Coin, DayPage, FlyCoin, Fountain, Garden, GoldHeap, Phone, Room, Shade, Tag, Tick, Tollbooth, cues, fadeIn, pop, scene, win } from './kit'

const K = {
  paid1: 's1:paid', apple1: 's1:apple', month1: 's1:month',
  probably2: 's2:probably', single2: 's2:single', store2: 's2:store',
  storage3: 's3:storage', photos3: 's3:photos', song3: 's3:song', app3: 's3:app', game3: 's3:game', kid3: 's3:kid', tapped3: 's3:tapped',
  year4: 's4:year', made4: 's4:made', thirtytwo4: 's4:thirtytwo', billion4: 's4:billion', profit4: 's4:profit',
  sixtytwo5: 's5:sixtytwo', million5: 's5:million', every5: 's5:every', day5: 's5:day',
  thinking6: 's6:thinking', easy6: 's6:easy', iphones6: 's6:iphones',
  half7: 's7:half', iphones7: 's7:iphones',
  strange8: 's8:strange', best8: 's8:best', money8: 's8:money', after8: 's8:after', bought8: 's8:bought',
  okay9: 's9:okay',
  four10: 's10:four', phone10: 's10:phone#2', walls10: 's10:walls', tollbooths10: 's10:tollbooths', sleep10: 's10:sleep',
  end11: 's11:end', pocket11: 's11:pocket', after11: 's11:after', day11: 's11:day',
}

const HookPiece: React.FC<PieceProps> = ({ f, c }) => {
  const t = cues(c, K)
  const AB = t.year4 - 6, BC = t.thinking6 - 6, CD = t.okay9 - 6
  const Sa = scene(f, -20, AB), Sb = scene(f, AB, BC), Sc = scene(f, BC, CD), Sd = fadeIn(f, CD)
  const burst = (k: number) => span(f, t.paid1 - 2 + k * 2, t.paid1 + 22 + k * 2)
  const tile = (a: number) => win(f, a - 2, a + 22)
  // # C: the phone slides from the shop counter into your hand, then drips coins into the jar
  const hand = easeInOut(span(f, t.bought8 - 18, t.bought8 + 4))
  const drip = f > t.after8 ? ((f - t.after8) / 14) % 1 : 0
  return (
    <g>
      <ADefs />
      {Sa > 0 && <g opacity={Sa}>
        <Room f={f} />
        <Phone x={980} y={540} s={0.95} r={-4} glow={on(f, t.paid1 - 4, 8) * 0.8}>
          <AppTile x={-62} y={-150} hue={A.blue} glyph="cloud" lit={Math.max(tile(t.storage3), tile(t.photos3))} />
          <AppTile x={62} y={-150} hue={A.rose} glyph="note" lit={tile(t.song3)} />
          <AppTile x={-62} y={-20} hue="#3DA7F0" glyph="store" lit={tile(t.app3)} />
          <AppTile x={62} y={-20} hue={A.green} glyph="pad" lit={Math.max(tile(t.game3), tile(t.tapped3))} />
        </Phone>
        {Array.from({ length: 18 }, (_, k) => <FlyCoin key={k} a={[980 + ((k % 3) - 1) * 50, 400]} b={[1300 + ((k * 53) % 420), 440 + ((k * 37) % 220)]} t={burst(k * 0.6)} lift={110 + (k % 4) * 25} r={30 + (k % 3) * 6} />)}
        {[[t.photos3, -62, -150], [t.song3, 62, -150], [t.app3, -62, -20], [t.game3, 62, -20]].map(([a, dx, dy], k) => <FlyCoin key={k} a={[980 + Number(dx), 540 + Number(dy)]} b={[1500, 460]} t={span(f, Number(a), Number(a) + 20)} r={22} label={k === 3 ? '$1' : '$'} />)}
        <Person f={f} who="hero" beats={[[0, 'phone', 'smiling'], [t.paid1, 'phone', 'shocked'], [t.probably2, 'shrug', 'thinking'], [t.storage3, 'point', 'smiling'], [t.kid3, 'facepalm', 'smiling']]} x={400} y={1040} s={0.92} />
      </g>}
      {Sb > 0 && <g opacity={Sb}>
        <Garden f={f} />
        <GoldHeap x={960} y={760} k={easeOut(span(f, t.made4, t.profit4 + 10))} w={720} />
        <DayPage x={330} y={560} s={0.95} o={on(f, t.sixtytwo5 - 6, 8)} tear={span(f, t.day5, t.day5 + 16)} label="1 DAY" />
        <g transform={`translate(330 ${lerp(640, 905, easeOut(span(f, t.million5, t.every5 + 4)))})`} opacity={on(f, t.million5, 6)}>
          <Shade x={0} y={0} w={180} />{Array.from({ length: 5 }, (_, k) => <g key={k} transform={`translate(0 ${-k * 18})`}><ellipse rx={70} ry={20} fill={A.goldD} /><rect x={-70} y={-12} width={140} height={12} fill={A.goldD} /><ellipse cy={-12} rx={70} ry={20} fill="url(#ap-gold)" /></g>)}
        </g>
        <Tag x={330} y={800} dx={210} dy={-40} text="$362 MILLION A DAY" color={A.white} size={40} o={on(f, t.every5, 8)} />
      </g>}
      {Sc > 0 && <g opacity={Sc}>
        <Room f={f} />
        {/* # two heaps: iPhone sales (bigger) and everything else */}
        <g opacity={on(f, t.half7 - 6, 8) * (1 - on(f, t.strange8, 8))}>
          <GoldHeap x={860} y={905} k={1} w={640} />
          <Phone x={860} y={640} s={0.28} />
          <GoldHeap x={1460} y={905} k={0.85} w={520} />
          <Tag x={860} y={560} dy={-60} text="IPHONES: MORE THAN HALF" color={A.white} size={38} o={on(f, t.iphones7, 8)} />
        </g>
        {/* # sold once... and then it keeps paying */}
        <g opacity={on(f, t.strange8, 8)}>
          <g transform="translate(1500 905)"><Shade x={0} y={0} w={440} /><rect x={-210} y={-160} width={420} height={160} rx={14} fill="#FFFFFF" stroke="#D8DEE6" strokeWidth={4} /><rect x={-210} y={-170} width={420} height={24} rx={10} fill="#E3E8EE" /></g>
          <Phone x={lerp(1500, 640, hand)} y={lerp(640, 760, hand)} s={0.32} r={lerp(0, -10, hand)} />
          <Coin x={1500} y={lerp(640, 720, span(f, t.bought8 - 4, t.bought8 + 8))} r={30} o={win(f, t.best8, t.bought8 + 14)} />
          {f > t.after8 && <Coin x={640} y={lerp(860, 930, drip)} r={20} o={1 - drip} />}
          <g transform="translate(640 1040)" opacity={on(f, t.after8, 8)}><Shade x={0} y={0} w={180} /><path d="M-70 -120 H70 V-10 Q70 0 60 0 H-60 Q-70 0 -70 -10 Z" fill="#EAF4FF" opacity={0.6} stroke="#B9CFE6" strokeWidth={4} /><rect x={-60} y={-14 - 80 * span(f, t.after8, t.after8 + 80)} width={120} height={80 * span(f, t.after8, t.after8 + 80)} fill="url(#ap-gold)" /></g>
          <Tag x={700} y={930} dx={260} dy={-60} text="AFTER YOU BUY IT" color={A.white} size={38} o={on(f, t.after8 + 6, 8)} />
        </g>
        <Person f={f} who="hero" beats={[[0, 'think', 'thinking'], [t.easy6, 'confident', 'smug'], [t.iphones6, 'point', 'smiling'], [t.strange8, 'scratchHead', 'thinking'], [t.bought8, 'receive', 'smiling'], [t.after8, 'shock', 'shocked']]} x={lerp(330, 380, on(f, t.strange8, 12))} y={1040} s={0.9} />
      </g>}
      {Sd > 0 && <g opacity={Sd}>
        <Garden f={f} />
        {/* # the four stops of the video, left to right on the lawn */}
        <g opacity={on(f, t.phone10 - 2, 8) * (1 - on(f, t.end11, 8))}><g transform="translate(280 905)"><Shade x={0} y={0} w={220} /><rect x={-80} y={-110} width={160} height={110} rx={10} fill={A.stone} stroke={A.stoneDD} strokeWidth={4} /></g><Phone x={280} y={680} s={0.3} glow={win(f, t.phone10, t.walls10 + 4) * 0.8} /></g>
        <rect x={0} y={526} width={1920} height={234} fill="#FFF6D6" opacity={win(f, t.walls10 - 2, t.tollbooths10 + 2) * 0.45} />
        <Tollbooth x={1220} y={905} s={0.85} up={on(f, t.tollbooths10 + 6, 12)} lit={win(f, t.tollbooths10, t.sleep10)} o={on(f, t.tollbooths10 - 4, 8) * (1 - on(f, t.end11, 8))} />
        <Fountain x={1650} y={980} s={0.75} rate={on(f, t.sleep10, 8)} f={f} o={on(f, t.sleep10 - 4, 8) * (1 - on(f, t.end11, 8))} />
        <g opacity={on(f, t.sleep10, 10) * (1 - on(f, t.end11, 8))} transform="translate(1650 660)"><circle r={36} fill="#FFF4D6" /><circle cx={16} cy={-10} r={32} fill={A.sky} /></g>
        {/* # the promise: two equal stacks — the day you buy it vs everything after */}
        <g opacity={on(f, t.end11, 8)}>
          {[0, 1].map((k) => <g key={k} transform={`translate(${700 + k * 520} 1000)`}><Shade x={0} y={0} w={170} />{Array.from({ length: k ? 7 : 8 }, (_, j) => <g key={j} transform={`translate(0 ${-j * 18})`} opacity={on(f, (k ? t.after11 : t.day11) - 30 + j * 2, 6)}><ellipse rx={64} ry={18} fill={A.goldD} /><rect x={-64} y={-12} width={128} height={12} fill={A.goldD} /><ellipse cy={-12} rx={64} ry={18} fill="url(#ap-gold)" /></g>)}</g>)}
          <Tag x={700} y={850} dx={0} dy={-90} text="THE DAY YOU BUY IT" color={A.white} size={34} o={on(f, t.day11, 8)} />
          <Tag x={1220} y={870} dx={0} dy={-90} text="AFTER YOU BUY IT" color={A.white} size={34} o={on(f, t.after11, 8)} />
        </g>
      </g>}
      <Headline f={f} lines={[[t.paid1, 'YOU PAID APPLE', A.ink, 110], [t.thirtytwo4, '$132 BILLION OF PROFIT', A.ink, 100], [t.sixtytwo5, '$362 MILLION A DAY', A.ink, 104], [t.thinking6, 'IT SELLS IPHONES…', A.ink, 104], [t.strange8, '…BUT THE BEST MONEY COMES AFTER', A.ink, 88], [t.four10, 'FOUR WAYS', A.ink, 110], [t.end11, 'ALMOST AS MUCH, AFTER', A.ink, 104]]} />
      <AGrain />
    </g>
  )
}
export const AP_HOOK = makePiece('ap-hook', 'Hook: a big glowing phone in a bright room; on "paid" a burst of gold coins streams out of it toward the window as you look shocked, then the storage, music, app store and game tiles light one by one, each sending a coin; in the walled garden a mountain of gold rises behind the gate (about $132 billion profit) and a day page tears off as a $362 million stack lands; two gold heaps show iPhones as more than half; then the phone slides from a counter into your hand (one coin) and keeps dripping coins into a jar long after; finally the four stops light along the garden path (phone on a plinth, the wall, the tollbooth at the gate, the coin fountain under a moon) and two near-equal stacks: the day you buy it vs after', {
  mood: 'light', Component: HookPiece, beats: Object.values(K),
  sfx: [['s1:paid', 'whoosh', 0.08], ['s3:photos', 'pop', 0.06], ['s3:song', 'pop', 0.06], ['s3:app', 'pop', 0.06], ['s3:game', 'pop', 0.06], ['s4:billion', 'cash', 0.07], ['s5:day', 'swish', 0.06], ['s10:tollbooths', 'tick', 0.06]] })
