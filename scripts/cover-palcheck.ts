// # usage: npx tsx scripts/cover-palcheck.ts <background hex>  → every palette scored for that cover; recent ones marked
import { PALS, LOG, RECENT, score } from '../art/covers/v2/palette'
const bg = process.argv[2]
const recent = new Set(LOG.slice(-RECENT).map((l) => l.pal))
PALS.map((p) => ({ id: p.id, ...score(p, bg) })).sort((a, b) => b.s - a.s)
  .forEach((r) => console.log(String(r.s).padStart(3), recent.has(r.id) ? 'RECENT ' : '       ', r.id.padEnd(14), r.why.join(', ')))
