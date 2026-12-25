// ============================================================
// AZURE SYNTH — Andrew Dragon HD, plain reading. Writes a 24 kHz
// mono wav and returns word timings with each word's character
// offset in the ORIGINAL text (SSML escaping is mapped back).
// The key is read from .env.local and never printed.
// ============================================================
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import * as sdk from 'microsoft-cognitiveservices-speech-sdk'
import { ENV_FILE } from './paths'
import { CALM_NUMBERS, VOICE, type Synth, type SynthWord } from './voice'

// # Read KEY=VALUE pairs from .env.local (no printing, no logging)
export const readEnv = (file = ENV_FILE): Record<string, string> => {
  if (!existsSync(file)) return {}
  const out: Record<string, string> = {}
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
  return out
}

// # Escape text for SSML and keep a map: escaped index → original index
export const escapeWithMap = (text: string): { xml: string; back: number[] } => {
  const ents: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
  let xml = ''
  const back: number[] = []
  for (let i = 0; i < text.length; i++) {
    const piece = ents[text[i]] ?? text[i]
    for (let k = 0; k < piece.length; k++) back.push(i)
    xml += piece
  }
  back.push(text.length)
  return { xml, back }
}

// # CALM NUMBERS (owner 2026-11-24: "when it says numbers it sound high note compared to other words… not sudden high key").
// # Tested on the Andrew HD voice: plain numbers come out +1…+4.5 semitones and ~+3 dB above the words around them;
// # wrapped in <emphasis level="reduced"> they sit on the same note (within ±1 st, ~+1 dB). We wrap every number phrase
// # ("2023", "$2.4", "800 million dollars", "52.8 percent") and keep a map xml index → text index so word offsets stay right.
const NUM_PHRASE = /\$?\d+(?:,\d{3})*(?:\.\d+)?%?(?:\s+(?:hundred|thousand|million|billion|trillion|percent|dollars|years?))*(?=[\s.,!?;:]|$)/g
// # OWNER 2026-12-02: "dont add the calm reading… now its too soft. just normal" → OFF by default.
// # Set CC_CALM_NUMBERS=1 to bring it back for one run. With it off, the text is only XML-escaped.
export const calmNumbersXml = (text: string, calm = CALM_NUMBERS): { xml: string; back: number[] } => {
  const ents: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
  const opens = new Map<number, number>()   // # text index → end index of a number phrase starting there
  if (calm) for (const m of text.matchAll(NUM_PHRASE)) opens.set(m.index!, m.index! + m[0].length)
  const OPEN = '<emphasis level="reduced">', CLOSE = '</emphasis>'
  let xml = '', closeAt = -1
  const back: number[] = []
  const put = (piece: string, idx: number) => { for (let k = 0; k < piece.length; k++) back.push(idx); xml += piece }
  for (let i = 0; i < text.length; i++) {
    if (i === closeAt) { put(CLOSE, i); closeAt = -1 }
    if (closeAt < 0 && opens.has(i)) { put(OPEN, i); closeAt = opens.get(i)! }
    put(ents[text[i]] ?? text[i], i)
  }
  if (closeAt >= 0) put(CLOSE, text.length)
  back.push(text.length)
  return { xml, back }
}

// # Pin each word event to a real token of `text`: the nearest token start at or
// # after the previous one (Azure's offsets drift ±1 around entities/numbers).
// # Skipped tokens are jumped over; extra events past the end are dropped.
export const snapWords = (text: string, events: { at: number; s: number; e: number }[]): SynthWord[] => {
  const tokens = [...text.matchAll(/\S+/g)].map((m) => ({ start: m.index!, w: m[0].replace(/^["“(]+|[.,!?;:"”)]+$/g, '') }))
  const out: SynthWord[] = []
  let from = 0
  for (const ev of events) {
    let best = -1
    for (let i = from; i < tokens.length; i++) {
      if (best < 0 || Math.abs(tokens[i].start - ev.at) < Math.abs(tokens[best].start - ev.at)) best = i
      if (tokens[i].start > ev.at) break
    }
    if (best < 0) break
    out.push({ w: tokens[best].w, s: ev.s, e: ev.e, offset: tokens[best].start })
    from = best + 1
  }
  return out
}

// # voice sample rate: 48 kHz since 2026-12-05 (owner pick). Part of the voice cache key in agent/voice.ts.
// # OWNER 2026-12-11 (jacket Short): "record it like 10 Fastest Ways" (11 Nov, 24 kHz) → CC_VOICE_24K=1 for one run only
export const VOICE_48K = process.env.CC_VOICE_24K !== '1'

export const azureSynth =(opts: { voice?: string; retries?: number } = {}): Synth => {
  const env = { ...readEnv(), ...process.env }
  // # key 1, then key 2 (AZURE_SPEECH_KEY_2 / _REGION_2) as a fallback: 2026-12-07 key 1 started failing (401)
  // # while key 2 still worked. After a failure the next try uses the other key.
  const creds = [[env.AZURE_SPEECH_KEY, env.AZURE_SPEECH_REGION], [env.AZURE_SPEECH_KEY_2, env.AZURE_SPEECH_REGION_2 ?? env.AZURE_SPEECH_REGION]]
    .filter((c): c is [string, string] => !!c[0] && !!c[1])
  if (!creds.length) throw new Error('AZURE_SPEECH_KEY / AZURE_SPEECH_REGION missing from .env.local')
  let use = 0
  const voice = opts.voice ?? VOICE

  const once = (text: string, outWav: string, rate?: string) => new Promise<{ words: SynthWord[] }>((resolve, reject) => {
    const [key, region] = creds[use % creds.length]
    const cfg = sdk.SpeechConfig.fromSubscription(key, region)
    // # 48 kHz output (owner 2026-12-05 A/B on the hotel Short: the 48 kHz take sounded clearer, less "mucus" than 24 kHz)
    cfg.speechSynthesisOutputFormat = VOICE_48K ? sdk.SpeechSynthesisOutputFormat.Riff48Khz16BitMonoPcm : sdk.SpeechSynthesisOutputFormat.Riff24Khz16BitMonoPcm
    cfg.setProperty(sdk.PropertyId.SpeechServiceResponse_RequestSentenceBoundary, 'false')
    // # no SDK file output: it finishes writing after the callback (a half-written last chapter broke concat).
    // # We write the whole RIFF buffer ourselves, synchronously, before resolving.
    const synth = new sdk.SpeechSynthesizer(cfg, null as unknown as sdk.AudioConfig)
    const { xml, back } = calmNumbersXml(text)
    // # optional <prosody rate> around the chapter; it sits in the head so word offsets (textOffset − head.length) stay right
    const safeRate = rate && /^[+-]?\d{1,2}%$/.test(rate) ? rate : undefined
    // # OWNER 2026-12-11 "make it more expressive": CC_VOICE_TEMP=0..1 sets the HD voice's temperature (higher = more
    // # varied, emotional delivery). Off by default, so every other job sounds exactly as before.
    const temp = /^(0(\.\d+)?|1(\.0+)?)$/.test(env.CC_VOICE_TEMP ?? '') ? ` parameters="temperature=${env.CC_VOICE_TEMP}"` : ''
    const head = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><voice name="${voice}"${temp}>${safeRate ? `<prosody rate="${safeRate}">` : ''}`
    // # 2026-11-17: Azure cut the end of a long chapter (airport Short: audio stopped at 113.7 s, the last 6 words had
    // # zero-length timings after it). A trailing silent break means any cut lands in silence, never in words.
    // # CC_VOICE_TAIL_MS (one run only): longer end silence when 700 ms is not enough (2026-12-25 bins Short)
    const tail = /^\d{3,4}$/.test(env.CC_VOICE_TAIL_MS ?? '') ? Math.min(5000, Number(env.CC_VOICE_TAIL_MS)) : 700
    const ssml = `${head}${xml}<break time="${tail}ms"/>${safeRate ? '</prosody>' : ''}</voice></speak>`
    const events: { at: number; s: number; e: number }[] = []
    // # textOffset minus the SSML head ≈ index into `text` (drifts ±1 near entities/numbers;
    // # snapWords pins it to the real token, and the word text comes from `text`, not the SDK)
    synth.wordBoundary = (_s, e) => {
      if (e.boundaryType !== sdk.SpeechSynthesisBoundaryType.Word) return
      const s = e.audioOffset / 1e7
      const xi = e.textOffset - head.length
      events.push({ at: xi >= 0 && xi < back.length ? back[xi] : xi, s: +s.toFixed(3), e: +(s + e.duration / 1e7).toFixed(3) })
    }
    synth.speakSsmlAsync(ssml, (r) => {
      synth.close()
      if (r.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
        writeFileSync(outWav, Buffer.from(r.audioData))
        resolve({ words: snapWords(text, events.filter((x) => x.at >= 0)) })
      } else reject(new Error(`azure synth failed: ${sdk.ResultReason[r.reason]} ${r.errorDetails ?? ''}`.trim()))
    }, (err) => { synth.close(); reject(new Error(`azure synth error: ${err}`)) })
  })

  // # transient network/throttle errors retry with backoff; the cache means a retry never double-pays
  return async (text, outWav, o) => {
    const tries = opts.retries ?? 3
    for (let k = 1; ; k++) {
      try {
        const r = await once(text, outWav, o?.rate)
        if (!r.words.length) throw new Error('azure returned no word timings')
        return r
      } catch (e) {
        if (k >= tries + creds.length - 1) throw e
        use++ // # next try on the other key (no-op with one key)
        await new Promise((res) => setTimeout(res, 2000 * k))
      }
    }
  }
}
