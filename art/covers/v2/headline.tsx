// # headline drawn with a palette from palette.ts (main colour on line 1, accent on the last line)
import React from 'react'
import { Words, type Line } from '../words'
import { pal } from './palette'
export const Head: React.FC<{ p: string; lines: Line[]; x: number; y: number; r?: number }> = ({ p, lines, x, y, r = -2 }) => {
  const P = pal(p)
  return <Words lines={lines.map((l, k) => ({ ...l, color: l.color ?? (k === lines.length - 1 && lines.length > 1 ? P.accent : P.main) }))} x={x} y={y} rotate={r} ring={P.ring} outline={P.outline} />
}
