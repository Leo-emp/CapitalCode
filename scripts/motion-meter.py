# ============================================================
# MOTION METER — "never still" QA for 3D Shorts (spec §6b, owner 2026-12-12:
# "motion needs a lot more"). Score = mean absolute luma change between frames
# 2 apart (270 px wide), averaged over 1 s windows sampled every 0.5 s.
#   python scripts/motion-meter.py <video> [--ref <ref.mp4>] [--threshold <score>] [--k 0.35]
# Threshold = k × the reference's median window score (cached next to the ref as motion.json),
# or --threshold given directly. Prints JSON: refMedian, threshold, windows, still, glitches.
# glitches (idea from the animation-director skill's checker, 2026-12-14): blank frames (one flat
# colour) and one-frame flashes (a frame unlike both neighbours) — the shot-gap bug that put an
# empty frame at f873 of incomes3 v2 slipped past every other gate.
# ============================================================
import json
import os
import subprocess
import sys

import numpy as np

W = 270


def scores(path):
    probe = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'json', path], capture_output=True, text=True, check=True)
    st = json.loads(probe.stdout)['streams'][0]
    h = int(round(st['height'] * W / st['width'] / 2) * 2)
    num, den = st['r_frame_rate'].split('/')
    fps = float(num) / float(den)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'scale={W}:{h},format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    # keep frames as uint8 and diff one pair at a time (a full float32 copy ran the laptop out of memory)
    frames = np.frombuffer(raw, np.uint8).reshape(-1, h, W)
    diff = np.array([np.abs(frames[i + 2].astype(np.int16) - frames[i].astype(np.int16)).mean() for i in range(len(frames) - 2)]) if len(frames) > 2 else np.zeros(1)
    # glitches, per frame: d1[i] = change from frame i-1 to i
    d1 = [0.0] + [float(np.abs(frames[i].astype(np.int16) - frames[i - 1].astype(np.int16)).mean()) for i in range(1, len(frames))]
    glitches = []
    for i in range(len(frames)):
        if float(frames[i].std()) < 1.5:
            glitches.append({'frame': i, 'kind': 'blank'})
        elif 0 < i < len(frames) - 1 and d1[i] > 8 and d1[i + 1] > 8 and float(np.abs(frames[i + 1].astype(np.int16) - frames[i - 1].astype(np.int16)).mean()) < 0.35 * min(d1[i], d1[i + 1]):
            glitches.append({'frame': i, 'kind': 'flash'})
    out, t = [], 0.0
    dur = len(frames) / fps
    while t + 1.0 <= dur + 1e-6:
        a, b = int(t * fps), min(len(diff), int((t + 1.0) * fps))
        out.append({'t': round(t, 2), 'score': round(float(diff[a:b].mean()) if b > a else 0.0, 4)})
        t += 0.5
    return out, glitches


def ref_median(ref):
    cache = os.path.join(os.path.dirname(ref), 'motion.json')
    if os.path.exists(cache):
        return json.load(open(cache))['median']
    m = float(np.median([w['score'] for w in scores(ref)[0]]))
    json.dump({'median': m}, open(cache, 'w'))
    return m


args = sys.argv[1:]
video = args[0]
opt = {args[i]: args[i + 1] for i in range(1, len(args) - 1, 2)}
k = float(opt.get('--k', 0.35))
refm = ref_median(opt['--ref']) if '--ref' in opt else None
thr = float(opt['--threshold']) if '--threshold' in opt else (k * refm if refm is not None else 0.5)
ws, glitches = scores(video)
still, cur = [], None
for w in ws:
    if w['score'] < thr:
        cur = cur or {'from': w['t'], 'to': w['t'] + 1.0}
        cur['to'] = w['t'] + 1.0
    elif cur:
        still.append(cur); cur = None
if cur:
    still.append(cur)
print(json.dumps({'refMedian': refm, 'threshold': thr, 'windows': ws, 'still': still, 'glitches': glitches}))
