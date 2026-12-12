// ============================================================
// Job formats for `cc new` flags. Each Short format sets its own word range
// (job.json "shortWords") and a "format" the skill routes on.
//   --hero  Hero Explains Short (owner 2026-12-06)   120–300 words
//   --ink   Ink Short (owner 2026-12-11, ref5 style) 170–250 words
//   --s3d   3D Shorts studio (owner 2026-12-12, ref7 style), 1:00–2:30 → 150–420 words
//   --short plain Short (2–3 min, script gate's own range)
// ============================================================
export type FormatChoice = { short: boolean; fields: { format?: string; shortWords?: [number, number] } }

export function formatFields(a: string[]): FormatChoice {
  if (a.includes('--s3d')) return { short: true, fields: { format: 's3d', shortWords: [150, 420] } }
  if (a.includes('--ink')) return { short: true, fields: { format: 'ink', shortWords: [170, 250] } }
  if (a.includes('--hero')) return { short: true, fields: { format: 'hero-explains', shortWords: [120, 300] } }
  return { short: a.includes('--short'), fields: {} }
}
