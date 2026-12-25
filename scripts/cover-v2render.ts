// # render any list of cover ids to temp/v2covers/<id>.png  (usage: npx tsx scripts/cover-v2render.ts id1 id2 ...)
import { renderStills } from '../agent/render'
;(async () => {
  for (const id of process.argv.slice(2)) { const [p] = await renderStills('Cover', { id }, [0], 'temp/v2covers', id); console.log('ok', p) }
  process.exit(0)
})()
