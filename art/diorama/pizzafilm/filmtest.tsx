// ============================================================
// PIZZA FILM — TEST STILLS (2026-11-22)
// Owner: "like rich 2D animated cinematic film like video" for the Bitcoin
// pizza Short (job 20261121-2332_the-man-who-paid-10000-bitcoin-for-two-pizzas).
// Three look-test frames, 1080×1920, drawn fresh for this video (no art from
// storypizza/ or other videos is reused):
//   desk     — 2010 Florida home office at night: Laszlo types the forum post,
//              lit by a warm lamp and the green glow of a CRT monitor
//   door     — dusk on the front porch: the delivery driver hands over two pizzas
//   inside   — "inside the PC": the guessing machine spits out codes; one
//              card finally starts with a row of zeros
// Film tools used everywhere: layered depth (blurred foreground, sharp middle,
// soft background), motivated light (lamp, screen, porch bulb), dust/steam,
// a colour grade + vignette + light film grain.
// Render: npx remotion still art/index.tsx PizzaFilmTest out.png --props='{"shot":"desk"}'
// ============================================================
import React from 'react'
import { Grade, LightPool, Cone, Soft, SW, SH } from '../story/kit'

// ------------------------------------------------------------ palette (this video only)
const C = {
  skin: '#E9B994', skinS: '#C98E6C', skinH: '#F7D2B2', lip: '#B86A5A',
  hairL: '#3B2618', hairLH: '#6A4630',          // # Laszlo: dark brown hair
  hoodie: '#5D6E52', hoodieS: '#435039', hoodieH: '#7E9070', // # olive-green hoodie
  jeans: '#3F5576', jeansS: '#2C3D57',
  beige: '#E3D8BF', beigeS: '#BFB295', beigeD: '#9C8F72',
  crt: '#7DFFB8', crtD: '#1C5E44',
  lamp: '#FFC977', wood: '#7A4A2C', woodL: '#9A6238', woodD: '#4E2E1A',
  red: '#C8352B', redS: '#93241D', box: '#F2E6CF', boxS: '#D4C3A2',
}

// ------------------------------------------------------------ film grain (static, seeded)
const Grain: React.FC<{ id: string; o?: number }> = ({ id, o = 0.07 }) => (
  <g pointerEvents="none">
    <defs>
      <filter id={`${id}-gr`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={7} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </defs>
    <rect width={SW} height={SH} filter={`url(#${id}-gr)`} opacity={o} style={{ mixBlendMode: 'overlay' }} />
  </g>
)

// # floating dust specks inside a light beam (fixed positions = still frame)
const Dust: React.FC<{ pts: [number, number, number][]; c?: string; o?: number }> = ({ pts, c = '#FFE9C0', o = 0.7 }) => (
  <g>{pts.map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill={c} opacity={o * (0.4 + ((k * 37) % 60) / 100)} />)}</g>
)
const scatter = (n: number, x0: number, y0: number, w: number, h: number, seed = 1): [number, number, number][] =>
  Array.from({ length: n }, (_, k) => {
    const a = Math.sin((k + 1) * 12.9898 * seed) * 43758.5453, b = Math.sin((k + 1) * 78.233 * seed) * 12543.123
    return [x0 + (a - Math.floor(a)) * w, y0 + (b - Math.floor(b)) * h, 1.5 + ((k * 7) % 5) * 0.7]
  })

// ------------------------------------------------------------ people
// # a limb: a rounded thick stroke with a darker underside for volume
const Limb: React.FC<{ d: string; w: number; c: string; s: string }> = ({ d, w, c, s }) => (
  <g><path d={d} stroke={s} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={c} strokeWidth={w * 0.78} strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(-2 -3)" /></g>
)
// # a relaxed hand (palm + thumb + finger creases); rot in degrees
const Hand: React.FC<{ x: number; y: number; rot?: number; s?: number; flip?: boolean }> = ({ x, y, rot = 0, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-14 -16 Q10 -22 26 -10 Q34 0 26 12 Q8 20 -12 14 Q-20 0 -14 -16 Z" fill={C.skin} stroke={C.skinS} strokeWidth={2.5} />
    <path d="M-6 -16 Q-2 -30 10 -28 Q14 -22 6 -14" fill={C.skin} stroke={C.skinS} strokeWidth={2.5} />
    <path d="M14 -6 L28 -4 M15 2 L29 4 M13 9 L25 12" stroke={C.skinS} strokeWidth={2} strokeLinecap="round" />
  </g>
)
// # a head in three-quarter view facing right (dir=1) or left (dir=-1)
type Face = 'focus' | 'grin' | 'smile' | 'calm'
const Head: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; face?: Face; hair: [string, string]; glasses?: boolean; rim?: string; cap?: [string, string]; beard?: boolean }> =
  ({ x, y, s = 1, dir = 1, face = 'calm', hair, glasses, rim, cap, beard }) => (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      {/* # neck */}
      <path d="M-22 40 L-20 92 L22 92 L20 40 Z" fill={C.skinS} />
      {/* # back-of-head hair mass behind the face */}
      <path d="M-62 -10 Q-70 -70 -10 -82 Q48 -88 60 -40 L58 -20 Q20 -46 -30 -30 Q-46 0 -48 30 Q-62 20 -62 -10 Z" fill={hair[0]} />
      {/* # face: skull + jaw, chin pushed toward the view direction */}
      <path d="M-50 -20 Q-54 -74 4 -76 Q58 -76 60 -20 Q62 18 54 38 Q40 62 14 64 Q-18 64 -38 40 Q-52 18 -50 -20 Z" fill={C.skin} />
      {/* # shadow side (away from the light) */}
      <path d="M-50 -20 Q-52 18 -38 40 Q-18 64 6 64 Q-20 50 -28 20 Q-34 -10 -26 -44 Q-46 -40 -50 -20 Z" fill={C.skinS} opacity={0.55} />
      {/* # ear on the far-back side */}
      <ellipse cx={-42} cy={2} rx={11} ry={17} fill={C.skin} stroke={C.skinS} strokeWidth={3} />
      <path d="M-44 -6 Q-36 2 -44 10" stroke={C.skinS} strokeWidth={3} fill="none" />
      {/* # nose (sticks out on the view side) */}
      <path d="M40 -12 Q58 14 52 22 Q46 26 38 22" fill={C.skinH} stroke={C.skinS} strokeWidth={3} strokeLinejoin="round" />
      {/* # eyes: near eye bigger, far eye foreshortened */}
      {face === 'grin' || face === 'smile'
        ? <g stroke="#2A1A14" strokeWidth={4} fill="none" strokeLinecap="round"><path d="M8 -10 Q16 -18 24 -10" /><path d="M42 -10 Q47 -16 52 -10" /></g>
        : <g><ellipse cx={16} cy={-10} rx={7} ry={face === 'focus' ? 5.5 : 7} fill="#2A1A14" /><ellipse cx={47} cy={-10} rx={4.5} ry={face === 'focus' ? 5 : 6.5} fill="#2A1A14" />
            <circle cx={18} cy={-12} r={2} fill="#FFFFFF" /><circle cx={48} cy={-12} r={1.4} fill="#FFFFFF" /></g>}
      {/* # brows */}
      <path d={face === 'focus' ? 'M2 -28 Q14 -32 28 -26' : 'M2 -30 Q14 -36 28 -30'} stroke={hair[0]} strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d={face === 'focus' ? 'M40 -27 Q47 -30 54 -26' : 'M40 -30 Q47 -34 54 -29'} stroke={hair[0]} strokeWidth={5} strokeLinecap="round" fill="none" />
      {/* # mouth */}
      {face === 'grin' && <path d="M12 34 Q30 52 48 32 Q32 40 12 34 Z" fill="#FFFFFF" stroke={C.lip} strokeWidth={3} strokeLinejoin="round" />}
      {face === 'smile' && <path d="M16 36 Q30 46 44 34" stroke={C.lip} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {face === 'focus' && <path d="M20 38 Q30 36 42 37" stroke={C.lip} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {face === 'calm' && <path d="M18 37 Q30 41 42 36" stroke={C.lip} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {beard && <path d="M-36 30 Q-14 66 14 66 Q42 64 54 38 Q40 56 14 58 Q-14 58 -36 30 Z" fill={hair[0]} opacity={0.5} />}
      {/* # cheek warmth */}
      <ellipse cx={30} cy={16} rx={13} ry={8} fill="#E8907A" opacity={0.25} />
      {/* # hair on top: soft clumps, a highlight streak */}
      {!cap && <g>
        <path d="M-58 -6 Q-66 -92 8 -96 Q70 -94 66 -34 Q58 -40 50 -38 Q46 -50 30 -44 Q36 -58 14 -54 Q2 -42 -14 -46 Q-26 -36 -34 -40 L-34 -4 Q-46 -14 -58 -6 Z" fill={hair[0]} />
        <path d="M-34 -40 L-30 10 Q-36 14 -40 -8 Z" fill={hair[0]} />
        <path d="M-30 -74 Q4 -88 40 -74" stroke={hair[1]} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>}
      {cap && <g>
        <path d="M-58 -26 Q-60 -92 6 -92 Q62 -90 62 -30 Z" fill={cap[0]} />
        <path d="M30 -34 Q80 -36 104 -22 Q80 -16 30 -22 Z" fill={cap[1]} />
        <path d="M-58 -26 Q2 -36 62 -30" stroke={cap[1]} strokeWidth={6} fill="none" />
        <circle cx={-2} cy={-90} r={6} fill={cap[1]} />
      </g>}
      {/* # glasses: thin dark frames across both eyes */}
      {glasses && <g fill="none" stroke="#1E1A18" strokeWidth={4}>
        <rect x={2} y={-22} width={30} height={24} rx={8} /><rect x={39} y={-21} width={18} height={22} rx={7} />
        <path d="M32 -12 L39 -12 M2 -12 L-40 -6" />
        <rect x={6} y={-19} width={10} height={6} rx={3} fill="#FFFFFF" stroke="none" opacity={0.35} />
      </g>}
      {/* # rim light on the view-side edge (the scene's key light colour) */}
      {rim && <path d="M60 -30 Q64 0 58 26" stroke={rim} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />}
    </g>
  )

// ============================================================ SHOT 1 — the night desk
const Desk: React.FC = () => {
  const Y = 120 // # whole set sits a little lower so the frame holds more wall + window
  return (
    <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
      <defs>
        <linearGradient id="d-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2B1C1A" /><stop offset="60%" stopColor="#4A3026" /><stop offset="100%" stopColor="#3A2420" /></linearGradient>
        <linearGradient id="d-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#141A3E" /><stop offset="70%" stopColor="#2E2A5C" /><stop offset="100%" stopColor="#7A4A6A" /></linearGradient>
        <linearGradient id="d-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4A2C1C" /><stop offset="100%" stopColor="#24160E" /></linearGradient>
        <radialGradient id="d-screen" cx="0.5" cy="0.45" r="0.7"><stop offset="0%" stopColor="#1E6E4E" /><stop offset="100%" stopColor="#0A2A1E" /></radialGradient>
        <linearGradient id="d-desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.woodL} /><stop offset="100%" stopColor={C.wood} /></linearGradient>
      </defs>
      <rect width={SW} height={SH} fill="url(#d-wall)" />
      {/* # wainscot line + baseboard */}
      <rect x={0} y={1060 + Y} width={SW} height={14} fill="#2A1A14" opacity={0.6} />
      <g transform={`translate(0 ${Y})`}>
        {/* ---------- BACKGROUND: window onto a Florida street at night */}
        <g>
          <rect x={600} y={150} width={420} height={600} fill="url(#d-sky)" />
          {/* # moon + a few stars */}
          <circle cx={930} cy={240} r={30} fill="#FFF3D6" opacity={0.9} /><circle cx={930} cy={240} r={70} fill="#FFF3D6" opacity={0.08} />
          <Dust pts={scatter(14, 610, 160, 400, 260, 3)} c="#FFFFFF" o={0.6} />
          {/* # neighbour houses + lit windows */}
          <path d="M600 640 L660 590 L740 590 L790 630 L860 630 L860 600 L940 560 L1020 600 L1020 750 L600 750 Z" fill="#1A1630" />
          <rect x={680} y={620} width={28} height={30} fill="#FFC56A" opacity={0.85} /><rect x={890} y={620} width={26} height={30} fill="#FFB24A" opacity={0.7} />
          {/* # palm silhouettes */}
          <g fill="#120F24">
            <path d="M760 750 Q764 560 786 430 L794 432 Q776 560 772 750 Z" />
            <path d="M790 430 Q740 400 690 420 Q740 410 788 440 Z M790 430 Q770 380 724 368 Q770 392 792 436 Z M790 430 Q830 380 880 384 Q834 398 794 438 Z M790 430 Q850 420 892 452 Q846 430 794 440 Z M790 430 Q800 386 790 350 Q806 390 796 434 Z" />
          </g>
          {/* # street lamp glow at the bottom of the window */}
          <LightPool id="d-street" x={660} y={720} rx={160} ry={90} color="#FFB15A" o={0.5} />
          {/* # window frame (cream, deep sill) + mullions */}
          <rect x={600} y={150} width={420} height={600} fill="none" stroke="#D9CBB0" strokeWidth={22} />
          <path d="M810 150 L810 750 M600 450 L1020 450" stroke="#D9CBB0" strokeWidth={12} />
          <rect x={584} y={750} width={452} height={26} fill="#C9B998" /><rect x={584} y={772} width={452} height={8} fill="#8A7A60" />
          {/* # half-drawn curtain */}
          <path d="M560 120 L690 120 Q676 400 700 790 L560 790 Z" fill="#8A3A2E" /><path d="M590 120 L612 790 M640 120 L652 790" stroke="#6A2A22" strokeWidth={10} opacity={0.6} />
        </g>
        {/* ---------- BACKGROUND: shelf with books, a poster */}
        <g>
          <rect x={30} y={220} width={300} height={660} fill="#3A2418" /><rect x={30} y={220} width={300} height={660} fill="none" stroke="#5A3826" strokeWidth={10} />
          {[360, 520, 690].map((sy) => <rect key={sy} x={30} y={sy} width={300} height={14} fill="#5A3826" />)}
          {[[50, 270, 26, 90, '#A8443A'], [80, 280, 22, 80, '#3A6A8A'], [104, 262, 30, 98, '#D9A84A'], [136, 284, 20, 76, '#5A7A4A'], [158, 270, 28, 90, '#8A5AA0'], [196, 300, 70, 26, '#C9B998'], [196, 274, 64, 26, '#6A8AB0'],
            [50, 430, 34, 90, '#4A5A7A'], [86, 440, 24, 80, '#C8603A'], [112, 424, 28, 96, '#E0C080'], [150, 446, 22, 74, '#3A7A6A'], [230, 448, 80, 72, '#BFB295'],
            [50, 600, 120, 90, '#9C8F72'], [180, 610, 26, 80, '#A8443A'], [208, 596, 30, 94, '#3A5A8A'], [244, 616, 24, 74, '#D9A84A']].map(([bx, by, bw, bh, bc], k) =>
            <rect key={k} x={bx as number} y={by as number} width={bw as number} height={bh as number} fill={bc as string} stroke="#00000033" strokeWidth={2} />)}
          {/* # an old modem with tiny lights on the middle shelf */}
          <rect x={230} y={490} width={84} height={28} rx={4} fill="#2A2A2E" /><circle cx={246} cy={504} r={3.5} fill="#7DFFB8" /><circle cx={260} cy={504} r={3.5} fill="#FFB04A" />
          {/* # rocket-launch poster, slightly crooked */}
          <g transform="rotate(-2 450 330)">
            <rect x={360} y={220} width={180} height={250} fill="#E8D9B8" /><rect x={372} y={232} width={156} height={190} fill="#22305A" />
            <path d="M450 270 L462 330 L456 390 L444 390 L438 330 Z" fill="#E8E8E8" /><path d="M444 390 L450 418 L456 390 Z" fill="#FFB04A" />
            <path d="M372 422 Q450 380 528 422 Z" fill="#E8D9B8" opacity={0.4} />
            <rect x={380} y={434} width={140} height={10} fill="#22305A" opacity={0.7} /><rect x={400} y={450} width={100} height={8} fill="#22305A" opacity={0.5} />
          </g>
        </g>
        {/* ---------- warm lamp pool on the wall + general screen glow */}
        <LightPool id="d-lampwall" x={220} y={720} rx={420} ry={360} color="#FFB867" o={0.42} />
        <LightPool id="d-crtwall" x={740} y={800} rx={380} ry={300} color="#6BFFB0" o={0.18} />

        {/* ---------- MIDDLE: the desk and the 2010 computer */}
        {/* # CRT monitor: chunky beige box with depth */}
        <g>
          <path d="M600 600 L880 600 L900 940 L580 940 Z" fill={C.beigeS} />
          <rect x={560} y={560} width={360} height={340} rx={22} fill={C.beige} />
          <rect x={560} y={560} width={360} height={340} rx={22} fill="none" stroke={C.beigeD} strokeWidth={4} />
          <rect x={590} y={588} width={300} height={256} rx={14} fill="#2A2A24" />
          <rect x={602} y={598} width={276} height={236} rx={18} fill="url(#d-screen)" />
          {/* # the forum page: header bar, a post block, text lines (shapes, not readable copy) */}
          <rect x={614} y={610} width={252} height={22} fill="#3FAE80" opacity={0.8} />
          <rect x={622} y={644} width={60} height={60} fill="#2F8A64" opacity={0.7} />
          {[648, 664, 680, 696].map((ly, k) => <rect key={ly} x={694} y={ly} width={[150, 120, 160, 90][k]} height={7} rx={3} fill={C.crt} opacity={0.75} />)}
          <rect x={614} y={718} width={252} height={58} fill={C.crt} opacity={0.16} />
          {[728, 744, 760].map((ly, k) => <rect key={ly} x={624} y={ly} width={[220, 190, 130][k]} height={8} rx={3} fill={C.crt} opacity={0.95} />)}
          <rect x={758} y={758} width={8} height={14} fill={C.crt} />{/* # blinking caret */}
          {[792, 808].map((ly, k) => <rect key={ly} x={624} y={ly} width={[170, 110][k]} height={6} rx={3} fill={C.crt} opacity={0.4} />)}
          {/* # screen curvature sheen + scanline glow */}
          <path d="M610 606 Q700 596 790 604 Q700 616 612 640 Z" fill="#FFFFFF" opacity={0.08} />
          <LightPool id="d-crt" x={740} y={716} rx={240} ry={170} color="#8BFFC6" o={0.18} />
          {/* # brand badge + power LED */}
          <rect x={712} y={862} width={56} height={10} rx={4} fill={C.beigeD} /><circle cx={880} cy={868} r={5} fill="#7DFFB8" />
          {/* # stand */}
          <path d="M680 900 L800 900 L820 946 L660 946 Z" fill={C.beigeS} />
        </g>
        {/* # beige tower PC beside the desk (drive bays, LED) */}
        <g>
          <rect x={930} y={600} width={150} height={360} rx={8} fill={C.beige} /><rect x={930} y={600} width={18} height={360} fill={C.beigeS} />
          <rect x={960} y={630} width={100} height={26} rx={3} fill={C.beigeS} /><rect x={960} y={664} width={100} height={26} rx={3} fill={C.beigeS} />
          <rect x={985} y={706} width={50} height={8} rx={2} fill={C.beigeD} />
          <circle cx={1010} cy={760} r={16} fill={C.beigeS} stroke={C.beigeD} strokeWidth={3} /><circle cx={980} cy={800} r={5} fill="#7DFFB8" /><circle cx={980} cy={800} r={14} fill="#7DFFB8" opacity={0.25} />
          {[840, 856, 872, 888, 904].map((gy) => <rect key={gy} x={965} y={gy} width={90} height={6} rx={3} fill={C.beigeD} opacity={0.5} />)}
        </g>
        {/* # desk lamp: weighted base, two-part arm, shade pointing down at the desk */}
        <g>
          <ellipse cx={70} cy={944} rx={60} ry={14} fill="#2A2A2E" />
          <path d="M70 940 L110 740 L200 680" stroke="#3A3A40" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={110} cy={740} r={10} fill="#55555E" />
          <path d="M170 650 L260 680 L240 734 L150 694 Z" fill="#2E4A3A" /><path d="M150 694 L240 734 Q200 746 162 724 Z" fill="#FFE6A8" />
          <Cone id="d-lampcone" x={205} y0={720} y1={960} w0={70} w1={300} color="#FFD58A" o={0.42} />
          <circle cx={200} cy={718} r={60} fill="#FFE2A0" opacity={0.3} />
        </g>
        {/* # desk top + front edge */}
        <rect x={0} y={940} width={SW} height={36} fill="url(#d-desk)" /><rect x={0} y={974} width={SW} height={14} fill={C.woodD} />
        {/* # pedestal with drawers under the right side */}
        <rect x={760} y={988} width={260} height={300} fill={C.wood} /><rect x={776} y={1004} width={228} height={120} fill={C.woodL} opacity={0.6} /><rect x={776} y={1138} width={228} height={130} fill={C.woodL} opacity={0.6} />
        <rect x={868} y={1060} width={46} height={10} rx={5} fill="#D9B880" /><rect x={868} y={1198} width={46} height={10} rx={5} fill="#D9B880" />
        {/* # left desk leg */}
        <rect x={40} y={988} width={30} height={300} fill={C.woodD} />
        {/* # desk clutter in the lamp light: mug with steam, takeout box, sticky notes */}
        <g>
          <path d="M180 900 L230 900 L226 944 L184 944 Z" fill="#C8352B" /><path d="M230 910 Q252 914 248 928 Q244 938 228 936" stroke="#C8352B" strokeWidth={7} fill="none" />
          <path d="M196 892 Q188 870 202 852 Q214 836 206 816 M214 892 Q222 868 212 850" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.28} strokeLinecap="round" />
          <path d="M440 912 L520 900 L540 944 L452 944 Z" fill={C.box} /><path d="M440 912 L470 880 L540 872 L520 900 Z" fill={C.boxS} />
          <path d="M478 924 L506 920" stroke="#C8352B" strokeWidth={5} />
          <rect x={880} y={590} width={36} height={34} fill="#FFE46A" transform="rotate(8 898 607)" /><rect x={570} y={570} width={34} height={32} fill="#FFB0C8" transform="rotate(-10 587 586)" />
        </g>
        {/* # keyboard (beige, slight perspective) + mouse on a pad */}
        <path d="M560 944 L870 944 L884 968 L548 968 Z" fill={C.beige} stroke={C.beigeD} strokeWidth={3} />
        {[950, 958].map((ky) => <path key={ky} d={`M566 ${ky} L866 ${ky}`} stroke={C.beigeD} strokeWidth={2} strokeDasharray="14 5" />)}
        <ellipse cx={940} cy={958} rx={70} ry={14} fill="#2A3A5A" /><ellipse cx={930} cy={954} rx={18} ry={11} fill={C.beige} stroke={C.beigeD} strokeWidth={2} />
        {/* # cables dropping off the back of the desk */}
        <path d="M900 988 Q930 1100 880 1200 Q850 1270 920 1320 M940 988 Q1000 1140 1040 1320" stroke="#1A1A1E" strokeWidth={8} fill="none" />

        {/* ---------- LASZLO in the office chair, typing, three-quarter from behind-left */}
        <g>
          {/* # office chair: back, seat, gas lift, five-star base on castors */}
          <path d="M250 820 Q240 780 290 772 L360 772 Q390 780 384 830 L376 1060 L262 1060 Z" fill="#26262C" />
          <path d="M268 800 L370 800" stroke="#3A3A44" strokeWidth={6} />
          <rect x={250} y={1060} width={220} height={40} rx={18} fill="#2E2E36" />
          <rect x={348} y={1100} width={22} height={110} fill="#4A4A52" />
          <path d="M240 1250 L358 1206 L480 1250 M300 1262 L358 1206 L420 1262" stroke="#3A3A42" strokeWidth={14} strokeLinecap="round" fill="none" />
          {[240, 300, 420, 480].map((cx) => <circle key={cx} cx={cx} cy={1262} r={14} fill="#1A1A1E" />)}
          {/* # legs: thighs forward under the desk, shins down, sneakers */}
          <Limb d="M380 1066 L560 1080 L580 1250" w={56} c={C.jeans} s={C.jeansS} />
          <path d="M556 1246 Q620 1240 640 1262 Q620 1278 556 1276 Z" fill="#E8E4DA" stroke="#9A968C" strokeWidth={3} />
          {/* # torso in the hoodie, leaning in toward the screen */}
          <path d="M310 1070 Q296 940 340 860 Q380 810 450 826 Q500 846 506 900 Q510 990 470 1074 Z" fill={C.hoodie} />
          <path d="M310 1070 Q296 940 340 860 Q330 960 370 1074 Z" fill={C.hoodieS} />
          <path d="M360 880 Q420 860 470 900" stroke={C.hoodieS} strokeWidth={6} fill="none" opacity={0.6} />
          {/* # hood bunched at the neck */}
          <path d="M360 840 Q400 800 452 828 Q440 860 400 864 Q370 860 360 840 Z" fill={C.hoodieS} />
          {/* # near arm reaching to the keyboard (sleeve + hand), lit edge from the screen */}
          <Limb d="M460 880 Q520 920 550 950 L640 950" w={46} c={C.hoodie} s={C.hoodieS} />
          <path d="M470 870 Q530 914 560 940" stroke="#8BFFC6" strokeWidth={4} fill="none" opacity={0.35} />
          <Hand x={662} y={946} rot={6} s={1.1} />
          <Head x={470} y={760} s={1.2} dir={1} face="focus" hair={[C.hairL, C.hairLH]} glasses rim="#8BFFC6" />
          {/* # screen light reflected in the glasses */}
          <rect x={496} y={728} width={30} height={10} rx={4} fill="#8BFFC6" opacity={0.5} />
        </g>
        {/* # dust in the lamp beam */}
        <Dust pts={scatter(22, 120, 740, 170, 200, 5)} />
      </g>
      {/* ---------- floor: planks, a rug, waste bin full of crumpled paper */}
      <rect x={0} y={1408} width={SW} height={SH - 1408} fill="url(#d-floor)" />
      {[1470, 1560, 1680, 1820].map((py) => <path key={py} d={`M0 ${py} L${SW} ${py}`} stroke="#1A0E08" strokeWidth={4} opacity={0.5} />)}
      <ellipse cx={420} cy={1500} rx={420} ry={70} fill="#6A2E28" opacity={0.75} /><ellipse cx={420} cy={1500} rx={380} ry={56} fill="none" stroke="#C8903A" strokeWidth={5} opacity={0.5} />
      <g>
        <path d="M120 1300 L210 1300 L200 1420 L130 1420 Z" fill="#4A4A54" />
        {[[140, 1290], [170, 1282], [196, 1294], [156, 1270]].map(([px, py], k) => <circle key={k} cx={px} cy={py} r={20} fill="#EDE6D6" stroke="#BDB4A0" strokeWidth={3} />)}
      </g>
      {/* ---------- FOREGROUND (out of focus): cables + a soda can bottom-left, a plant leaf top-right */}
      <Soft id="d-fg" blur={16}>
        <path d="M-20 1760 Q200 1700 380 1800 Q520 1880 700 1840" stroke="#0E0E12" strokeWidth={34} fill="none" />
        <rect x={60} y={1560} width={110} height={200} rx={20} fill="#B83A2E" /><rect x={60} y={1600} width={110} height={40} fill="#E8E2D0" />
        <path d="M980 -20 Q1080 140 1040 320 Q960 200 980 -20 Z M1080 60 Q960 160 900 330 Q1010 260 1080 60 Z" fill="#1E3A22" />
      </Soft>
      <Grade id="d-grade" tint="#FF9E4A" tintO={0.14} vig={0.7} />
      <Grain id="d" />
    </svg>
  )
}

// ============================================================ SHOT 2 — the front door at dusk
const Door: React.FC = () => (
  <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
    <defs>
      <linearGradient id="o-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A2458" /><stop offset="45%" stopColor="#8A4A7E" /><stop offset="80%" stopColor="#F08A62" /><stop offset="100%" stopColor="#FFC27A" /></linearGradient>
      <linearGradient id="o-wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#E7B48E" /><stop offset="55%" stopColor="#D49A78" /><stop offset="100%" stopColor="#A87264" /></linearGradient>
      <linearGradient id="o-inside" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFD9A0" /><stop offset="100%" stopColor="#E89A5A" /></linearGradient>
      <linearGradient id="o-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3E5A3A" /><stop offset="100%" stopColor="#1E2E1E" /></linearGradient>
    </defs>
    <rect width={SW} height={SH} fill="url(#o-sky)" />
    {/* ---------- BACKGROUND: palms against the sunset, power line */}
    <g fill="#2A1A36" opacity={0.9}>
      <path d="M880 1000 Q872 600 900 240 L912 242 Q890 600 896 1000 Z" />
      <path d="M906 240 Q840 200 760 230 Q840 216 904 254 Z M906 240 Q880 170 812 150 Q880 186 908 248 Z M906 240 Q960 180 1040 186 Q966 204 910 252 Z M906 240 Q990 236 1060 290 Q986 252 910 254 Z M906 240 Q918 184 906 130 Q928 186 912 246 Z" />
    </g>
    <path d="M-20 300 Q540 380 1100 290" stroke="#1A1226" strokeWidth={4} fill="none" opacity={0.8} />
    <Dust pts={scatter(10, 0, 40, 1080, 220, 9)} c="#FFFFFF" o={0.55} />
    {/* ---------- MIDDLE: stucco house front, terracotta roof edge */}
    <path d="M-20 470 L760 470 L760 1490 L-20 1490 Z" fill="url(#o-wall)" />
    <path d="M-40 430 L800 430 L780 490 L-40 490 Z" fill="#A8483A" />
    {Array.from({ length: 22 }, (_, k) => <path key={k} d={`M${-30 + k * 38} 490 Q${-11 + k * 38} 516 ${8 + k * 38} 490`} fill="#8A3A2E" />)}
    <rect x={-20} y={516} width={780} height={16} fill="#7A4A3A" opacity={0.35} />
    {/* # a lit window left of the door, with blinds */}
    <rect x={-10} y={760} width={150} height={260} fill="#FFD08A" /><g stroke="#E0A060" strokeWidth={6}>{[790, 820, 850, 880, 910, 940, 970, 1000].map((by) => <path key={by} d={`M-10 ${by} L140 ${by}`} />)}</g>
    <rect x={-10} y={760} width={150} height={260} fill="none" stroke="#F4E6D0" strokeWidth={14} />
    {/* # door frame + open door, warm hallway beyond (lamp, picture, stair rail) */}
    <rect x={190} y={700} width={400} height={790} fill="#F4E6D0" />
    <rect x={214} y={724} width={352} height={766} fill="url(#o-inside)" />
    <rect x={300} y={790} width={120} height={150} fill="#B0703A" /><rect x={312} y={802} width={96} height={126} fill="#6A8AB0" />
    <path d="M460 840 L520 840 L506 900 L474 900 Z" fill="#F4E0B0" /><rect x={486} y={900} width={8} height={160} fill="#6A4A2A" />
    <LightPool id="o-hall" x={490} y={870} rx={200} ry={200} color="#FFF0C0" o={0.6} />
    <path d="M214 1220 L566 1150 L566 1490 L214 1490 Z" fill="#C8804A" opacity={0.5} />
    {/* # the door itself swung inward (narrow, in shadow) */}
    <path d="M214 724 L280 744 L280 1470 L214 1490 Z" fill="#7A3A2E" /><path d="M226 1080 L240 1084" stroke="#E8C070" strokeWidth={8} strokeLinecap="round" />
    {/* # porch light by the door: bulb, glow, moths */}
    <rect x={624} y={760} width={46} height={70} rx={8} fill="#2A1E1A" /><rect x={632} y={770} width={30} height={50} rx={6} fill="#FFF1C0" />
    <LightPool id="o-porch" x={646} y={820} rx={420} ry={420} color="#FFD58A" o={0.55} />
    <Dust pts={[[610, 740, 3], [700, 770, 2.5], [680, 712, 3], [596, 800, 2]]} c="#2A1E1A" o={1} />
    {/* # porch floor tiles + two steps down to the path */}
    <path d="M-20 1490 L1100 1490 L1100 1600 L-20 1600 Z" fill="#C9A27E" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${k * 100} 1490 L${k * 100 - 30} 1600`} stroke="#A8805E" strokeWidth={3} />)}
    <rect x={-20} y={1600} width={1120} height={60} fill="#B48A66" /><rect x={-20} y={1660} width={1120} height={60} fill="#9C7656" />
    <rect x={-20} y={1720} width={1120} height={220} fill="url(#o-grass)" />
    {/* # the delivery car at the kerb, headlights on (far right, soft) */}
    <g opacity={0.95}>
      <path d="M770 1360 Q790 1290 860 1280 L1100 1280 L1100 1470 L770 1470 Z" fill="#3A3E5A" />
      <path d="M820 1300 L900 1300 L900 1350 L800 1350 Z" fill="#9AB0D0" opacity={0.6} />
      <circle cx={850} cy={1474} r={40} fill="#141420" /><circle cx={850} cy={1474} r={16} fill="#6A6A7A" />
      <ellipse cx={782} cy={1400} rx={18} ry={12} fill="#FFF6D0" /><LightPool id="o-head" x={760} y={1404} rx={140} ry={50} color="#FFF6D0" o={0.5} />
      <rect x={950} y={1250} width={110} height={34} rx={8} fill="#C8352B" />{/* # roof sign: a plain red delivery topper, no brand */}
    </g>
    {/* ---------- LASZLO in the doorway: grinning, both hands out for the boxes */}
    <g>
      <Limb d="M372 1240 L362 1470" w={54} c={C.jeans} s={C.jeansS} /><Limb d="M424 1240 L440 1470" w={54} c={C.jeans} s={C.jeansS} />
      <path d="M330 1468 Q356 1452 392 1462 L392 1486 L330 1486 Z" fill="#E8E4DA" /><path d="M420 1466 Q456 1452 496 1468 L496 1488 L420 1488 Z" fill="#E8E4DA" />
      <Limb d="M440 1010 Q470 1100 520 1134" w={42} c={C.hoodieS} s="#36412E" />
      <path d="M336 1250 Q320 1100 340 1000 Q380 950 440 958 Q490 980 488 1060 Q486 1160 470 1250 Z" fill={C.hoodie} />
      <path d="M336 1250 Q320 1100 340 1000 Q352 1120 380 1250 Z" fill={C.hoodieS} />
      <path d="M360 980 Q410 950 460 976 Q450 1004 410 1008 Q374 1004 360 980 Z" fill={C.hoodieS} />
      {/* # arms forward toward the driver */}
      <Limb d="M460 1000 Q520 1060 560 1110" w={44} c={C.hoodie} s={C.hoodieS} />
      <Hand x={572} y={1118} rot={-20} s={1.05} /><Hand x={534} y={1140} rot={-6} s={1.05} />
      <Head x={420} y={900} s={1.18} dir={1} face="grin" hair={[C.hairL, C.hairLH]} glasses rim="#FFE0A0" />
    </g>
    {/* ---------- THE DRIVER on the step, facing left, holding two stacked pizza boxes */}
    <g>
      <Limb d="M748 1250 L736 1470" w={52} c="#2A2A34" s="#1A1A22" /><Limb d="M800 1250 L812 1470" w={52} c="#2A2A34" s="#1A1A22" />
      <path d="M700 1468 Q726 1452 760 1462 L760 1486 L700 1486 Z" fill="#1A1A1E" /><path d="M790 1466 Q824 1452 860 1468 L860 1488 L790 1488 Z" fill="#1A1A1E" />
      <path d="M708 1256 Q690 1110 712 1010 Q748 960 808 968 Q858 990 856 1070 Q854 1170 840 1256 Z" fill={C.red} />
      <path d="M840 1256 Q856 1150 856 1070 Q858 990 808 968 Q842 1080 800 1256 Z" fill={C.redS} />
      <path d="M740 984 L770 1020 L800 980" stroke="#F4E6D0" strokeWidth={8} fill="none" />{/* # polo collar */}
      {/* # insulated delivery bag slung on the far shoulder */}
      <rect x={800} y={1040} width={110} height={130} rx={12} fill="#1E1E26" /><path d="M820 1040 Q820 980 790 970" stroke="#1E1E26" strokeWidth={10} fill="none" />
      {/* # the two pizza boxes, top box lid with a red stripe, steam curling up */}
      <g>
        <path d="M560 1102 L720 1084 L748 1112 L590 1132 Z" fill={C.box} /><path d="M590 1132 L748 1112 L748 1136 L590 1158 Z" fill={C.boxS} />
        <path d="M560 1102 L590 1132 L590 1158 L560 1128 Z" fill="#BFAE8C" />
        <path d="M556 1070 L716 1052 L744 1080 L586 1100 Z" fill={C.box} /><path d="M586 1100 L744 1080 L744 1102 L586 1124 Z" fill={C.boxS} />
        <path d="M556 1070 L586 1100 L586 1124 L556 1096 Z" fill="#BFAE8C" />
        <path d="M600 1072 L700 1062" stroke={C.red} strokeWidth={9} strokeLinecap="round" />
        <path d="M630 1050 Q616 1010 636 980 Q652 952 640 920 M672 1046 Q686 1010 670 978 Q658 954 672 924" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" />
      </g>
      <Limb d="M716 1010 Q690 1070 720 1110" w={42} c={C.red} s={C.redS} />
      <Hand x={724} y={1118} rot={160} s={1.05} />
      <Head x={770} y={906} s={1.16} dir={-1} face="smile" hair={['#1A1410', '#3A2A20']} cap={[C.red, C.redS]} beard rim="#FFD08A" />
    </g>
    {/* ---------- FOREGROUND (out of focus): hibiscus bush bottom-left, a potted palm right */}
    <Soft id="o-fg" blur={18}>
      <path d="M-60 1980 Q-40 1640 120 1600 Q280 1580 340 1760 Q360 1900 300 1980 Z" fill="#24402A" />
      {[[60, 1680], [180, 1640], [250, 1760], [120, 1800]].map(([fx, fy], k) => <circle key={k} cx={fx} cy={fy} r={34} fill="#E8405A" />)}
      <path d="M940 1980 L960 1760 L1080 1760 L1100 1980 Z" fill="#8A4A2E" />
      <path d="M1010 1760 Q900 1600 840 1580 Q960 1610 1020 1740 Q1060 1560 1130 1520 Q1080 1640 1040 1760 Z" fill="#2E5A34" />
    </Soft>
    <Grade id="o-grade" tint="#FF7A5A" tintO={0.12} vig={0.62} top="#5A3A8A" />
    <Grain id="o" />
  </svg>
)

// ============================================================ SHOT 3 — inside the PC: the guessing machine
const Inside: React.FC = () => {
  const VX = 540, VY = 640 // # vanishing point of the circuit-board floor
  const codes = ['8f3a91c7e2b4…', 'c41d0e9a77f2…', '5b2e8810d4ac…', 'e09f3c6b1a58…', '1a7cc4f09e3d…']
  return (
    <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
      <defs>
        <linearGradient id="i-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#06161A" /><stop offset="55%" stopColor="#0C2A2C" /><stop offset="100%" stopColor="#0A1E20" /></linearGradient>
        <linearGradient id="i-pcb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0E3A2C" /><stop offset="100%" stopColor="#0A5A3A" /></linearGradient>
        <linearGradient id="i-brass" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#8A5A22" /><stop offset="40%" stopColor="#E8B45A" /><stop offset="100%" stopColor="#7A4A1A" /></linearGradient>
        <linearGradient id="i-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3A4A52" /><stop offset="45%" stopColor="#9AB0B8" /><stop offset="100%" stopColor="#2A363C" /></linearGradient>
        <linearGradient id="i-cap" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#1A2A5A" /><stop offset="45%" stopColor="#4A6AC0" /><stop offset="100%" stopColor="#141E44" /></linearGradient>
        <radialGradient id="i-gold" cx="0.5" cy="0.5" r="0.6"><stop offset="0%" stopColor="#FFF4C0" /><stop offset="100%" stopColor="#FFB43A" /></radialGradient>
      </defs>
      <rect width={SW} height={SH} fill="url(#i-bg)" />
      {/* ---------- BACKGROUND: RAM sticks like distant towers, haze */}
      <g opacity={0.55}>
        {[[120, 250, 60, 420], [210, 300, 50, 360], [830, 260, 60, 410], [920, 320, 46, 340]].map(([x, y, w, h], k) =>
          <g key={k}><rect x={x} y={y} width={w} height={h} fill="#0E4A3A" /><g fill="#1A1A1E">{Array.from({ length: 6 }, (_, j) => <rect key={j} x={x + 8} y={y + 20 + j * (h / 7)} width={w - 16} height={h / 10} />)}</g>
            <rect x={x} y={y} width={w} height={h} fill="none" stroke="#3AD08A" strokeWidth={2} opacity={0.5} /></g>)}
      </g>
      <LightPool id="i-haze" x={540} y={620} rx={700} ry={260} color="#3AE0A0" o={0.18} />
      {/* ---------- MIDDLE: circuit-board floor in perspective with glowing traces */}
      <path d={`M-200 ${SH} L${VX - 60} ${VY} L${VX + 60} ${VY} L${SW + 200} ${SH} Z`} fill="url(#i-pcb)" />
      <rect x={0} y={VY} width={SW} height={SH - VY} fill="url(#i-pcb)" opacity={0.85} />
      <g stroke="#3AF0A0" strokeWidth={3} opacity={0.55}>
        {Array.from({ length: 15 }, (_, k) => { const bx = -400 + k * 135; return <path key={k} d={`M${VX + (bx - VX) * 0.05} ${VY + 4} L${bx} ${SH}`} /> })}
      </g>
      <g stroke="#2AC080" strokeWidth={2} opacity={0.35}>{[700, 780, 890, 1040, 1240, 1500, 1800].map((y) => <path key={y} d={`M0 ${y} L${SW} ${y}`} />)}</g>
      {/* # pulses of electricity racing along two traces toward the machine */}
      {[[-140, 1920, 0.62], [1220, 1920, 0.7]].map(([bx, by, t], k) => {
        const px = bx + (VX - bx) * t * 0.9, py = by + (VY - by) * t * 0.9
        return <g key={k}><circle cx={px} cy={py} r={16} fill="#B0FFE0" /><circle cx={px} cy={py} r={46} fill="#5AFFC0" opacity={0.25} /></g>
      })}
      {/* # capacitors: tall cans on the left and right, with lit tops */}
      {[[40, 760, 130, 520], [210, 900, 90, 330], [890, 780, 140, 500], [800, 960, 80, 260]].map(([x, y, w, h], k) =>
        <g key={k}><rect x={x} y={y} width={w} height={h} fill="url(#i-cap)" /><ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={w * 0.18} fill="#9AB6F0" />
          <path d={`M${x + w * 0.3} ${y - w * 0.06} L${x + w * 0.7} ${y + w * 0.06} M${x + w * 0.7} ${y - w * 0.06} L${x + w * 0.3} ${y + w * 0.06}`} stroke="#3A4A8A" strokeWidth={4} />
          <ellipse cx={x + w / 2} cy={y + h} rx={w / 2} ry={w * 0.18} fill="#0A1430" /></g>)}
      {/* ---------- THE GUESSING MACHINE (centre): hopper with the block crate, number counter, gears, output slot */}
      <g>
        {/* # body */}
        <path d="M330 700 L750 700 L790 1220 L290 1220 Z" fill="url(#i-steel)" />
        <path d="M290 1220 L790 1220 L770 1260 L310 1260 Z" fill="#1E2A30" />
        {[760, 1140].map((ry) => <path key={ry} d={`M${330 - (ry - 700) * 0.077} ${ry} L${750 + (ry - 700) * 0.077} ${ry}`} stroke="#5A6E78" strokeWidth={6} />)}
        {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={346 + k * 43} cy={730} r={6} fill="#C8D8E0" />)}
        {/* # hopper on top holding the block: a wooden crate full of payment slips */}
        <path d="M380 700 L700 700 L650 600 L430 600 Z" fill="url(#i-brass)" />
        <g transform="translate(540 520)">
          <path d="M-120 -40 L120 -40 L110 80 L-110 80 Z" fill="#9A6238" /><path d="M-120 -40 L120 -40 L110 -10 L-114 -10 Z" fill="#B07444" />
          {[-80, -10, 60].map((sx) => <path key={sx} d={`M${sx} -10 L${sx + 6} 80`} stroke="#6A3A22" strokeWidth={6} />)}
          {/* # payment slips peeking out */}
          {[[-90, -70, -14], [-40, -82, 6], [10, -76, -4], [60, -70, 12], [-20, -96, 18]].map(([sx, sy, r], k) =>
            <g key={k} transform={`translate(${sx} ${sy}) rotate(${r})`}><rect x={-26} y={-30} width={52} height={66} fill="#F4EEDC" /><path d="M-16 -16 L16 -16 M-16 -4 L10 -4 M-16 8 L14 8" stroke="#8A8270" strokeWidth={3} /></g>)}
        </g>
        {/* # the number counter: odometer drums under a glass window (the number it keeps changing) */}
        <rect x={380} y={790} width={320} height={110} rx={14} fill="#0E1418" /><rect x={392} y={802} width={296} height={86} rx={8} fill="#1A2228" />
        {['4', '1', '8', '3', '9', '2', '0'].map((d, k) => (
          <g key={k}><rect x={400 + k * 41} y={808} width={36} height={74} rx={4} fill="#EDE6D2" /><path d={`M${400 + k * 41} 845 L${436 + k * 41} 845`} stroke="#B8AE94" strokeWidth={2} />
            <text x={418 + k * 41} y={862} fontSize={50} fontFamily="Courier New, monospace" fontWeight={700} fill="#1A1A1A" textAnchor="middle">{d}</text></g>))}
        <path d="M394 806 Q540 796 686 806 L686 830 Q540 818 394 830 Z" fill="#FFFFFF" opacity={0.08} />
        {/* # gears turning on the side panel */}
        {[[440, 1010, 56, 10], [560, 980, 38, 8], [640, 1050, 64, 12]].map(([gx, gy, r, n], k) => (
          <g key={k} transform={`translate(${gx} ${gy}) rotate(${k * 12})`}>
            {Array.from({ length: n }, (_, j) => <rect key={j} x={-r * 0.14} y={-r - 12} width={r * 0.28} height={24} fill="url(#i-brass)" transform={`rotate(${(360 / n) * j})`} />)}
            <circle r={r} fill="url(#i-brass)" /><circle r={r * 0.45} fill="#5A3A14" /><circle r={r * 0.18} fill="#E8B45A" />
          </g>))}
        {/* # output slot glowing orange */}
        <rect x={430} y={1150} width={220} height={30} rx={8} fill="#1A0E06" /><rect x={440} y={1158} width={200} height={14} rx={6} fill="#FFB43A" opacity={0.9} />
        <LightPool id="i-slot" x={540} y={1166} rx={240} ry={70} color="#FFB43A" o={0.5} />
        {/* # power cable from the left with a little arc of electricity */}
        <path d="M-20 1080 Q140 1060 296 1100" stroke="#1A1A20" strokeWidth={26} fill="none" /><path d="M-20 1080 Q140 1060 296 1100" stroke="#3A3A44" strokeWidth={8} fill="none" transform="translate(0 -6)" />
        <path d="M290 1080 L270 1050 L296 1046 L276 1010" stroke="#BFFFEA" strokeWidth={5} fill="none" strokeLinejoin="round" />
      </g>
      {/* ---------- code cards flying out of the slot in an arc (wrong guesses, dull red edge) */}
      {codes.map((c, k) => {
        const t = (k + 1) / (codes.length + 1)
        const x = 560 + Math.sin(t * Math.PI) * 360 * (k % 2 ? 1 : -1) * 0.9, y = 1160 - Math.sin(t * Math.PI) * 420 + t * 220
        return (
          <g key={k} transform={`translate(${x} ${y}) rotate(${(k % 2 ? 1 : -1) * (14 + k * 6)})`} opacity={0.9}>
            <rect x={-110} y={-36} width={220} height={72} rx={8} fill="#E8E0CC" stroke="#C0504A" strokeWidth={4} />
            <text x={0} y={10} fontSize={26} fontFamily="Courier New, monospace" fontWeight={700} fill="#5A4A3A" textAnchor="middle">{c}</text>
          </g>)
      })}
      {/* # crumpled wrong guesses piled on the board */}
      {[[150, 1560, 44], [230, 1600, 52], [110, 1650, 40], [920, 1580, 48], [990, 1640, 40], [850, 1660, 36], [310, 1680, 34]].map(([px, py, r], k) =>
        <g key={k}><path d={`M${px - r} ${py} Q${px - r * 0.6} ${py - r} ${px} ${py - r * 0.9} Q${px + r} ${py - r * 0.7} ${px + r * 0.9} ${py} Q${px + r * 0.5} ${py + r * 0.8} ${px - r * 0.2} ${py + r * 0.7} Q${px - r} ${py + r * 0.5} ${px - r} ${py} Z`} fill="#F2ECDC" stroke="#B8AE96" strokeWidth={3} />
          <path d={`M${px - r * 0.5} ${py - r * 0.2} L${px + r * 0.3} ${py + r * 0.1} M${px - r * 0.1} ${py - r * 0.6} L${px + r * 0.2} ${py + r * 0.4}`} stroke="#A89E86" strokeWidth={3} /></g>)}
      {/* ---------- THE WINNER: one golden card flying toward camera, code starting with a row of zeros */}
      <g transform="translate(560 1020) rotate(-6)">
        <circle r={300} fill="#FFD27A" opacity={0.14} /><circle r={190} fill="#FFE6A0" opacity={0.2} />
        {Array.from({ length: 12 }, (_, k) => <path key={k} d="M0 0 L-18 -420 L18 -420 Z" fill="#FFE6A0" opacity={0.12} transform={`rotate(${k * 30})`} />)}
        <rect x={-250} y={-74} width={500} height={148} rx={16} fill="url(#i-gold)" stroke="#FFF6D6" strokeWidth={6} />
        <text x={0} y={18} fontSize={56} fontFamily="Courier New, monospace" fontWeight={700} fill="#3A2408" textAnchor="middle" letterSpacing={1}>
          <tspan fill="#B4280E">0000000</tspan>a3f9…</text>
      </g>
      {/* # sparks around the winning card */}
      <Dust pts={scatter(26, 260, 820, 600, 420, 11)} c="#FFE6A0" o={0.9} />
      {/* ---------- FOREGROUND (out of focus): a heatsink edge left, a cable bundle bottom-right */}
      <Soft id="i-fg" blur={18}>
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-40 + k * 34} y={1300 - k * 10} width={18} height={700} fill="#5A6E78" />)}
        <path d="M760 2000 Q900 1760 1120 1720" stroke="#1A1A22" strokeWidth={70} fill="none" />
        <path d="M800 2000 Q940 1800 1120 1790" stroke="#C83A2E" strokeWidth={26} fill="none" />
      </Soft>
      <Grade id="i-grade" tint="#3AE0A0" tintO={0.1} vig={0.75} />
      <Grain id="i" />
    </svg>
  )
}

export const PizzaFilmTest: React.FC<{ shot: string }> = ({ shot }) =>
  shot === 'door' ? <Door /> : shot === 'inside' ? <Inside /> : <Desk />
