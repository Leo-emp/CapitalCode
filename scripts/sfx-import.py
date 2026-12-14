# ============================================================
# SFX IMPORT — builds the 3D Shorts sound library (spec §6c, plan Task 12).
#   python scripts/sfx-import.py scripts/sfx-cues.json [--only cue1,cue2] [--dl <dir>]
# For each cue in the manifest: download each Mixkit take (preview mp3) into a
# separate download folder (downloads are data, never run), cut `seg` if given,
# convert to 48 kHz mono 24-bit wav, trim silence (one-shots), cap ambience at
# 45 s with fades, peak-normalise to −3 dBFS, write
#   public/sfx/s3d/<category>/<cue>_<n>.wav
# and record files + licence + source page in public/sfx/s3d/library.json.
# `synth` items are made here (phone vibration buzz) — own work.
# ============================================================
import json
import os
import re
import subprocess
import sys
import urllib.request

OUT = os.path.join('public', 'sfx', 's3d')
LICENSE = 'Mixkit Sound Effects Free License (free for commercial use, no attribution) — https://mixkit.co/license/#sfxFree'
UA = {'User-Agent': 'Mozilla/5.0'}
AMB_MAX = 45.0


def ff(*args):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *args], check=True)


def peak_db(path):
    r = subprocess.run(['ffmpeg', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True)
    m = re.search(r'max_volume: (-?[\d.]+) dB', r.stderr)
    return float(m.group(1)) if m else 0.0


def dur(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True)
    return float(r.stdout.strip() or 0)


def fetch(sid, dl):
    p = os.path.join(dl, f'{sid}.mp3')
    if not os.path.exists(p):
        req = urllib.request.Request(f'https://assets.mixkit.co/active_storage/sfx/{sid}/{sid}-preview.mp3', headers=UA)
        with urllib.request.urlopen(req, timeout=60) as r, open(p, 'wb') as f:
            f.write(r.read())
    return p


def synth(item, out):
    if item.get('synth') == 'snore':
        # inhale: 70 Hz buzz under low noise (1.1 s), exhale: airy filtered noise (0.9 s); two breaths; own work
        expr = "(0.55*sin(2*PI*70*t)*(0.5+0.5*sin(2*PI*23*t))*lt(mod(t\\,2.2)\\,1.1)+0.35*(random(0)*2-1)*gte(mod(t\\,2.2)\\,1.1)*lt(mod(t\\,2.2)\\,2.0))*sin(PI*mod(t\\,1.1)/1.1)"
        ff('-f', 'lavfi', '-i', f"aevalsrc={expr}:s=48000:d=4.4", '-af', 'lowpass=f=700,highpass=f=50', '-ac', '1', '-c:a', 'pcm_s24le', out)
        return
    # phone vibration: low hum with a buzz harmonic, `pulses` bursts of 0.35 s, 0.15 s gaps
    hz, n = item.get('hz', 165), item.get('pulses', 2)
    # commas inside the expression are escaped (\\,) so the filter parser keeps them
    expr = f"(0.6*sin(2*PI*{hz}*t)+0.3*sin(2*PI*{hz * 2}*t)+0.15*sgn(sin(2*PI*{hz}*t)))*lt(mod(t\\,0.5)\\,0.35)"
    ff('-f', 'lavfi', '-i', f"aevalsrc={expr}:s=48000:d={n * 0.5 - 0.15}", '-af', 'lowpass=f=900', '-ac', '1', '-c:a', 'pcm_s24le', out)


def make(src, item, out, ambience):
    tmp = out + '.tmp.wav'
    cut = ['-ss', str(item['seg'][0]), '-to', str(item['seg'][1])] if 'seg' in item else []
    if ambience:
        af = f'atrim=0:{AMB_MAX},afade=t=in:d=0.5'
        ff(*cut, '-i', src, '-af', af, '-ac', '1', '-ar', '48000', '-c:a', 'pcm_s24le', tmp)
        d = dur(tmp)
        ff('-i', tmp, '-af', f'afade=t=out:st={max(0, d - 0.8)}:d=0.8', '-c:a', 'pcm_s24le', tmp + '2.wav')
        os.replace(tmp + '2.wav', tmp)
    else:
        trim = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-55dB,areverse,afade=t=out:st=0:d=0.004'
        ff(*cut, '-i', src, '-af', trim + (',afade=t=in:d=0.003' if cut else ''), '-ac', '1', '-ar', '48000', '-c:a', 'pcm_s24le', tmp)
    g = -3.0 - peak_db(tmp)
    ff('-i', tmp, '-af', f'volume={g:.2f}dB', '-ar', '48000', '-c:a', 'pcm_s24le', out)
    os.remove(tmp)


def main():
    a = sys.argv[1:]
    man = json.load(open(a[0], encoding='utf-8'))
    only = a[a.index('--only') + 1].split(',') if '--only' in a else None
    dl = a[a.index('--dl') + 1] if '--dl' in a else os.path.join('temp', 'sfx_dl')
    os.makedirs(dl, exist_ok=True)
    libp = os.path.join(OUT, 'library.json')
    lib = json.load(open(libp, encoding='utf-8')) if os.path.exists(libp) else {}
    for cue, spec in man.items():
        if cue.startswith('_') or (only and cue not in only):
            continue
        cat, amb = spec['category'], spec['category'] == 'ambience'
        name = cue[4:] if cue.startswith('amb_') else cue
        os.makedirs(os.path.join(OUT, cat), exist_ok=True)
        files, sources = [], []
        for n, item in enumerate(spec['items'], 1):
            out = os.path.join(OUT, cat, f'{name}_{n}.wav')
            done = os.path.exists(out) and '--force' not in a  # # resume: a crash (low memory) keeps finished files
            if 'synth' in item:
                if not done: synth(item, out)
                g = -3.0 - peak_db(out)
                ff('-i', out, '-af', f'volume={g:.2f}dB', '-c:a', 'pcm_s24le', out + '.n.wav'); os.replace(out + '.n.wav', out)
                sources.append('synthesised (own work)')
            else:
                if not done: make(fetch(item['id'], dl), item, out, amb)
                sources.append(f"https://mixkit.co/free-sound-effects/{spec['page']}/ #{item['id']}")
            files.append(os.path.relpath(out, 'public').replace('\\', '/'))
            print(f'{cue}: {files[-1]} {dur(out):.2f}s')
        lib[name] = {'category': cat, 'files': files, 'license': 'own work (ffmpeg synthesis)' if all('synth' in i for i in spec['items']) else LICENSE, 'source': ' | '.join(sources)}
    json.dump(dict(sorted(lib.items())), open(libp, 'w', encoding='utf-8'), indent=1)
    print(libp, len(lib), 'cues')


main()
