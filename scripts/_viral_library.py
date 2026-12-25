# ============================================================
# Viral finance Shorts library (2026-12-08): for owner's "million views" goal we learn from REAL top videos,
# not vendor blogs. Step 1: list Shorts of big finance channels with view counts -> pick the most-viewed.
# Step 2: download them small, transcribe with faster-whisper, measure length + cuts/second, save first frame.
# Output: research/references/viral_short/lib/<id>/ + index.json for the breakdown.
# ============================================================
import json, os, subprocess, sys
OUT = 'research/references/viral_short/lib'
CH = ['MarkTilbury', 'LogicallyAnswered', 'yourrichbff', 'GrahamStephan', 'AndreiJikh', 'CalebHammer', 'ThePlainBagel',
      'humphreytalks', 'ramitsethi', 'thefinancebar', 'nischa', 'MinorityMindset', 'TheMoneyGuyShow', 'HumphreyYang', 'whymattrs']
def ls(ch):
    # # flat list of the channel's latest 150 Shorts: view count, title, url (no download)
    r = subprocess.run(['yt-dlp', '--no-update', '--flat-playlist', '--playlist-items', '1:150', '--print',
                        '%(view_count)s|%(id)s|%(title)s', f'https://www.youtube.com/@{ch}/shorts'], capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=300)
    rows = []
    for line in r.stdout.splitlines():
        v, i, t = (line.split('|', 2) + ['', ''])[:3]
        if v.isdigit(): rows.append({'ch': ch, 'views': int(v), 'id': i, 'title': t})
    return rows
allr = json.load(open(f'{OUT}/all_listed.json', encoding='utf-8')) if os.path.exists(f'{OUT}/all_listed.json') else []
for ch in ([] if allr else CH):
    try:
        rows = ls(ch); allr += rows; print(ch, len(rows), max([r['views'] for r in rows] or [0]), flush=True)
    except Exception as e: print(ch, 'ERR', e, flush=True)
# # sponsored reads are not content: drop them
allr = [r for r in allr if not any(k in r['title'] for k in ('Presented by', 'Partner', '@GEICO'))]
json.dump(allr, open(f'{OUT}/all_listed_clean.json', 'w', encoding='utf-8'), indent=1)
# # top 4 per channel by views, then the 45 most-viewed overall: variety of creators, not one channel dominating
top = []
for ch in CH: top += sorted([r for r in allr if r['ch'] == ch], key=lambda r: -r['views'])[:4]
top = sorted(top, key=lambda r: -r['views'])[:45]
from faster_whisper import WhisperModel
import numpy as np
# # this av version breaks faster-whisper's own decoder: decode with ffmpeg to 16 kHz mono float32 instead
def pcm(v):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    return np.frombuffer(b, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8')
idx = []
for r in top:
    d = f"{OUT}/{r['id']}"; os.makedirs(d, exist_ok=True); v = f'{d}/v.mp4'
    if not os.path.exists(v):
        subprocess.run(['yt-dlp', '--no-update', '-q', '-f', 'worst[height>=360][ext=mp4]/18/worst', '-o', v, f"https://www.youtube.com/shorts/{r['id']}"], timeout=300)
    if not os.path.exists(v): print('skip', r['id'], flush=True); continue
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v], capture_output=True, text=True).stdout or 0)
    # # cut count via scene detection (threshold 0.3) -> cuts per second = visual pace
    sc = subprocess.run(['ffmpeg', '-hide_banner', '-i', v, '-vf', "select='gt(scene,0.3)',showinfo", '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace').stderr.count('pts_time:')
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-ss', '0.3', '-i', v, '-frames:v', '1', '-vf', 'scale=240:-1', f'{d}/first.jpg'])
    segs, _ = m.transcribe(pcm(v), word_timestamps=False)
    tx = [{'s': round(s.start, 1), 'e': round(s.end, 1), 't': s.text.strip()} for s in segs]
    rec = {**r, 'dur': round(dur, 1), 'cuts': sc, 'cutsPerSec': round(sc / dur, 2) if dur else 0, 'transcript': tx}
    json.dump(rec, open(f'{d}/info.json', 'w', encoding='utf-8'), indent=1); idx.append(rec)
    print('done', r['views'], r['ch'], round(dur), r['title'][:60], flush=True)
json.dump(idx, open(f'{OUT}/index.json', 'w', encoding='utf-8'), indent=1)
print('ALL DONE', len(idx))
