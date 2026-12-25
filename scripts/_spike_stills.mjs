// Render several stills of one composition from a single bundle
import { bundle } from '@remotion/bundler'
import { selectComposition, renderStill } from '@remotion/renderer'
import path from 'node:path'
const [entry, id, outDir, ...frames] = process.argv.slice(2)
const serveUrl = await bundle({ entryPoint: path.resolve(entry) })
const composition = await selectComposition({ serveUrl, id })
for (const f of frames) {
  await renderStill({ serveUrl, composition, frame: Number(f), output: path.join(outDir, `f${f}.png`) })
  console.log('still', f)
}
