# ============================================================
# INK SOUNDTRACK BUILDER (owner 2026-12-12, parking Short)
# Remotion's <Audio> inserted 3-4 frame gaps every ~5 s in Ink renders (heard as stutter / "glitches").
# So ink-render no longer trusts Remotion's audio: this script rebuilds the soundtrack sample-exact
# from the same definition the picture uses (voice + every SFX at frame/30 s + optional music).
#
# usage: python scripts/ink-mix.py <spec.json> <out.wav>
#   spec = { "duration": s, "voice": "public/...wav", "music": {"src","volume"} | null,
#            "sfx": [[frame, name, volume], ...], "sfxDir": "public/sfx/cc", "fps": 30, "sfxFrames": 75 }
# Output: 48 kHz mono float WAV, un-normalised (ink-render levels it with the slow limiter).
# ============================================================
import json, subprocess, sys
import numpy as np

SR = 48000


def load(path):
    # # decode anything ffmpeg can read to 48 kHz mono float64 (same rate as the Azure voice)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


# # SFX VARIETY (owner 2026-12-14: "we need varieties of sound effects")
# # 1) every basic cc sound has a POOL of real variations from the s3d library; each repeat in a video plays the next
# #    one (cc original first), loudness-matched to the cc original (capped at its peak) so the balance never changes.
# # 2) a scene may name any library sound directly as "<group>/<base>" (e.g. "foley/footsteps_street", "ui/notification",
# #    "impact/stamp"); its numbered variations (_1.._N) rotate the same way.
import glob, os
LIB = 'public/sfx/s3d'
POOLS = {
    'pop': ['ui/pop', 'ui/label_pop'], 'softpop': ['ui/label_pop'], 'thud': ['impact/thud_soft'], 'thump': ['impact/thud_soft'],
    'crack': ['impact/crack'], 'tick': ['ui/counter_tick'], 'click': ['ui/card_tap'], 'coin': ['foley/coin_drop'],
    'cash': ['foley/cash_count', 'foley/coin_pile'], 'chime': ['ui/sparkle'], 'ding': ['ui/notification'],
}


def variants(base):
    # # "foley/coin_drop" → sorted list of its numbered files (coin_drop_1.wav, coin_drop_2.wav…)
    return sorted(f for f in glob.glob(f'{LIB}/{base}_*.*') if f.rsplit('_', 1)[-1].split('.')[0].isdigit())


def rms(x):
    # # loudness of the sounding part only (top 40 % of samples), so silence tails don't skew the match
    a = np.sort(np.abs(x))[int(len(x) * 0.6):]
    return float(np.sqrt(np.mean(a ** 2))) + 1e-9


def main():
    spec = json.load(open(sys.argv[1], encoding='utf8'))
    fps = spec.get('fps', 30)
    mix = np.zeros(int(spec['duration'] * SR))

    def add(sig, start):
        # # lay a signal into the mix at a sample offset, clipped to the video length
        st = max(0, int(start))
        end = min(len(mix), st + len(sig))
        if end > st:
            mix[st:end] += sig[:end - st]

    add(load(spec['voice']), 0)  # # the voice starts at frame 0, exactly like <Audio> in Reel.tsx
    if spec.get('music'):
        add(load(spec['music']['src']) * spec['music'].get('volume', 1), 0)

    cache, uses = {}, {}
    keep = int(spec.get('sfxFrames', 75) / fps * SR)  # # Reel.tsx gives each SFX a 75-frame Sequence
    cc_dir = spec.get('sfxDir', 'public/sfx/cc')
    variety = spec.get('variety', False)  # # OFF: owner 2026-12-14 disliked the s3d library variations on ATM

    def get(path):
        if path not in cache:
            cache[path] = load(path)
        return cache[path]

    def pick(name):
        # # the n-th use of a name plays the n-th entry of its rotation (deterministic: re-renders sound the same)
        n = uses.get(name, 0)
        uses[name] = n + 1
        if '/' in name:
            files = variants(name)
            if not files:
                raise FileNotFoundError(f'no library sound "{name}" in {LIB}')
            return get(files[n % len(files)])
        orig = f'{cc_dir}/{name}.wav'
        pool = [orig] + ([f for b in POOLS.get(name, []) for f in variants(b)] if variety else [])
        path = pool[n % len(pool)]
        sig = get(path)
        if path != orig:
            # # loudness match, but never louder than the original's peak (library takes are quiet with long tails:
            # # an RMS-only match boosted some by +27 dB and overloaded the 2026-12-14 test mix)
            o = get(orig)
            sig = sig * min(rms(o) / rms(sig), np.abs(o).max() / (np.abs(sig).max() + 1e-9))
        return sig

    for frame, name, vol in spec['sfx']:
        add(pick(name)[:keep] * vol, max(0, frame) / fps * SR)

    # # write float WAV (no clipping here: peaks above 0 dBFS are handled by the limiter afterwards)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'pcm_f32le', sys.argv[2]], input=mix.tobytes(), check=True)
    print(f'ink-mix: {len(spec["sfx"])} sfx ({len(cache)} distinct sounds), {spec["duration"]:.2f} s, peak {20 * np.log10(np.abs(mix).max() + 1e-9):.1f} dBFS')


if __name__ == '__main__':
    main()
