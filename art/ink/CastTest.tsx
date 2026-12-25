// # quick look-check sheet for the ink cast (all looks + key poses/faces)
import React from 'react'
import { useCurrentFrame } from 'remotion'
import { InkDefs, PAPER, C } from './kit'
import { Actor, POSES, type Face } from './you'
export const InkCastTest: React.FC = () => {
  const f = useCurrentFrame()
  const row1: [string, string, Face][] = [['hero', 'idle', 'smile'], ['hero', 'wave', 'grin'], ['hero', 'shock', 'shock'], ['hero', 'shrug', 'worried']]
  const row2: [string, string, Face][] = [['buyer', 'present', 'smug'], ['roomie', 'point', 'smile'], ['worker', 'cheer', 'grin'], ['hero', 'thumbs', 'cool']]
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <InkDefs />
    <rect width={1080} height={1920} fill={PAPER} />
    <rect y={0} width={1080} height={960} fill={C.sky} /><rect y={760} width={1080} height={200} fill={C.grass} />
    <rect y={960} width={1080} height={960} fill={C.sky2} /><rect y={1720} width={1080} height={200} fill={C.grass2} />
    {row1.map(([l, p, fc], i) => <Actor key={i} look={l as 'you'} pose={POSES[p]} face={fc} x={140 + i * 270} y={900} s={0.62} f={f} seed={i} talk={i === 0 ? 1 : 0} />)}
    {row2.map(([l, p, fc], i) => <Actor key={i} look={l as 'you'} pose={POSES[p]} face={fc} x={140 + i * 270} y={1860} s={0.62} f={f} seed={i + 5} />)}
  </svg>
}
