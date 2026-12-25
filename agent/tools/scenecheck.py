# usage: python agent/tools/scenecheck.py <stills dir>
# Owner HARD RULES (2026-11-18): never plain-colour backgrounds, never an empty frame without drawings.
# For every still it measures, below the headline band (y 380–1800 of the 1080×1920 frame):
#   flat  = share of 8×8 blocks (on a 120×124 downscale) that are nearly one colour (std < 2) — a plain sky/wall
#           scores high, a textured, detailed, illustrated place scores low
#   edge  = mean brightness change between neighbouring pixels — an empty frame scores very low
# Prints one JSON object: {"stills": [{"file", "flat", "edge"}...]}. The gate-stills command applies the limits.
import glob, json, sys
import numpy as np
from PIL import Image

out = []
for f in sorted(glob.glob(sys.argv[1].rstrip('/\\') + '/*.png')):
    im = np.asarray(Image.open(f).convert('L').crop((0, 380, 1080, 1800)).resize((120, 158)), dtype=float)
    edge = np.abs(np.diff(im, axis=1)).mean() + np.abs(np.diff(im, axis=0)).mean()
    blocks = im[:120, :120].reshape(15, 8, 15, 8).std(axis=(1, 3))
    out.append({'file': f.replace('\\', '/').split('/')[-1], 'flat': round(float((blocks < 2.0).mean()), 3), 'edge': round(float(edge), 2)})
print(json.dumps({'stills': out}))
