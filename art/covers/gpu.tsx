// ============================================================
// COVERS — "Nvidia: The Full Story"
// Drawn with this video's own art (art/diorama/gpu/kit.tsx, "THE PIXEL WORKSHOP"): the viewer's
// money jar, lime-lit chips, the night price line, the diner cup. Light backgrounds, varied (r92).
// Words = one full, true sentence that matches the video (r96): $1,000 at the 1999 IPO price →
// ≈ $7 million (Nov 11, 2026); an ~85% fall 2007–08; ≈ $4.2 trillion value on Nov 11, 2026.
// ============================================================
import React from 'react'
import { CoverCanvas, Burst } from './kit'
import { Hero, Part } from './cast'
import { Words } from './words'
import { makeCover } from './registry'
import { Chip, Jar, Rack, X, XDefs } from '../diorama/gpu/kit'

const JOB = '20261113-0354_nvidia-the-full-story'
const FLOOR = 960
const Bg: React.FC<{ top: string; bottom: string; floor: string }> = ({ top, bottom, floor }) => (
  <g>
    <defs><linearGradient id="gxc-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
    <rect width={1920} height={FLOOR} fill="url(#gxc-bg)" />
    {Array.from({ length: 18 }, (_, i) => Array.from({ length: 9 }, (_, j) => <rect key={i + '-' + j} x={60 + i * 106} y={60 + j * 100} width={10} height={10} rx={2} fill="#000" opacity={0.05} />))}
    <rect y={FLOOR} width={1920} height={120} fill={floor} />
  </g>
)

// # 1 — the jar: a huge glowing ≈ $7 MILLION jar; the shocked hero points at it
export const GX_C1 = makeCover({
  id: 'nvidia-1', job: JOB, canvas: 'wide',
  concept: 'Big question: a huge glowing money jar with a lit Nvidia chip in front of it; the shocked hero points — why is Nvidia so rich?',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <XDefs bg="#FBEFC8" />
      <Bg top="#FFF6D8" bottom="#F7E3A6" floor="#E2C887" />
      <Burst canvas="wide" cx={1280} cy={700} color="#FFFFFF" opacity={0.3} rays={18} />
      <Part name="jar" kind="object" x={1180} y={430} w={520} h={540}><Jar x={1440} y={FLOOR} s={1.6} fill={1} glow={1} /></Part>
      <Part name="chip" kind="object" x={860} y={720} w={240} h={240}><Chip x={980} y={840} s={0.68} lit={1} /></Part>
      <Hero who="investor" pose="point" expression="shocked" x={400} y={1330} scale={1.85} />
      <Words lines={[{ t: 'WHY IS NVIDIA', size: 150 }, { t: 'SO RICH?', size: 180, color: X.limeD }]} x={1380} y={56} rotate={-2} ring={X.char} />
    </CoverCanvas>
  ),
})

// # 2 — simple explainer: one big lit chip in the middle, a lime thread to a game screen and to a glowing AI rack
export const GX_C2 = makeCover({
  id: 'nvidia-2', job: JOB, canvas: 'wide',
  concept: 'Simple explainer: a big lit Nvidia chip, with lime threads out to a game screen (left) and a glowing AI server rack (right); the smiling hero points — what Nvidia actually does.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <XDefs bg="#DDF1E6" />
      <Bg top="#EAF7EF" bottom="#CDEBD9" floor="#A9CDB8" />
      <Burst canvas="wide" cx={1290} cy={720} color="#FFFFFF" opacity={0.3} rays={18} />
      <Part name="screen" kind="object" x={820} y={700} w={260} h={260}>
        <rect x={830} y={710} width={240} height={170} rx={14} fill={X.char} stroke={X.charD} strokeWidth={8} />
        {Array.from({ length: 6 }, (_, a) => Array.from({ length: 4 }, (_, b) => <rect key={a + "-" + b} x={850 + a * 34} y={728 + b * 36} width={28} height={30} rx={3} fill={[X.lime, X.sky, X.butter, X.coral][(a + b) % 4]} />))}
        <rect x={930} y={880} width={40} height={50} fill={X.charD} /><rect x={880} y={926} width={140} height={22} rx={8} fill={X.charD} />
      </Part>
      <Part name="chip" kind="object" x={1150} y={560} w={300} h={300}><Chip x={1300} y={710} s={0.85} lit={1} /></Part>
      <Part name="rack" kind="object" x={1540} y={420} w={260} h={540}><Rack x={1670} y={FLOOR} s={0.82} lit={9} glow={0.8} /></Part>
      <path d="M1080 790 C 1110 770 1130 740 1150 730 M1450 700 C 1490 690 1520 670 1545 650" stroke={X.lime} strokeWidth={16} fill="none" strokeLinecap="round" />
      <Hero who="investor" pose="point" expression="smiling" x={400} y={1330} scale={1.85} />
      <Words lines={[{ t: 'WHAT NVIDIA', size: 150 }, { t: 'ACTUALLY DOES', size: 150, color: X.limeD }]} x={1380} y={56} rotate={-2} ring={X.char} />
    </CoverCanvas>
  ),
})

// # 3 — from a diner to a server rack: a coffee cup, a lime thread, a glowing chip, a tall rack
export const GX_C3 = makeCover({
  id: 'nvidia-3', job: JOB, canvas: 'wide',
  concept: 'Big question, how did Nvidia get so big — the whole story in one line: a 1993 diner coffee cup, a lime thread to a glowing chip, then to a tall glowing server rack; the hero smiles and points along it.',
  Component: () => (
    <CoverCanvas canvas="wide" emblem="tl">
      <XDefs bg="#ECE6F6" />
      <Bg top="#F5F1FB" bottom="#DDD3EE" floor="#C3B6DA" />
      <Burst canvas="wide" cx={1320} cy={700} color="#FFFFFF" opacity={0.28} rays={18} />
      <Part name="cup" kind="object" x={860} y={760} w={200} h={200}>
        <g transform="translate(950 950)"><path d="M-80 -160 L80 -160 L66 0 L-66 0 Z" fill="#fff" stroke={X.coralD} strokeWidth={8} /><path d="M80 -130 q50 0 50 40 q0 40 -50 40" stroke={X.coralD} strokeWidth={10} fill="none" /></g>
      </Part>
      <Part name="chip" kind="object" x={1110} y={560} w={300} h={300}><Chip x={1260} y={710} s={0.85} lit={1} /></Part>
      <Part name="rack" kind="object" x={1520} y={420} w={260} h={540}><Rack x={1650} y={FLOOR} s={0.82} lit={9} glow={0.8} /></Part>
      <path d="M1060 840 C 1110 800 1120 760 1140 740 M1400 700 C 1460 680 1500 640 1530 620" stroke={X.lime} strokeWidth={16} fill="none" strokeLinecap="round" />
      <Hero who="investor" pose="point" expression="smiling" x={400} y={1330} scale={1.85} />
      <Words lines={[{ t: 'HOW DID NVIDIA', size: 150 }, { t: 'GET SO BIG?', size: 170, color: X.limeD }]} x={1380} y={56} rotate={-2} ring={X.plum} />
    </CoverCanvas>
  ),
})
