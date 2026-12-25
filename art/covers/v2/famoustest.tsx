// # review sheet for the rebuilt famous faces (not a real cover): row 1 signature look, row 2 shocked
import React from 'react'
import { CoverCanvas } from '../kit'
import { v2, Bg } from './kit'
import { Famous, type Who } from './famous'
const ALL: Who[] = ['buffett', 'musk', 'jensen', 'zuck', 'bezos', 'altman']
export const FAMOUS_TEST = { ...v2('long', 'FAMOUS TEST', 'famous-test', 'review sheet', () => (
  <CoverCanvas canvas="wide" emblem="none">
    <Bg c="wide" id="ft" top="#F4E6C8" bottom="#E2C99A" />
    {ALL.map((w, k) => <g key={w}>
      <Famous who={w} x={160 + k * 320} y={470} s={0.36} />
      <Famous who={w} mood="shocked" x={160 + k * 320} y={960} s={0.36} />
    </g>)}
  </CoverCanvas>
)) }
