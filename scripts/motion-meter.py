# ============================================================
# MOTION METER — "never still" QA for 3D Shorts (spec §6b, owner 2026-12-12:
# "motion needs a lot more"). Score = mean absolute luma change between frames
# 2 apart (270 px wide), averaged over 1 s windows sampled every 0.5 s.
#   python scripts/motion-meter.py <video> [--ref <ref.mp4>] [--threshold <score>] [--k 0.35]
# Threshold = k × the reference's median window score (cached next to the ref as motion.json),
# or --threshold given directly. Prints JSON: refMedian, threshold, windows, still.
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
    out, t = [], 0.0
    dur = len(frames) / fps
    while t + 1.0 <= dur + 1e-6:
        a, b = int(t * fps), min(len(diff), int((t + 1.0) * fps))
        out.append({'t': round(t, 2), 'score': round(float(diff[a:b].mean()) if b > a else 0.0, 4)})
        t += 0.5
    return out


def ref_median(ref):
    cache = os.path.join(os.path.dirname(ref), 'motion.json')
    if os.path.exists(cache):
        return json.load(open(cache))['median']
    m = float(np.median([w['score'] for w in scores(ref)]))
    json.dump({'median': m}, open(cache, 'w'))
    return m


args = sys.argv[1:]
video = args[0]
opt = {args[i]: args[i + 1] for i in range(1, len(args) - 1, 2)}
k = float(opt.get('--k', 0.35))
refm = ref_median(opt['--ref']) if '--ref' in opt else None
thr = float(opt['--threshold']) if '--threshold' in opt else (k * refm if refm is not None else 0.5)
ws = scores(video)
still, cur = [], None
for w in ws:
    if w['score'] < thr:
        cur = cur or {'from': w['t'], 'to': w['t'] + 1.0}
        cur['to'] = w['t'] + 1.0
    elif cur:
        still.append(cur); cur = None
if cur:
    still.append(cur)
print(json.dumps({'refMedian': refm, 'threshold': thr, 'windows': ws, 'still': still}))
