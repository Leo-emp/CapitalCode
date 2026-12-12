# ============================================================
# S3D COMPARE — our still beside a ref7 frame (quality gate, spec §8 step 6)
#   python scripts/s3d-compare.py <out.jpg> <ours1.png> <ref1.jpg> [<ours2> <ref2> …]
# Each pair: ours (left) | ref7 (right), both 540 px wide, labelled; pairs stacked, 2 per row.
# ============================================================
import sys

import cv2
import numpy as np

W = 540


def fit(path, label):
    im = cv2.imread(path)
    if im is None:
        raise SystemExit(f'cannot read {path}')
    h = int(im.shape[0] * W / im.shape[1])
    im = cv2.resize(im, (W, h), interpolation=cv2.INTER_AREA)
    cv2.rectangle(im, (0, 0), (150, 34), (0, 0, 0), -1)
    cv2.putText(im, label, (6, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (255, 255, 255), 2)
    return im


out, rest = sys.argv[1], sys.argv[2:]
pairs = []
for i in range(0, len(rest) - 1, 2):
    a, b = fit(rest[i], f'OURS {i // 2 + 1}'), fit(rest[i + 1], 'REF7')
    h = max(a.shape[0], b.shape[0])
    pad = lambda m: np.vstack([m, np.zeros((h - m.shape[0], W, 3), np.uint8)])
    pairs.append(np.hstack([pad(a), np.full((h, 8, 3), 255, np.uint8), pad(b)]))
while len(pairs) % 2 and len(pairs) > 1:
    pairs.append(np.zeros_like(pairs[0]))
rows = [np.hstack([pairs[i], np.full((pairs[i].shape[0], 24, 3), 40, np.uint8), pairs[i + 1]]) if i + 1 < len(pairs) else pairs[i] for i in range(0, len(pairs), 2)]
cv2.imwrite(out, np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 88])
print(out)
