// ============================================================
// "7 Realistic Ways to Earn Passive Income" (2026-12-21) — the NUMBER CARDS.
// Each "Number N. <title>" is one shot: you walk up to door N of the atrium from the hook; on the number the brass
// plate lights, on the title you pull the door open and that way's own little world glows inside (a callback to the
// hook's seven doors, so the viewer always knows where we are in the list). Every card changes wall tint, side,
// neighbours and camera move so the seven never look the same.
// ============================================================
import React from 'react'
import { clamp01 } from '../kit'
import { act, Cast, Shot, Grade, type At } from '../story/kit'
import { INK, GOLD, GOLD_D, GOLD_L, CREAM, PLUM, TEAL, pop, spring, push, Label, NumDoor, Plant, Picture } from './props'

export type CardProps = {
  f: number; n: number; num: number; title: number; next: number
  name: string; c: string; tint: string; side: 'L' | 'R'; inside: React.ReactNode; id: string; nameBg?: string
}

const DOOR_C = ['#F0675A', '#2E9C9A', '#D29A2E', '#7A6AC8', '#3FA172', '#E27FB0', '#26304F']

export const Card: React.FC<CardProps> = ({ f, n, num, title, next, name, c, tint, side, inside, id, nameBg = GOLD }) => {
  const L = side === 'L'
  // # you stand beside the door: look at it, then pull it open on the title word
  const hero: At = { x: L ? 250 : 830, y: 1440, scale: 1.18 }
  const pose = act(f, [[num, 'lookFar', 'smiling'], [title, 'pull', 'smiling'], [title + 10, 'present', 'smiling']])
  const open = pop(f, title, 12)
  const lit = pop(f, num + 3, 8)
  // # each card pushes in from its own side (calm, varied)
  const cam = push(f, num, next, L ? 600 : 480, 960, 1.0, 1.07)
  return <Shot cam={cam}>
    <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={PLUM} /><stop offset="0.55" stopColor={tint} /><stop offset="1" stopColor="#FFE2C8" /></linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={GOLD_L} stopOpacity={0.7} /><stop offset="1" stopColor={GOLD_L} stopOpacity={0} /></radialGradient></defs>
    {/* atrium wall: panelled, with a cornice, sconces and the neighbouring doors cut off at the frame edges */}
    <rect x={0} y={0} width={1080} height={1330} fill={`url(#${id}-w)`} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 96 + 30} 0 V1330`} stroke="#FFFFFF" strokeOpacity={0.06} strokeWidth={30} />)}
    <rect x={0} y={150} width={1080} height={26} fill={CREAM} stroke={INK} strokeWidth={4} />
    <rect x={0} y={176} width={1080} height={14} fill="#000" opacity={0.1} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 120 + 20} y={1030} width={90} height={260} rx={6} fill="none" stroke="#000" strokeOpacity={0.1} strokeWidth={5} />)}
    {/* neighbours: door n-1 and n+1 peeking in at the edges, dim and shut */}
    {n > 1 && <NumDoor id={`${id}-dl`} x={-60} y={1330} s={1.25} n={n - 1} c={DOOR_C[n - 2]} />}
    {n < 7 && <NumDoor id={`${id}-dr`} x={1140} y={1330} s={1.25} n={n + 1} c={DOOR_C[n]} />}
    {/* a framed picture and sconces either side of the hero door */}
    <Picture x={L ? 860 : 220} y={520} w={170} h={130} art={n % 2 ? 'sun' : 'boat'} />
    {[300, 780].map((sx) => <g key={sx} transform={`translate(${sx} 760)`}><rect x={-8} y={0} width={16} height={34} fill={GOLD_D} stroke={INK} strokeWidth={3} /><path d="M-24 0 L24 0 L15 -34 L-15 -34Z" fill={GOLD_L} stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-10} rx={70} ry={48} fill={GOLD_L} opacity={0.22} /></g>)}
    {/* floor: planks + runner leading to the door */}
    <rect x={0} y={1330} width={1080} height={590} fill="#A86C44" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 170} 1920 L${380 + i * 40} 1330`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}
    <path d="M330 1920 L430 1330 L650 1330 L750 1920Z" fill={TEAL} stroke={INK} strokeWidth={5} />
    <path d="M372 1920 L452 1330 M708 1920 L628 1330" stroke={GOLD} strokeWidth={8} strokeDasharray="20 14" />
    <rect x={0} y={1324} width={1080} height={20} fill={CREAM} stroke={INK} strokeWidth={4} />
    {/* light spilling out across the floor once the door opens */}
    {open > 0 && <path d="M400 1330 L680 1330 L860 1920 L220 1920Z" fill={GOLD_L} opacity={0.32 * open} />}
    <ellipse cx={540} cy={1000} rx={420} ry={520} fill={`url(#${id}-glow)`} opacity={0.5 * lit + 0.5 * open} />
    {/* THE door */}
    <NumDoor id={`${id}-d`} x={540} y={1330} s={1.5} n={n} c={c} glow={lit} open={0.92 * open} inside={inside} />
    <Plant x={L ? 980 : 100} y={1380} s={1.25} pot={L ? CREAM : TEAL} />
    <Cast who="hero" pose={pose} at={hero} f={f} flip={!L} />
    {/* the way's name on a brass sign under the number (≤3 words) */}
    <Label x={540} y={430} text={name} bg={nameBg} s={1.05 * clamp01(spring(f, title + 4, 12))} o={pop(f, title + 4, 6)} />
    <Grade id={`${id}-g`} tint="#FFC890" tintO={0.05} vig={0.36} />
  </Shot>
}
