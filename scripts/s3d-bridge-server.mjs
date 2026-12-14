// scripts/s3d-bridge-server.mjs
// -----------------------------------------------------------------------------
// Blender bridge, step 1: record every frame of an S3D composition.
//   node scripts/s3d-bridge-server.mjs <jobDir> <compositionId> [--frames=A-B] [--port=7788]
// Starts a tiny HTTP server, then runs a Remotion render with input prop s3dMode="dump" (one tab,
// so ids stay stable). The <Dumper/> in each frame POSTs the scene; we write:
//   <job>/bridge/frames/<frame>.json   objects (id, geometry, materials, matrix), lights, camera, bg
//   <job>/bridge/geos/<id>.json        geometry arrays (base64), once
//   <job>/bridge/texs/<id>.png         texture pictures, once per texture version
// Material states ride inside the frame where they first appear or change.
// -----------------------------------------------------------------------------
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'

const [job, comp, ...rest] = process.argv.slice(2)
const opt = Object.fromEntries(rest.map((a) => a.replace(/^--/, '').split('=')))
const port = Number(opt.port ?? 7788)
const out = path.join(job, 'bridge')
for (const d of ['frames', 'geos', 'texs']) fs.mkdirSync(path.join(out, d), { recursive: true })
let n = 0

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') { res.setHeader('Access-Control-Allow-Headers', '*'); res.end(); return }
  if (req.method !== 'POST') { res.statusCode = 404; res.end(); return }
  const chunks = []
  req.on('data', (c) => chunks.push(c))
  req.on('end', () => {
    try {
      const d = JSON.parse(Buffer.concat(chunks).toString('utf8'))
      for (const [id, g] of Object.entries(d.geos)) {
        const f = path.join(out, 'geos', id + '.json')
        if (!fs.existsSync(f)) fs.writeFileSync(f, JSON.stringify(g))
      }
      for (const [id, t] of Object.entries(d.texs)) {
        const f = path.join(out, 'texs', id + '.png')
        if (!fs.existsSync(f)) fs.writeFileSync(f, Buffer.from(t.png.split(',')[1], 'base64'))
      }
      delete d.geos; delete d.texs
      fs.writeFileSync(path.join(out, 'frames', String(d.frame).padStart(5, '0') + '.json'), JSON.stringify(d))
      if (++n % 50 === 0) console.log(`recorded ${n} frames (last ${d.frame}, ${d.objs.length} objects)`)
      res.end('ok')
    } catch (e) { console.error('bad post', e); res.statusCode = 500; res.end('err') }
  })
})

server.listen(port, '127.0.0.1', () => {
  console.log(`bridge server on ${port} -> ${out}`)
  // # props via a file: no shell quoting of JSON on Windows
  const propsFile = path.join(out, 'props.json'); fs.writeFileSync(propsFile, JSON.stringify({ s3dMode: 'dump', bridgePort: port }))
  const args = ['remotion', 'render', 'art/s3d/index.tsx', comp, path.join(out, 'throwaway.mp4'),
    `--props=${propsFile}`, '--concurrency=1', '--scale=0.25', '--gl=angle',
    '--timeout=180000', '--log=error', '--muted', '--codec=h264']
  if (opt.frames) args.push(`--frames=${opt.frames}`)
  const p = spawn('npx', args, { stdio: 'inherit', shell: true })
  p.on('exit', (code) => {
    console.log(`RESULT_JSON: ${JSON.stringify({ ok: code === 0, frames: n, out })}`)
    try { fs.rmSync(path.join(out, 'throwaway.mp4'), { force: true }) } catch { /* fine */ }
    server.close(); process.exit(code ?? 1)
  })
})
