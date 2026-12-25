// ============================================================
// FDX part b — Federal Reserve alive redraw, s22–s38.
// fdr-pull (s22–s25): the two jobs pull against each other; fight inflation → borrowing dearer → can cost jobs;
//   protect jobs → borrowing cheaper → can push prices up; September: economy solid, inflation still too high → raised.
// fdr-funds (s26–s28): how a committee actually raises a rate: the federal funds rate = what banks charge each other
//   overnight; surprise: the Fed doesn't order it, it steers it, step by step.
// fdr-floor (s29–s33): step 1 banks keep an account at the Fed (reserves) to pay each other; step 2 the Fed pays
//   3.9% on it; $100 million for one night earns a bit over $10,000; step 3 nobody lends overnight below 3.9% → floor.
// fdr-ceiling (s34–s38): step 4 borrow from the Fed overnight at 4% → ceiling; the rate lands inside the target
//   3.75–4%; no bank told what to charge, every other choice is worse; higher rates = lift floor + ceiling together
//   (September); banks pay more for money → that's where you come in.
// ============================================================
import React from 'react'
import { makePiece, type PieceProps } from '../registry'
import {
  act, Cast, cut, W, H, INK, C, BB, P, pop, on, WGrade, Grad, Flash, Coin, CoinStack, Bill, Sparkle, Burst,
  Calendar, Board, Lamp, Window, Mini, MINI_C, MINI_SKIN, MINI_HAIR, lerp, span, clamp01,
} from '../bbw/kit'
import { Tag } from '../msx/a'
import { q_, FG, FG2, MARB, BRASS, RUST, FedHall, Dial } from './a'

// # a small bank building with its own name
const BankB: React.FC<{ x: number; y: number; s?: number; n: string; col?: string; lit?: boolean }> = ({ x, y, s = 1, n, col = '#E8E0D0', lit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-260} width={300} height={260} fill={col} stroke={INK} strokeWidth={5} />
    <path d="M-175 -260 L0 -350 L175 -260 Z" fill="#D8CDB8" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-120 + k * 66} y={-200} width={36} height={200} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}
    {lit && [0, 1].map((k) => <rect key={k} x={-96 + k * 132} y={-150} width={60} height={50} fill="#FFE08A" />)}
    <text y={-280} textAnchor="middle" style={BB(30)} fill={INK}>{n}</text>
  </g>
)
// # the "corridor": a floor beam and a ceiling beam with a rate ball between them; y scale 3.5%..4.5%
const RY = (v: number) => 860 - (v - 3.4) * 560
const Beam: React.FC<{ v: number; t: string; col: string; x0?: number; x1?: number }> = ({ v, t, col, x0 = 300, x1 = 1500 }) => (
  <g><rect x={x0} y={RY(v) - 16} width={x1 - x0} height={32} rx={8} fill={col} stroke={INK} strokeWidth={4} /><text x={x1 + 20} y={RY(v) + 12} style={BB(36)} fill={INK}>{t}</text></g>
)

// ------------------------------------------------------------ fdr-pull (s22–s25)
const KU = {
  s22: 's22', tricky: 's22:tricky', part: 's22:part', two: 's22:two', jobs: 's22:jobs', pull: 's22:pull', against: 's22:against', other: 's22:other',
  s23: 's23', fight: 's23:fight', high: 's23:high', inflation: 's23:inflation', makes: 's23:makes', borrowing: 's23:borrowing', expensive: 's23:expensive', cost: 's23:cost', jobs23: 's23:jobs',
  s24: 's24', protect: 's24:protect', cheaper: 's24:cheaper', push: 's24:push', prices: 's24:prices', up: 's24:up',
  s25: 's25', exactly: 's25:exactly', september: 's25:september', economy: 's25:economy', solid: 's25:solid', inflation25: 's25:inflation', still: 's25:still', too: 's25:too', raised: 's25:raised', rates: 's25:rates',
}
const Pull: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KU)
  const shot = cut(f, [[0, 'tug'], [q.s23 - 4, 'fight'], [q.s24 - 4, 'protect'], [q.s25 - 4, 'sept']] as [number, string][])
  const FL = 960
  // # lever + two gauges used by fight/protect: a borrowing lever, a JOBS meter and a PRICES balloon
  const Machine: React.FC<{ lev: number }> = ({ lev }) => <g>
    <g transform="translate(300 760)"><rect x={-90} y={0} width={180} height={80} rx={12} fill="#5A6878" stroke={INK} strokeWidth={5} /><g transform={`rotate(${lev * 40})`}><rect x={-12} y={-260} width={24} height={260} fill="#C8CCD4" stroke={INK} strokeWidth={3} /><circle cy={-270} r={44} fill={RUST} stroke={INK} strokeWidth={5} /></g><text y={130} textAnchor="middle" style={BB(32)} fill={INK}>COST OF BORROWING</text></g>
    <g transform={`translate(1000 ${560 - lev * 60})`}><circle r={150 - lev * 70} fill="#F49A8A" stroke={INK} strokeWidth={5} /><path d={`M0 ${150 - lev * 70} V${360 + lev * 60}`} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" style={BB(40)} fill={INK}>PRICES</text></g>
  </g>
  return (
    <g>
      {shot === 'tug' && (() => {
        // # tug-of-war on a marble floor: JOBS team vs STEADY PRICES team, rope knot = the rate dial wobbling between them
        const k = Math.sin(f / 9) * 40
        return <g>
          <Grad id="fu-t" top="#DDE7E0" bottom="#F6F2E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          <path d={`M180 ${FL - 150} H1740`} stroke="#B8905A" strokeWidth={16} />
          {['worker', 'roomie', 'guest'].map((w, i) => <Cast key={w} who={w} pose={act(f, [[q.s22, 'pull', 'worried']])} at={P(260 + i * 150 + k, FL + 60, 0.6)} f={f + i * 5} seed={i + 2} flip />)}
          {['buyer', 'investorF', 'owner'].map((w, i) => <Cast key={w} who={w} pose={act(f, [[q.s22, 'pull', 'worried']])} at={P(1380 + i * 150 + k, FL + 60, 0.6)} f={f + i * 5} seed={i + 5} />)}
          <Dial x={960 + k} y={FL - 150} s={0.5} v={3.6 + Math.sin(f / 9) * 0.3} label="" />
          <Tag x={420} y={260} t="JOBS" s={0.9} fill="#D8F0E4" o={0.4 + 0.6 * on(f, q.two, 8)} />
          <Tag x={1530} y={260} t="STEADY PRICES" s={0.9} fill="#FFE8A8" o={0.4 + 0.6 * on(f, q.jobs, 8)} />
          <Tag x={960} y={110} t="THE TWO JOBS PULL AGAINST EACH OTHER" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.pull, 8)} />
        </g>
      })()}
      {shot === 'fight' && (() => {
        // # lever UP: borrowing dearer → the prices balloon shrinks, but a worker's chair gets pulled away
        const t = on(f, q.expensive, 16)
        return <g>
          <rect width={W} height={H} fill="#F6F0E4" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8B898" />
          <Machine lev={-t} />
          <g transform={`translate(1500 ${FL})`}><rect x={-60} y={-160} width={120} height={20} fill="#8A5A34" transform={`translate(${on(f, q.cost, 14) * 260} 0)`} /><Cast who="worker" pose={act(f, [[q.s23, 'typeSit', 'neutral'], [q.cost, 'shock', 'worried']])} at={P(0, 70, 0.8)} f={f} seed={2} /></g>
          <Tag x={960} y={110} t="FIGHT INFLATION → BORROWING COSTS MORE" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.fight, 8)} />
          <Tag x={1500} y={300} t="…WHICH CAN COST JOBS" s={0.55} fill="#FFD0C8" o={on(f, q.cost, 8)} />
        </g>
      })()}
      {shot === 'protect' && (() => {
        // # lever DOWN: borrowing cheaper → hiring sign pops up, but the prices balloon swells
        const t = on(f, q.cheaper, 16)
        return <g>
          <rect width={W} height={H} fill="#EEF6F0" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#B8C8BC" />
          <Machine lev={t} />
          <g transform={`translate(1500 ${FL})`}><g transform={`translate(0 ${-480}) scale(${pop(f, q.protect)})`}><rect x={-150} y={-50} width={300} height={100} rx={12} fill={FG} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" style={BB(50)} fill="#FFF4D0">HIRING!</text></g><Cast who="worker" pose={act(f, [[q.s24, 'idle', 'neutral'], [q.protect, 'celebrate', 'smiling']])} at={P(0, 70, 0.8)} f={f} seed={2} /></g>
          <Tag x={960} y={110} t="PROTECT JOBS → BORROWING GETS CHEAPER" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.protect, 8)} />
          <Tag x={1000} y={300} t="…WHICH CAN PUSH PRICES UP" s={0.55} fill="#FFD0C8" o={on(f, q.push, 8)} />
        </g>
      })()}
      {shot === 'sept' && (() => {
        // # a September report card on the committee table: ECONOMY SOLID ✓ · INFLATION TOO HIGH ✗ → stamp RAISED
        return <g>
          <Grad id="fu-s" top="#24443A" bottom="#3E6457" />
          <Calendar x={220} y={190} top="IN" big="SEPT" c={RUST} s={0.8} />
          <g transform="translate(860 520) rotate(-2)"><rect x={-420} y={-320} width={840} height={640} fill="#FFFDF4" stroke={INK} strokeWidth={6} /><text y={-240} textAnchor="middle" style={BB(44)} fill={FG}>FED STATEMENT</text>
            {[['ECONOMY: SOLID', q.solid, true], ['INFLATION: STILL TOO HIGH', q.inflation25, false]].map(([t, at, ok], k) => <g key={t as string} transform={`translate(-340 ${-120 + k * 130})`} opacity={0.35 + 0.65 * on(f, at as number, 8)}><rect x={0} y={-40} width={80} height={80} rx={10} fill={ok ? '#D8F0E4' : '#FFD8D0'} stroke={INK} strokeWidth={4} /><text x={40} y={22} textAnchor="middle" style={BB(60)} fill={ok ? FG : RUST}>{ok ? '✓' : '✗'}</text><text x={110} y={18} style={BB(48)} fill={INK}>{t as string}</text></g>)}
            <g transform={`translate(160 220) rotate(-10) scale(${pop(f, q.raised)})`}><rect x={-200} y={-60} width={400} height={120} rx={14} fill="none" stroke={RUST} strokeWidth={12} /><text y={28} textAnchor="middle" style={BB(80)} fill={RUST}>RAISED</text></g></g>
          <Dial x={1560} y={520} s={0.8} v={lerp(3.5, 3.75, on(f, q.raised, 16))} label="THE RATE" />
        </g>
      })()}
      <WGrade id="fu" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s23 - 4} /><Flash f={f} at={q.s24 - 4} /><Flash f={f} at={q.s25 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-funds (s26–s28)
const KF = {
  s26: 's26', how: 's26:how', committee: 's26:committee', washington: 's26:washington', actually: 's26:actually', raise: 's26:raise', rate: 's26:rate',
  s27: 's27', called: 's27:called', federal: 's27:federal', funds: 's27:funds', banks: 's27:banks', charge: 's27:charge', borrow: 's27:borrow', money: 's27:money', overnight: 's27:overnight',
  s28: 's28', surprise: 's28:surprise', order: 's28:order', steers: 's28:steers', step: 's28:step',
}
const Funds: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KF)
  const shot = cut(f, [[0, 'how'], [q.s27 - 4, 'night'], [q.s28 - 4, 'steer']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'how' && (() => {
        // # you in front of the Fed, looking at a huge rate lever on the roof — "HOW DO THEY ACTUALLY RAISE IT?"
        return <g>
          <Grad id="ff-h" top="#BFD8EE" bottom="#F4F0E6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          <FedHall x={1200} y={FL} s={1} />
          <g transform="translate(1200 410)"><rect x={-30} y={-200} width={60} height={200} fill="#8A94A8" stroke={INK} strokeWidth={4} transform={`rotate(${Math.sin(f / 12) * 15})`} /></g>
          <Cast who="hero" pose={act(f, [[q.s26, 'lookFar', 'neutral'], [q.actually, 'scratchHead', 'neutral']])} at={P(420, FL + 60, 0.9)} f={f} />
          <g transform={`translate(560 380) scale(${pop(f, q.how)})`}><circle r={70} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={30} textAnchor="middle" style={BB(90)} fill={RUST}>?</text></g>
          <Tag x={960} y={90} t="HOW DOES A COMMITTEE ACTUALLY RAISE A RATE?" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.committee, 8)} />
        </g>
      })()}
      {shot === 'night' && (() => {
        // # night: two banks; a money bag zips along a wire from BANK A to BANK B under the moon, with a % price tag
        const t = span(f, q.borrow, q.overnight + 20)
        return <g>
          <Grad id="ff-n" top="#101A34" bottom="#2A3A5A" />
          <circle cx={960} cy={180} r={70} fill="#F4EEC8" />{Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 137) % 1920} cy={(k * 71) % 400} r={2} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(f / 10 + k)} />)}
          <rect x={0} y={FL} width={W} height={H - FL} fill="#2A2E3A" />
          <BankB x={360} y={FL} n="BANK A" lit /><BankB x={1560} y={FL} n="BANK B" lit />
          <path d={`M520 560 Q960 ${640} 1400 560`} stroke="#8A94A8" strokeWidth={6} fill="none" />
          <g transform={`translate(${lerp(1400, 520, t)} ${600 - Math.sin(t * Math.PI) * -30})`}><path d="M-50 0 Q-60 -80 0 -90 Q60 -80 50 0 Z" fill="#C8A060" stroke={INK} strokeWidth={4} /><text y={-30} textAnchor="middle" style={BB(40)} fill={INK}>$</text><g transform="translate(70 -80) rotate(10)"><rect x={-40} y={-24} width={80} height={48} rx={6} fill="#FFE14A" stroke={INK} strokeWidth={3} /><text y={12} textAnchor="middle" style={BB(30)} fill={INK}>%</text></g></g>
          <Board x={960} y={880} w={760} h={110} c="#0B2219"><text x={0} y={36} textAnchor="middle" style={BB(56)} fill={BRASS}>FEDERAL FUNDS RATE</text></Board>
          <Tag x={960} y={360} t="WHAT BANKS CHARGE EACH OTHER — OVERNIGHT" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.charge, 8)} />
        </g>
      })()}
      {shot === 'steer' && (() => {
        // # a memo "ORDER: CHARGE X%" gets crossed out; instead a brass ship's wheel turns, nudging the rate ball
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          <g transform="translate(500 480) rotate(-4)"><rect x={-260} y={-180} width={520} height={360} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><text y={-90} textAnchor="middle" style={BB(40)} fill={INK}>MEMO TO ALL BANKS</text><text y={10} textAnchor="middle" style={BB(56)} fill={INK}>"CHARGE 3.8%"</text><path d="M-280 -200 L280 200" stroke={RUST} strokeWidth={16} opacity={on(f, q.order, 10)} /></g>
          <g transform={`translate(1320 520) rotate(${on(f, q.steers, 30) * 120 + Math.sin(f / 14) * 8})`}><circle r={200} fill="none" stroke="#7A4A2A" strokeWidth={30} /><circle r={50} fill={BRASS} stroke={INK} strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <g key={k} transform={`rotate(${k * 45})`}><rect x={-10} y={-280} width={20} height={230} fill="#7A4A2A" /><circle cy={-290} r={22} fill="#8A5A34" stroke={INK} strokeWidth={3} /></g>)}</g>
          <Tag x={1320} y={880} t="IT STEERS — STEP BY STEP" s={0.7} fill="#D8F0E4" o={0.4 + 0.6 * on(f, q.steers, 8)} />
          <Tag x={500} y={780} t="NO ORDERS" s={0.6} fill="#FFD0C8" o={on(f, q.order, 8)} />
        </g>
      })()}
      <WGrade id="ff" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s27 - 4} /><Flash f={f} at={q.s28 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-floor (s29–s33)
const KL = {
  s29: 's29', one: 's29:one', keep: 's29:keep', account: 's29:account', checking: 's29:checking', called: 's29:called', reserves: 's29:reserves', use: 's29:use', pay: 's29:pay',
  s30: 's30', two: 's30:two', pays: 's30:pays', interest: 's30:interest', right: 's30:right', three: 's30:three', nine: 's30:nine', percent: 's30:percent',
  s31: 's31', real: 's31:real', bank: 's31:bank', hundred: 's31:hundred', million: 's31:million', sitting: 's31:sitting', night: 's31:night', earns: 's31:earns', ten: 's31:ten', thousand: 's31:thousand', leaving: 's31:leaving',
  s32: 's32', three32: 's32:three', think: 's32:think', spare: 's32:spare', cash: 's32:cash', lend: 's32:lend', another: 's32:another', less: 's32:less', nine32: 's32:nine', pays32: 's32:pays', nothing: 's32:nothing',
  s33: 's33', wouldnt: "s33:wouldn't", keeps: 's33:keeps', sliding: 's33:sliding', lower: 's33:lower', works: 's33:works', floor: 's33:floor',
}
const Floor: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KL)
  const shot = cut(f, [[0, 'acct'], [q.s30 - 4, 'pays'], [q.s31 - 4, 'earn'], [q.s32 - 4, 'choice'], [q.s33 - 4, 'floor']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'acct' && (() => {
        // # STEP 1: inside the Fed vault, a wall of drawers each labelled with a bank; coins slide between drawers — RESERVES
        return <g>
          <Grad id="fl-a" top="#2A3A34" bottom="#44584E" />
          <Board x={960} y={80} w={600} h={90} c="#0B2219"><text x={0} y={28} textAnchor="middle" style={BB(40)} fill={BRASS}>STEP 1 · AN ACCOUNT AT THE FED</text></Board>
          {Array.from({ length: 12 }, (_, k) => <g key={k} transform={`translate(${420 + (k % 4) * 360} ${280 + Math.floor(k / 4) * 200})`} opacity={0.4 + 0.6 * on(f, q.account + k * 2, 8)}><rect x={-160} y={-80} width={320} height={160} rx={10} fill="#C8CCD4" stroke={INK} strokeWidth={5} /><rect x={-40} y={-10} width={80} height={20} rx={10} fill={BRASS} /><text y={-36} textAnchor="middle" style={BB(28)} fill={INK}>BANK {String.fromCharCode(65 + k)}</text><text y={56} textAnchor="middle" style={BB(28)} fill={FG}>RESERVES</text></g>)}
          {Array.from({ length: 4 }, (_, k) => { const u = ((f / 30) + k / 4) % 1; return <Coin key={k} x={lerp(420 + k * 360, 780 + k * 200, u)} y={480 - Math.sin(u * Math.PI) * 140} s={0.5} o={on(f, q.use, 8)} /> })}
          <Tag x={960} y={960} t="BANKS USE IT TO PAY EACH OTHER" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.use, 8)} />
        </g>
      })()}
      {shot === 'pays' && (() => {
        // # STEP 2: interest drips from a brass tap into the reserves drawer — 3.9%
        return <g>
          <Grad id="fl-p" top="#2A3A34" bottom="#44584E" />
          <Board x={960} y={80} w={600} h={90} c="#0B2219"><text x={0} y={28} textAnchor="middle" style={BB(40)} fill={BRASS}>STEP 2 · THE FED PAYS INTEREST</text></Board>
          <g transform="translate(760 640)"><rect x={-300} y={-140} width={600} height={280} rx={16} fill="#C8CCD4" stroke={INK} strokeWidth={6} /><text y={-70} textAnchor="middle" style={BB(40)} fill={INK}>A BANK'S RESERVES</text><CoinStack x={-120} y={100} n={6} s={1} /><CoinStack x={0} y={100} n={8} s={1} /><CoinStack x={120} y={100} n={5} s={1} /></g>
          <g transform="translate(760 260)"><rect x={-20} y={-80} width={40} height={120} fill={BRASS} stroke={INK} strokeWidth={4} /><rect x={-120} y={-100} width={240} height={40} rx={10} fill={BRASS} stroke={INK} strokeWidth={4} /></g>
          {Array.from({ length: 4 }, (_, k) => <Coin key={k} x={760} y={320 + (((f / 20) + k / 4) % 1) * 200} s={0.45} o={on(f, q.pays, 8)} />)}
          <Board x={1480} y={480} w={420} h={220} c="#0B2219"><text x={0} y={-40} textAnchor="middle" style={BB(32)} fill="#BFE0D0">RIGHT NOW</text><text x={0} y={60} textAnchor="middle" style={BB(110)} fill={BRASS}>{(3.9 * (0.3 + 0.7 * on(f, q.nine, 14))).toFixed(1)}%</text></Board>
        </g>
      })()}
      {shot === 'earn' && (() => {
        // # $100 MILLION pile under the moon for one night → ticker counts +$10,000+ by morning
        const t = span(f, q.night, q.leaving + 10)
        return <g>
          <Grad id="fl-e" top={t < 0.6 ? '#141E3C' : '#F4C890'} bottom={t < 0.6 ? '#2E3E60' : '#FFF0D8'} />
          <circle cx={lerp(300, 1600, t)} cy={200 + Math.sin(t * Math.PI) * -60} r={70} fill={t < 0.6 ? '#F4EEC8' : '#FFD060'} />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#4A4E5A" />
          <g transform={`translate(760 ${FL})`}>{Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 - r }, (_, k) => <rect key={`${r}-${k}`} x={-300 + r * 50 + k * 100} y={-70 - r * 70} width={96} height={66} fill="#5AA070" stroke={INK} strokeWidth={3} />))}<text y={-430} textAnchor="middle" style={BB(60)} fill="#FFFFFF">$100 MILLION</text></g>
          <Board x={1500} y={520} w={480} h={200} c="#0B2219"><text x={0} y={-40} textAnchor="middle" style={BB(30)} fill="#BFE0D0">EARNED IN ONE NIGHT</text><text x={0} y={60} textAnchor="middle" style={BB(80)} fill={BRASS}>+${Math.round(lerp(2500, 10685, on(f, q.earns, 30))).toLocaleString('en-US')}</text></Board>
          <Tag x={1500} y={300} t="JUST FOR LEAVING IT THERE" s={0.55} fill={C.paper} o={on(f, q.leaving, 8)} />
        </g>
      })()}
      {shot === 'choice' && (() => {
        // # STEP 3: a banker with spare cash weighs two doors: LEND TO ANOTHER BANK (< 3.9%) vs LEAVE IT AT THE FED (3.9%, DO NOTHING)
        return <g>
          <rect width={W} height={H} fill="#F4F0E6" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          <Board x={960} y={80} w={640} h={90} c={FG}><text x={0} y={28} textAnchor="middle" style={BB(40)} fill="#FFF4D0">STEP 3 · THINK LIKE A BANK</text></Board>
          {[['LEND TO ANOTHER BANK', '< 3.9%', '#E8D0C8', q.lend, 520], ['LEAVE IT AT THE FED', '3.9% · DO NOTHING', '#D0E8D8', q.nothing, 1400]].map(([t, r, col, at, x], k) => <g key={t as string} transform={`translate(${x} ${FL})`} opacity={0.4 + 0.6 * on(f, at as number, 8)}><rect x={-200} y={-560} width={400} height={560} rx={20} fill={col as string} stroke={INK} strokeWidth={6} /><rect x={-150} y={-500} width={300} height={360} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><text y={-380} textAnchor="middle" style={BB(32)} fill={INK}>{t as string}</text><text y={-260} textAnchor="middle" style={BB(56)} fill={k ? FG : RUST}>{r as string}</text></g>)}
          <Cast who="investor" pose={act(f, [[q.s32, 'think', 'neutral'], [q.lend, 'point', 'neutral'], [q.nothing, 'relax', 'smiling']])} at={P(960, FL + 60, 0.85)} f={f} seed={5} />
          <g transform="translate(960 560)"><CoinStack x={0} y={0} n={5} s={1.1} /></g>
          <Tag x={960} y={250} t="WHY TAKE LESS FOR MORE WORK?" s={0.6} fill="#FFE8A8" o={on(f, q.less, 8)} />
        </g>
      })()}
      {shot === 'floor' && (() => {
        // # the rate ball drops but bounces on a green beam at 3.9% — FLOOR
        const fall = on(f, q.sliding, 14)
        const v = 4.15 - 0.25 * fall + (f > q.sliding + 14 ? Math.abs(Math.sin((f - q.sliding) / 6)) * 0.05 * Math.max(0, 1 - (f - q.sliding - 14) / 60) : 0)
        return <g>
          <rect width={W} height={H} fill="#EEF4EE" />
          <Beam v={3.9} t="FLOOR 3.9%" col="#5AC88A" />
          <circle cx={900} cy={RY(v + 0.02) - 30} r={44} fill={RUST} stroke={INK} strokeWidth={5} /><text x={900} y={RY(v + 0.02) - 18} textAnchor="middle" style={BB(30)} fill="#FFFFFF">RATE</text>
          <Tag x={900} y={140} t="YOU WOULDN'T — SO THE RATE CAN'T SLIDE MUCH LOWER" s={0.55} fill={C.paper} o={0.4 + 0.6 * on(f, q.wouldnt, 8)} />
          <Tag x={900} y={940} t="IT WORKS LIKE A FLOOR" s={0.7} fill="#D8F0E4" o={on(f, q.floor, 8)} />
        </g>
      })()}
      <WGrade id="fl" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s30 - 4} /><Flash f={f} at={q.s31 - 4} /><Flash f={f} at={q.s32 - 4} /><Flash f={f} at={q.s33 - 4} />
    </g>
  )
}

// ------------------------------------------------------------ fdr-ceiling (s34–s38)
const KC = {
  s34: 's34', four: 's34:four', needs: 's34:needs', cash: 's34:cash', borrow: 's34:borrow', overnight: 's34:overnight', four2: 's34:four#2', percent: 's34:percent', nobody: 's34:nobody', more: 's34:more', ceiling: 's34:ceiling',
  s35: 's35', floor: 's35:floor', ceiling35: 's35:ceiling', lands: 's35:lands', inside: 's35:inside', target: 's35:target', seven: 's35:seven', five: 's35:five', four35: 's35:four', percent35: 's35:percent',
  s36: 's36', told: 's36:told', charge: 's36:charge', every: 's36:every', choice: 's36:choice', worse: 's36:worse',
  s37: 's37', wants: 's37:wants', higher: 's37:higher', lifts: 's37:lifts', floor37: 's37:floor', ceiling37: 's37:ceiling', together: 's37:together', september: 's37:september',
  s38: 's38', pay: 's38:pay', more38: 's38:more', money: 's38:money', where: "s38:that's", you: 's38:you', come: 's38:come',
}
const Ceiling: React.FC<PieceProps> = ({ f, c }) => {
  const q = q_(c, KC)
  const shot = cut(f, [[0, 'ceil'], [q.s35 - 4, 'band'], [q.s37 - 4, 'lift'], [q.s38 - 4, 'you']] as [number, string][])
  const FL = 960
  return (
    <g>
      {shot === 'ceil' && (() => {
        // # STEP 4: a Fed lending window at 4%; the rate ball shoots up and bonks a red beam — CEILING
        const up = on(f, q.nobody, 12)
        return <g>
          <rect width={W} height={H} fill="#F6EEEA" />
          <Board x={960} y={80} w={620} h={90} c={FG}><text x={0} y={28} textAnchor="middle" style={BB(40)} fill="#FFF4D0">STEP 4 · BORROW FROM THE FED</text></Board>
          <Beam v={4.0} t="CEILING 4%" col={RUST} />
          <Beam v={3.9} t="" col="#5AC88A" x0={300} x1={1500} />
          <circle cx={900} cy={RY(3.95) - 10 - 30 * Math.sin(up * Math.PI) } r={36} fill={BRASS} stroke={INK} strokeWidth={5} />
          <g transform="translate(1660 600)" opacity={0.4 + 0.6 * on(f, q.borrow, 8)}><rect x={-150} y={-160} width={300} height={320} rx={14} fill={MARB} stroke={INK} strokeWidth={5} /><rect x={-110} y={-110} width={220} height={130} fill="#BFE0EE" stroke={INK} strokeWidth={4} /><text y={80} textAnchor="middle" style={BB(32)} fill={INK}>FED WINDOW</text><text y={130} textAnchor="middle" style={BB(44)} fill={RUST}>4%</text></g>
          <Tag x={900} y={940} t="NOBODY HAS TO PAY MUCH MORE — A CEILING" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.nobody, 8)} />
        </g>
      })()}
      {shot === 'band' && (() => {
        // # floor + ceiling: the ball bounces only inside a shaded TARGET 3.75–4% band; then "NO BANK IS TOLD — every other choice worse"
        const s36 = f >= q.s36
        const b = 3.92 + Math.abs(Math.sin(f / 8)) * 0.06
        return <g>
          <rect width={W} height={H} fill="#EEF2EE" />
          <rect x={300} y={RY(4.0)} width={1200} height={RY(3.75) - RY(4.0)} fill="#FFE8A8" opacity={0.6 + 0.4 * on(f, q.target, 10)} />
          <text x={320} y={RY(3.75) - 20} style={BB(34)} fill={INK} opacity={on(f, q.target, 8)}>TARGET 3.75 – 4%</text>
          <Beam v={4.0} t="CEILING 4%" col={RUST} /><Beam v={3.9} t="FLOOR 3.9%" col="#5AC88A" />
          <circle cx={900} cy={RY(b) - 20} r={30} fill={BRASS} stroke={INK} strokeWidth={5} />
          {s36 && ['LEND BELOW 3.9%?', 'BORROW ABOVE 4%?'].map((t, k) => <g key={t} transform={`translate(${520 + k * 760} ${k ? 280 : 980})`} opacity={on(f, q.every + k * 8, 8)}><Tag x={0} y={0} t={t + ' WORSE'} s={0.5} fill="#FFD0C8" /></g>)}
          <Tag x={900} y={120} t={s36 ? 'NO BANK IS TOLD WHAT TO CHARGE' : 'THE RATE LANDS RIGHT INSIDE THE TARGET'} s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, s36 ? q.told : q.lands, 8)} />
        </g>
      })()}
      {shot === 'lift' && (() => {
        // # SEPTEMBER: two cranes hoist the floor and ceiling up together; the ball rides up between them
        const t = on(f, q.lifts, 30)
        const d = 0.25 * t
        return <g>
          <Grad id="fc-l" top="#BFD8EE" bottom="#F4F0E6" />
          <Calendar x={200} y={190} top="IN" big="SEPT" c={RUST} s={0.7} />
          {[300, 1500].map((x) => <g key={x}><rect x={x - 20} y={80} width={40} height={900} fill="#F4C040" stroke={INK} strokeWidth={4} /><rect x={x - 20} y={80} width={x === 300 ? 300 : -300} height={30} fill="#F4C040" stroke={INK} strokeWidth={4} /><path d={`M${x + (x === 300 ? 260 : -260)} 110 V${RY(4.0 + d) - 16}`} stroke={INK} strokeWidth={4} /></g>)}
          <Beam v={4.0 + d} t={`CEILING ${(4.0 + d).toFixed(2)}%`} col={RUST} /><Beam v={3.9 + d} t={`FLOOR ${(3.9 + d).toFixed(2)}%`} col="#5AC88A" />
          <circle cx={900} cy={RY(3.95 + d) - 10} r={30} fill={BRASS} stroke={INK} strokeWidth={5} />
          <Tag x={900} y={1000} t="LIFT THE FLOOR AND THE CEILING TOGETHER" s={0.6} fill={C.paper} o={0.4 + 0.6 * on(f, q.together, 8)} />
        </g>
      })()}
      {shot === 'you' && (() => {
        // # banks now pay more for money: a bank's price board flips up; an arrow swings from the bank to YOU
        return <g>
          <Grad id="fc-y" top="#DDE7E0" bottom="#F6F2E8" />
          <rect x={0} y={FL} width={W} height={H - FL} fill="#C8C0AC" />
          <BankB x={520} y={FL} n="YOUR BANK" s={1.3} />
          <Board x={520} y={280} w={360} h={130} c="#0B2219"><text x={0} y={-10} textAnchor="middle" style={BB(28)} fill="#BFE0D0">COST OF MONEY</text><text x={0} y={44} textAnchor="middle" style={BB(56)} fill={RUST}>▲ MORE</text></Board>
          <path d={`M760 600 Q1100 ${400} 1340 ${600}`} stroke={RUST} strokeWidth={12} fill="none" strokeDasharray="1200" strokeDashoffset={1200 * (1 - on(f, q.you, 20))} />
          <Cast who="hero" pose={act(f, [[q.s38, 'idle', 'neutral'], [q.you, 'shock', 'worried'], [q.come, 'holdChest', 'worried']])} at={P(1460, FL + 60, 0.9)} f={f} />
          <Tag x={1300} y={240} t="AND THAT'S WHERE YOU COME IN" s={0.65} fill={C.paper} o={0.4 + 0.6 * on(f, q.where, 8)} />
        </g>
      })()}
      <WGrade id="fc" tint="#8AD0A8" tintO={0.04} vig={0.34} />
      <Flash f={f} at={q.s35 - 4} /><Flash f={f} at={q.s37 - 4} /><Flash f={f} at={q.s38 - 4} />
    </g>
  )
}

export const FDX_B = [
  makePiece('fdr-pull', 'Alive redraw, s22–s25: a tug-of-war on marble — JOBS team vs STEADY PRICES team — the rate dial swinging on the rope between them, THE TWO JOBS PULL AGAINST EACH OTHER; a red COST OF BORROWING lever goes up, a pink PRICES balloon shrinks but a worker\'s chair slides away, …WHICH CAN COST JOBS; the lever drops, a green HIRING! sign pops and the worker cheers, but the PRICES balloon swells, …WHICH CAN PUSH PRICES UP; IN SEPT a FED STATEMENT ECONOMY: SOLID ✓ / INFLATION: STILL TOO HIGH ✗ is stamped RAISED as the dial ticks up', {
    mood: 'light', Component: Pull, beats: Object.values(KU), sfx: [['s23:cost', 'tick', 0.05], ['s25:raised', 'pop', 0.06]] }),
  makePiece('fdr-funds', 'Alive redraw, s26–s28: you stand before the marble Fed with a big red question mark, HOW DOES A COMMITTEE ACTUALLY RAISE A RATE?; at night under the moon a money bag with a % tag zips along a wire from BANK B to BANK A, FEDERAL FUNDS RATE · WHAT BANKS CHARGE EACH OTHER — OVERNIGHT; a MEMO TO ALL BANKS "CHARGE 3.8%" gets a red slash, NO ORDERS, while a big wooden ship\'s wheel turns, IT STEERS — STEP BY STEP', {
    mood: 'light', Component: Funds, beats: Object.values(KF), sfx: [['s27:overnight', 'tick', 0.05], ['s28:steers', 'pop', 0.05]] }),
  makePiece('fdr-floor', 'Alive redraw, s29–s33: STEP 1 · AN ACCOUNT AT THE FED — a vault wall of twelve drawers BANK A…L marked RESERVES with coins hopping between them, BANKS USE IT TO PAY EACH OTHER; STEP 2 · THE FED PAYS INTEREST — coins drip from a brass tap into a bank\'s reserves drawer, RIGHT NOW 3.9%; a $100 MILLION pile of bills sits through one night as the moon becomes sunrise and a board counts +$10,685 EARNED IN ONE NIGHT, JUST FOR LEAVING IT THERE; STEP 3 · THINK LIKE A BANK — a banker with spare cash weighs two doors LEND TO ANOTHER BANK < 3.9% vs LEAVE IT AT THE FED 3.9% · DO NOTHING; a red RATE ball drops onto a green FLOOR 3.9% beam and bounces, IT WORKS LIKE A FLOOR', {
    mood: 'light', Component: Floor, beats: Object.values(KL), sfx: [['s31:thousand', 'pop', 0.05], ['s33:floor', 'tick', 0.05]] }),
  makePiece('fdr-ceiling', 'Alive redraw, s34–s38: STEP 4 · BORROW FROM THE FED — a marble FED WINDOW 4% and a brass ball bonking a red CEILING 4% beam above the green floor; the ball bounces inside a yellow TARGET 3.75 – 4% band between FLOOR 3.9% and CEILING 4%, NO BANK IS TOLD WHAT TO CHARGE with LEND BELOW 3.9%? WORSE / BORROW ABOVE 4%? WORSE; IN SEPT two yellow cranes hoist floor and ceiling up together while the ball rides between, LIFT THE FLOOR AND THE CEILING TOGETHER; YOUR BANK\'s COST OF MONEY ▲ MORE board and a red arrow swinging to you, AND THAT\'S WHERE YOU COME IN', {
    mood: 'light', Component: Ceiling, beats: Object.values(KC), sfx: [['s34:ceiling', 'tick', 0.05], ['s37:together', 'pop', 0.05]] }),
]
