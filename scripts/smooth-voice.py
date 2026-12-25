# ============================================================
# SMOOTH VOICE — owner 2026-11-24: "I want the voice to have natural flow all the way. not sudden high key when it says
# number" + "a small pause … after saying in 2023".
# Runs after `cc voice` (the voice command calls it), on voice.wav + words.json:
#   1. PAUSES — the Andrew HD voice sometimes stops ~0.5–1.1 s after a sentence-opening year ("In 2023, …"). Any silence
#      longer than MAX_MID inside ONE sentence is shortened to KEEP_MID, and every later word timing shifts with it.
#      Pauses between sentences are left alone (that's natural breathing).
#   2. NUMBERS — the SSML already says numbers with reduced emphasis (agent/azure.ts calmNumbersXml). Any number word
#      still louder than its neighbours is turned down to their level with 40 ms ramps — a per-word gain ride, NOT a
#      compressor (owner: no compressor).
#   python scripts/smooth-voice.py <job folder>
# Always works from voice.unsmoothed.wav / words.unsmoothed.json (made on first run), so running twice is safe.
# ============================================================
import json, os, re, shutil, subprocess, sys
import numpy as np

MAX_MID, KEEP_MID = 0.42, 0.22      # # seconds: a silence with NO punctuation before it, longer than MAX_MID → KEEP_MID
MAX_COMMA, KEEP_COMMA = 0.55, 0.34  # # after a comma: a normal breath is kept; only an over-long stop (e.g. "In 2023, …") is trimmed
SENT_END = '.!?:'                   # # after these the pause is a sentence break — never touched
# # owner 2026-12-02 (IKEA Short: "after saying 2012, it pauses for like a sec… make sure a pause after saying numbers doesn't
# # happen again"): right after a number (or its unit word) inside a sentence, even with a comma, any silence over MAX_NUM → KEEP_NUM
MAX_NUM, KEEP_NUM = 0.16, 0.10
SIL_DB = -42                        # # what counts as silence
NUM_WORDS = {'hundred', 'thousand', 'million', 'billion', 'trillion', 'percent', 'dollars', 'cents', 'dollar', 'euros', 'pounds', 'years'}
THRESH, KEEP = 1.2, 0.4             # # dB: touch numbers louder than neighbours by > THRESH, leave KEEP dB of stress

def load(p):
    sr = int(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.split()[0])
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', p, '-ac', '1', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy()
    return a, sr

def silences(a, sr, min_len):
    # # 10 ms frames below SIL_DB, grouped into runs longer than min_len
    hop = int(sr * 0.01); n = len(a) // hop
    rms = np.sqrt((a[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12); quiet = 20 * np.log10(rms) < SIL_DB
    out, start = [], None
    for i, q in enumerate(list(quiet) + [False]):
        if q and start is None: start = i
        if not q and start is not None:
            if (i - start) * 0.01 >= min_len: out.append((start * 0.01, i * 0.01))
            start = None
    return out

def is_num(t):
    t = t.lower().strip('.,!?;:"\'')
    return any(c.isdigit() for c in t) or t in NUM_WORDS

PITCH_MAX, PITCH_KEEP = 2.5, 1.5    # # semitones above the sentence's normal pitch: fix above MAX, bring down to KEEP

def shift_seg(seg, sr, semis):
    # # pitch-shift one short segment with rubberband (formants preserved), same length out
    pad = int(0.08 * sr); x = np.concatenate([np.zeros(pad, np.float32), seg, np.zeros(pad, np.float32)])
    r = subprocess.run(['ffmpeg', '-v', 'quiet', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af',
                        f'rubberband=pitch={2 ** (semis / 12):.5f}:formant=preserved:pitchq=quality', '-f', 'f32le', '-'],
                       input=x.astype(np.float32).tobytes(), capture_output=True)
    y = np.frombuffer(r.stdout, np.float32)
    y = y[pad:pad + len(seg)]
    y = np.pad(y, (0, len(seg) - len(y))) if len(y) < len(seg) else y
    # # rubberband loses ~2–3 dB on a downward shift: match the original loudness
    ry, rs = np.sqrt((y ** 2).mean()) + 1e-9, np.sqrt((seg ** 2).mean())
    return (y * min(rs / ry, 2.0)).astype(np.float32)

def fix_number_pitch(a, sr, w):
    import librosa
    hop = int(sr * 0.01)
    f0, vflag, _ = librosa.pyin(a, fmin=60, fmax=320, sr=sr, frame_length=int(sr * 0.04), hop_length=hop)
    ft = np.arange(len(f0)) * 0.01
    def med(s, e):
        m = (ft >= s) & (ft < e) & ~np.isnan(f0); return float(np.median(f0[m])) if m.sum() > 3 else np.nan
    # # number phrases: a digit word plus any hundred/million/billion/dollars/percent words straight after it
    spans, k = [], 0
    while k < len(w):
        if any(c.isdigit() for c in w[k]['w']):
            e, m = w[k]['e'], k + 1
            while m < len(w) and w[m]['w'].lower().strip('.,') in NUM_WORDS: e = w[m]['e']; m += 1
            spans.append((w[k]['s'], e, w[k].get('sid'))); k = m
        else: k += 1
    out = a.copy(); fixed = 0
    for s, e, sid in spans:
        # # the sentence's normal pitch: its own non-number words (fallback: ±3 s around)
        ref = [med(x['s'], x['e']) for x in w if x.get('sid') == sid and not is_num(x['w'])]
        ref = [r for r in ref if r == r]
        base = float(np.median(ref)) if len(ref) >= 3 else med(s - 3, e + 3)
        if base != base: continue
        # # voiced runs inside the span (split at unvoiced frames)
        i0, i1 = int(s / 0.01), min(len(f0), int(e / 0.01) + 1); runs, st = [], None
        for i in range(i0, i1 + 1):
            v = i < i1 and bool(vflag[i]) and not np.isnan(f0[i])
            if v and st is None: st = i
            if not v and st is not None:
                if i - st >= 4: runs.append((st, i))
                st = None
        for r0, r1 in runs:
            p = float(np.nanmedian(f0[r0:r1])); exc = 12 * np.log2(p / base)
            if exc <= PITCH_MAX: continue
            semis = -(exc - PITCH_KEEP)
            # # 20 ms crossfades at both ends of the run
            x0, x1, fd = r0 * hop, r1 * hop, int(0.02 * sr)
            a0, a1 = max(0, x0 - fd), min(len(a), x1 + fd)
            y = shift_seg(a[a0:a1], sr, semis)
            env = np.ones(a1 - a0, np.float32); env[:fd] = np.linspace(0, 1, fd); env[-fd:] = np.linspace(1, 0, fd)
            out[a0:a1] = out[a0:a1] * (1 - env) + y * env
            fixed += 1; print(f"  pitch {x0 / sr:6.2f}s was {exc:+.1f} st -> {PITCH_KEEP:+.1f} st")
    if fixed: print(f"  lowered {fixed} high number note(s)")
    return out

def main(job):
    wav, wj = os.path.join(job, 'voice.wav'), os.path.join(job, 'words.json')
    bw, bj = os.path.join(job, 'voice.unsmoothed.wav'), os.path.join(job, 'words.unsmoothed.json')
    if not os.path.exists(bw): shutil.copy(wav, bw); shutil.copy(wj, bj)
    a, sr = load(bw); w = json.load(open(bj, encoding='utf-8'))

    # 1 # mid-sentence pauses: the words just before and just after the silence belong to the same sentence
    # # punctuation after each word, from the script's own text (words.json words carry none)
    script = json.load(open(os.path.join(job, 'script.json'), encoding='utf-8'))
    toks = {}
    for ch in script['chapters']:
        for sen in ch['sentences']: toks[sen['id']] = sen['text'].split()
    norm = lambda t: re.sub(r'[^0-9a-z]', '', t.lower())

    # -1 # RE-LISTEN — the voice step puts "drifted" words back on Azure's own timings, but the HD voice's timings can be
    # #    badly wrong (California: "that didn't exist yet" all stamped 15.35 s, really spoken 13.9–15.1 s). faster-whisper
    # #    on the finished take is cached as whisper.json; every word whisper heard (matched in order) takes whisper's time,
    # #    unless whisper bunched it (< 40 ms).
    wjson = os.path.join(job, 'whisper.json')
    if not os.path.exists(wjson) or os.path.getmtime(wjson) < os.path.getmtime(bw):
        r = subprocess.run(['python', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'agent', 'align.py'), bw], capture_output=True, text=True)
        if r.returncode == 0 and r.stdout.strip(): open(wjson, 'w', encoding='utf-8').write(r.stdout)
    if os.path.exists(wjson):
        import difflib
        hw = json.load(open(wjson, encoding='utf-8')); hw = hw['words'] if isinstance(hw, dict) else hw
        sm = difflib.SequenceMatcher(None, [norm(x['w']) for x in w], [norm(x['w']) for x in hw], autojunk=False)
        moved = 0
        for blk in sm.get_matching_blocks():
            for d in range(blk.size):
                x, h = w[blk.a + d], hw[blk.b + d]
                if h['e'] - h['s'] >= 0.04 and (abs(x['s'] - h['s']) > 0.12 or abs(x['e'] - h['e']) > 0.2):
                    x['s'], x['e'] = round(h['s'], 3), round(h['e'], 3); moved += 1
        if moved: print(f"  re-listened: {moved} word time(s) taken from whisper")

    # 0 # words the aligner dropped after a number ("2.4 [billion dollars]", "In [2023]") — captions need them back.
    # #   The number's time span is split between it and the missing words (clipped at the first silence inside it).
    sil_all = silences(a, sr, 0.15)
    def voiced_end(s, e):
        for s0, s1 in sil_all:
            if s < s0 < e: return s0
        return e
    out, added = [], 0
    for sid in dict.fromkeys(x.get('sid') for x in w):
        ws = [x for x in w if x.get('sid') == sid]; seq = [norm(t) for t in toks.get(sid, [])]; j = 0
        for x in ws:
            nx = norm(x['w']); k = j
            while k < len(seq) and seq[k] != nx and not seq[k].startswith(nx): k += 1
            if k >= len(seq): out.append(x); continue
            missing = toks[sid][j:k]
            # # dropped right after a number word → share that number's span
            if missing and out and out[-1].get('sid') == sid and any(c.isdigit() for c in out[-1]['w']):
                prev = out[-1]; s = prev['s']; e = voiced_end(s, max(prev['e'], x['s'] - 0.02)) if x['s'] - prev['e'] < 1.5 else voiced_end(s, prev['e'])
                parts = [prev['w']] + [m.strip('.,!?;:"') for m in missing]
                span = (e - s) / len(parts)
                prev['e'] = round(s + span, 3)
                for n, m in enumerate(parts[1:], 1):
                    out.append({'w': m, 's': round(s + span * n, 3), 'e': round(s + span * (n + 1), 3), 'sid': sid}); added += 1
            # # a number dropped right after a word ("In [2023]") → it takes the second half of that word's span
            elif missing and out and out[-1].get('sid') == sid and all(any(c.isdigit() for c in m) for m in missing):
                prev = out[-1]; s, e = prev['s'], voiced_end(prev['s'], prev['e'])
                if e - s > 0.3:   # # the word's span swallowed the number: give it the second part
                    mid = round(s + min(0.15, (e - s) / 3), 3); prev['e'] = mid; n0, n1 = mid, e
                else:             # # otherwise the number sits between this word and the next one ("November [3rd],")
                    n0, n1 = prev['e'], voiced_end(prev['e'], x['s']) if x['s'] - prev['e'] > 0.15 else x['s']
                    if n1 - n0 < 0.15: mid = round((s + e) / 2, 3); prev['e'] = mid; n0, n1 = mid, e
                step = (n1 - n0) / len(missing)
                for n, m in enumerate(missing):
                    out.append({'w': m.strip('.,!?;:"'), 's': round(n0 + step * n, 3), 'e': round(n0 + step * (n + 1), 3), 'sid': sid}); added += 1
            # # any other dropped words sitting in a real speech gap ("On Friday, [November 20th,] small investors")
            elif missing and out and out[-1].get('sid') == sid and x['s'] - out[-1]['e'] > 0.18 * len(missing):
                n0 = out[-1]['e']; n1 = voiced_end(n0 + 0.05, x['s'])
                for s0, s1 in sil_all:      # # skip a pause right at the start of the gap
                    if s0 <= n0 + 0.05 < s1: n0 = s1; n1 = voiced_end(n0 + 0.05, x['s']); break
                if n1 - n0 < 0.12 * len(missing): n1 = x['s']
                step = (n1 - n0) / len(missing)
                for n, m in enumerate(missing):
                    out.append({'w': m.strip('.,!?;:"'), 's': round(n0 + step * n, 3), 'e': round(n0 + step * (n + 1), 3), 'sid': sid}); added += 1
            out.append(x); j = k + 1
        # # words missing at the END of a sentence, right after a number ("about 800 [million dollars.]")
        tail = toks.get(sid, [])[j:]
        if tail and out and out[-1].get('sid') == sid and any(c.isdigit() for c in out[-1]['w']):
            prev = out[-1]; s, e = prev['s'], voiced_end(prev['s'], prev['e'])
            parts = [prev['w']] + [m.strip('.,!?;:"') for m in tail]
            # # the aligner often gives the number too little time: the real speech runs until the next silence
            nxt = [y['s'] for y in w if y['s'] > s and y.get('sid') != sid]
            if e - s < 0.25 * len(parts): e = voiced_end(s, nxt[0] if nxt else s + 0.3 * len(parts))
            span = (e - s) / len(parts); prev['e'] = round(s + span, 3)
            for n, m in enumerate(parts[1:], 1):
                out.append({'w': m, 's': round(s + span * n, 3), 'e': round(s + span * (n + 1), 3), 'sid': sid}); added += 1
    if added: print(f"  restored {added} dropped word(s)")
    w = out

    # 0b # REPAIR — sometimes the aligner squeezes words to zero length (California: "that didn't exist yet" all at
    # #    15.35 s while the audio speaks them 15.6–16.6 s). Only those words are re-timed: each run of broken words is
    # #    spread over the SPEECH between the last good word and the next good word, by word length. Good words stay.
    fixed_s = 0
    good = lambda x: x['e'] - x['s'] >= 0.04
    i = 0
    while i < len(w):
        if good(w[i]): i += 1; continue
        j = i
        while j < len(w) and not good(w[j]) and w[j].get('sid') == w[i].get('sid'): j += 1
        t0 = w[i - 1]['e'] if i > 0 else 0.0
        t1 = w[j]['s'] if j < len(w) else len(a) / sr
        if j < len(w) and w[j].get('sid') != w[i].get('sid'):
            for s0, s1 in sil_all:      # # run ends a sentence: stop at the pause before the next one
                if s0 > t0 + 0.05 and s1 >= t1 - 0.05: t1 = s0; break
        pieces, cur = [], t0
        for s0, s1 in sil_all:
            if s1 <= t0 or s0 >= t1: continue
            if s0 > cur: pieces.append((cur, s0))
            cur = max(cur, s1)
        if cur < t1: pieces.append((cur, t1))
        tot = sum(b - a_ for a_, b in pieces)
        if tot >= 0.06 * (j - i):
            run = w[i:j]; weights = [len(re.sub(r'[^0-9A-Za-z]', '', x['w'])) + 2 for x in run]; tw = sum(weights)
            def at(v):
                for a_, b in pieces:
                    if v <= b - a_ + 1e-9: return a_ + v
                    v -= b - a_
                return pieces[-1][1]
            acc = 0.0
            for x, wt in zip(run, weights):
                s_ = at(acc * tot / tw); acc += wt; e_ = at(acc * tot / tw)
                x['s'], x['e'] = round(s_, 3), round(max(e_, s_ + 0.05), 3)
            fixed_s += 1; print(f"  re-timed {j - i} squeezed word(s) from '{run[0]['w']}' ({run[0].get('sid')}) over {tot:.2f}s of speech")
        i = j

    def punct_after(i):
        x = w[i]; seq = toks.get(x.get('sid'), [])
        # # the k-th word of this sentence in words.json → the matching script token at or after position k
        k = sum(1 for y in w[:i] if y.get('sid') == x.get('sid'))
        for j in range(min(k, len(seq) - 1), len(seq)):
            if norm(seq[j]) == norm(x['w']) or norm(seq[j]).startswith(norm(x['w'])): return seq[j][-1] if not seq[j][-1].isalnum() else ''
        return '.'   # # unsure → treat as a sentence break (never cut)
    # # OWNER 2026-12-03: use the buffet-Short voice = Azure's own take + levelling, NO audio edits. Pause cuts and the
    # # number gain ride are OFF unless CC_AUDIO_EDITS=1; only the word-timing fixes above (captions) still run.
    # # Pauses after numbers are prevented in the SCRIPT instead: never "In 2012, ..." (comma after a sentence-opening year).
    EDITS = os.environ.get('CC_AUDIO_EDITS') == '1'
    cuts = []
    for s0, s1 in (silences(a, sr, min(MAX_MID, MAX_COMMA, MAX_NUM)) if EDITS else []):
        bi = [i for i, x in enumerate(w) if x['s'] < s0]; after = [x for x in w if x['s'] >= s1 - 0.05]
        if not bi or not after or w[bi[-1]].get('sid') != after[0].get('sid'): continue
        p = punct_after(bi[-1])
        if p and p in SENT_END: continue
        mx, keep = (MAX_COMMA, KEEP_COMMA) if p else (MAX_MID, KEEP_MID)
        if is_num(w[bi[-1]]['w']): mx, keep = MAX_NUM, KEEP_NUM
        if s1 - s0 <= mx: continue
        before = [w[bi[-1]]]
        c0, c1 = s0 + keep / 2, s1 - keep / 2
        if c1 > c0: cuts.append((c0, c1)); print(f"  pause {s1 - s0:.2f}s after '{before[-1]['w']}{p}' ({after[0].get('sid')}) -> {keep:.2f}s")
    if cuts:
        keep, last = [], 0
        for c0, c1 in cuts: keep.append(a[int(last * sr):int(c0 * sr)]); last = c1
        keep.append(a[int(last * sr):]); a = np.concatenate(keep)
        def shift(t):
            d = 0.0
            for c0, c1 in cuts:
                if t >= c1: d += c1 - c0
                elif t > c0: d += t - c0
            return round(t - d, 3)
        for x in w: x['s'], x['e'] = shift(x['s']), shift(x['e'])

    # 2 # any number still louder than the words around it
    def db(s, e):
        seg = a[int(s * sr):int(e * sr)]
        return 20 * np.log10(np.sqrt((seg ** 2).mean()) + 1e-9) if len(seg) else -90.0
    g = np.ones_like(a); r = int(0.04 * sr)
    for k, x in enumerate(w):
        if not EDITS or not is_num(x['w']) or x['e'] - x['s'] < 0.06: continue
        nb = [db(y['s'], y['e']) for y in w[max(0, k - 5):k] + w[k + 1:k + 6] if y['e'] - y['s'] > 0.08 and not is_num(y['w'])]
        if not nb: continue
        diff = db(x['s'], x['e']) - float(np.mean(nb))
        if diff <= THRESH: continue
        gain = 10 ** (-(diff - KEEP) / 20)
        s_, e_ = max(r, int(x['s'] * sr) - r // 2), min(len(a) - r, int(x['e'] * sr) + r // 2)
        g[s_:e_] = np.minimum(g[s_:e_], gain)
        g[s_ - r:s_] = np.minimum(g[s_ - r:s_], np.linspace(1, gain, r)); g[e_:e_ + r] = np.minimum(g[e_:e_ + r], np.linspace(gain, 1, r))
        print(f"  number '{x['w']}' at {x['s']:.2f}s was {diff:+.1f} dB -> {KEEP:+.1f} dB")
    a = a * g

    # 3 # NUMBER PITCH — the HD voice sings stressed numbers up to +11 semitones above the words around them
    # #   (measured 2026-11-24: "2.4" at ~218 Hz in a ~120 Hz sentence). Reduced-emphasis SSML isn't enough on long
    # #   scripts, so each VOICED RUN inside a number phrase that sits more than PITCH_MAX above its sentence's normal
    # #   pitch is lowered to PITCH_KEEP above it (ffmpeg rubberband, formants preserved = same voice character).
    # #   Runs are cut at unvoiced moments, so the splice lands in consonants/silence, not in the middle of a vowel.
    # # OWNER 2026-12-03 (Free Trials Short): "the voice when it says the numbers sound really weird and not natural".
    # # The rubberband pitch-shift moved number words down by up to 10.5 semitones (pYIN octave errors read +12 st) and
    # # split one word into differently-shifted pieces -> warped, robotic numbers. OFF for good; CC_PITCH_FIX=1 only to test.
    # # A number that comes out high is fixed at the SOURCE: re-take the line from Azure (e.g. number as words), owner picks.
    if os.environ.get('CC_PITCH_FIX') == '1': a = fix_number_pitch(a, sr, w)
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', wav], input=a.astype(np.float32).tobytes(), check=True)
    json.dump(w, open(wj, 'w', encoding='utf-8'), ensure_ascii=False)
    print(f"smoothed: {len(cuts)} pause(s) cut, duration {len(a) / sr:.2f}s")

if __name__ == '__main__':
    main(sys.argv[1])
