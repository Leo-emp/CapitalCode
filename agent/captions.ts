// ============================================================
// CAPTIONS — big word-by-word captions for Shorts: 1–3 words per
// card, the word being spoken highlighted (times in seconds)
// ============================================================
export type CaptionWord = { text: string; s: number; e: number }
export type CaptionChunk = { s: number; e: number; words: CaptionWord[]; bar?: boolean }

// # 1–3 words per caption card, ≤ 18 characters, a new card after a pause; times relative to t0
export const captionChunks = (toks: CaptionWord[], t0 = 0, maxWords = 3, maxChars = 18): CaptionChunk[] => {
  const out: CaptionChunk[] = []
  let cur: CaptionWord[] = []
  const flush = () => { if (cur.length) out.push({ s: cur[0].s - t0, e: cur[cur.length - 1].e - t0, words: cur.map((w) => ({ ...w, s: w.s - t0, e: w.e - t0 })) }); cur = [] }
  for (const t of toks) {
    const text = [...cur, t].map((w) => w.text).join(' ')
    const pause = cur.length ? t.s - cur[cur.length - 1].e > 0.35 : false
    if (cur.length && (cur.length >= maxWords || text.length > maxChars || pause)) flush()
    cur.push(t)
  }
  flush()
  return out
}

// # owner 2026-11-20 (story Shorts): the big word captions covered the drawing ("BECAUSE" over the lap).
// # Story Shorts get a SMALL subtitle bar instead (like the liked chicken-fable ref): a short phrase
// # (≤ 7 words, ≤ 38 chars), broken at sentence/clause ends and pauses, drawn low under the action.
// # owner 2026-11-22 (airport Short): "the caption is late, not synced with voiceover". The word data matched the
// # voice to ~0.1 s, but a word that only appears AT its spoken onset reads late to the eye — so every bar word
// # (and its phrase) shows BAR_LEAD seconds before it is spoken, like broadcast subtitles.
export const BAR_LEAD = 0.25
export const barChunks = (toks: CaptionWord[], t0 = 0, maxWords = 7, maxChars = 38): CaptionChunk[] => {
  const out: CaptionChunk[] = []
  let cur: CaptionWord[] = []
  // # lead applied here: shift = t0 + BAR_LEAD, never before 0
  const at = (x: number) => Math.max(0, x - t0 - BAR_LEAD)
  const flush = () => { if (cur.length) out.push({ s: at(cur[0].s), e: at(cur[cur.length - 1].e), bar: true, words: cur.map((w) => ({ ...w, s: at(w.s), e: at(w.e) })) }); cur = [] }
  for (const t of toks) {
    const text = [...cur, t].map((w) => w.text).join(' ')
    const last = cur[cur.length - 1]
    const pause = last ? t.s - last.e > 0.35 : false
    const stop = last ? /[.?!]$/.test(last.text) || (/[,;:]$/.test(last.text) && cur.length >= 3) : false
    if (cur.length && (cur.length >= maxWords || text.length > maxChars || pause || stop)) flush()
    cur.push(t)
  }
  flush()
  return out
}
// # the caption style a job gets: story Shorts → small bar, other Shorts → big word cards
export const jobCaptions = (job: object, toks: CaptionWord[]) => ((job as { story?: unknown }).story === true ? barChunks(toks) : captionChunks(toks))
