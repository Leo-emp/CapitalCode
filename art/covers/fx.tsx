// ============================================================
// COVERS — "Why Currencies Have Different Values: The Deep Dive"
// Drawn with this video's own art (art/diorama/fx/kit.tsx, "THE TRAVELLER'S MAP"): the Tokyo exchange booth,
// the burger towers, Venezuela's growing banknote. Words = one full, true sentence (owner rule 2026-11-10);
// every number matches the video (H.10 rate 6 Nov 2026, Economist Big Mac July 2026, 14 zeros since 2008).
// Backgrounds: light (airport sky, warm diner, pale map), varied (owner rule r92).
// ============================================================
import React from 'react'
import { CoverCanvas, Burst } from './kit'
import { Hero, Part } from './cast'
import { Words } from './words'
import { makeCover } from './registry'
import { Airport, Burger, Diner, MapWall, Note, NoteStack, X, XDefs } from '../diorama/fx/kit'

const JOB = '20261113-0429_why-currencies-have-different-values-the-deep-dive'
const INK = '#22304A'

// # 1 — the Tokyo booth: a $100 note turns into a tall stack of yen; you are shocked
export const FX_C1 = makeCover({
  id: 'fx-1', job: JOB, canvas: 'wide',
  concept: 'Airport surprise: a green $100 note going into a red exchange booth and a huge red stack of yen coming out with the board $100 = ¥15,823; the hero shocked on the left.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <XDefs /><Airport city="" />
      <Burst canvas="wide" cx={1230} cy={760} color="#F7DF9F" opacity={0.3} rays={18} />
      <Part name="board" kind="object" x={900} y={480} w={660} h={120}>
        <rect x={900} y={480} width={660} height={120} rx={16} fill={X.navy} />
        <text x={940} y={565} fill={X.mustardL} style={{ font: '400 80px "Bebas Neue"', letterSpacing: 3 }}>$100</text>
        <text x={1520} y={565} textAnchor="end" fill="#fff" style={{ font: '400 80px "Bebas Neue"', letterSpacing: 3 }}>¥15,823</text>
      </Part>
      <Part name="stack" kind="object" x={1080} y={640} w={380} h={400}>
        <NoteStack x={1270} y={1030} n={40} color={X.red} w={360} />
      </Part>
      <Hero pose="shock" expression="shocked" x={400} y={1330} scale={1.85} />
      <Words lines={[{ t: 'WHY $100 TURNS', size: 116 }, { t: 'INTO 15,823 YEN', size: 140, color: X.red }]} x={1380} y={60} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})

// # 2 — the burger test: a tall tower in Japan vs a short one at home; you point at the tall one
export const FX_C2 = makeCover({
  id: 'fx-2', job: JOB, canvas: 'wide',
  concept: 'What $100 really buys: a tall red tower of burgers labelled JAPAN next to a short navy tower labelled USA on a warm diner counter; the hero points, delighted.',
  Component: () => {
    const tower = (cx: number, n: number) => Array.from({ length: n }, (_, k) => { const col = k % 4, row = Math.floor(k / 4); return <g key={k} transform={`translate(${cx - 135 + col * 90} ${905 - row * 56}) scale(0.36)`}><Burger x={0} y={0} /></g> })
    return (
      <CoverCanvas canvas="wide" emblem="tl">
        <XDefs /><Diner />
        <Burst canvas="wide" cx={1220} cy={700} color="#F7DF9F" opacity={0.3} rays={18} />
        <Part name="japan" kind="object" x={880} y={400} w={360} h={560}>
          {tower(1120, 31)}
          <rect x={960} y={920} width={320} height={30} rx={10} fill={X.red} />
        </Part>
        <Part name="usa" kind="object" x={1360} y={700} w={360} h={260}>
          {tower(1540, 16)}
          <rect x={1370} y={920} width={340} height={30} rx={10} fill={X.navy} />
        </Part>
        <Hero pose="point" expression="smiling" x={380} y={1330} scale={1.85} />
        <Words lines={[{ t: 'WHERE YOUR $100', size: 112 }, { t: 'GOES ALMOST', size: 112 }, { t: 'TWICE AS FAR', size: 140, color: X.red }]} x={1380} y={52} rotate={-2} ring={INK} />
      </CoverCanvas>
    )
  },
})

// # 3 — Venezuela's 14 zeros: a long banknote with a pile of zeros cut off; you worried
export const FX_C3 = makeCover({
  id: 'fx-3', job: JOB, canvas: 'wide',
  concept: 'Fourteen zeros: a long blue bolivar note with giant zeros tumbling off its end into a pile; the hero worried, hand on head.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <XDefs /><MapWall />
      <Burst canvas="wide" cx={1250} cy={720} color="#CDE6F0" opacity={0.35} rays={18} />
      <Part name="note" kind="object" x={860} y={560} w={820} h={200}>
        <Note x={1270} y={660} s={1} w={800} color={X.sea} value="893" sym="Bs" r={-4} />
      </Part>
      <Part name="zeros" kind="object" x={980} y={800} w={700} h={220}>
        {[[1040, 940, -18], [1180, 980, 10], [1320, 930, -6], [1460, 990, 16], [1600, 950, -12]].map(([x, y, r], k) => <text key={k} x={x} y={y} textAnchor="middle" transform={`rotate(${r} ${x} ${y})`} fill={X.redD} style={{ font: '400 170px "Bebas Neue"' }}>0</text>)}
      </Part>
      <Hero pose="scratchHead" expression="worried" x={400} y={1330} scale={1.85} />
      <Words lines={[{ t: 'WHY VENEZUELA', size: 116 }, { t: 'CUT 14 ZEROS', size: 140, color: X.red }, { t: 'OFF ITS MONEY', size: 116 }]} x={1380} y={52} rotate={-2} ring={INK} />
    </CoverCanvas>
  ),
})

export const FX_COVERS = [FX_C1, FX_C2, FX_C3]
