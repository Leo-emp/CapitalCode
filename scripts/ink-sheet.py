# ============================================================
# INK SHEET — contact sheets for ink Shorts QA.
#   python scripts/ink-sheet.py <outdir> <png…>            → <outdir>/sheet.jpg (6 per row, frame labels)
#   python scripts/ink-sheet.py --video <mp4> <out.jpg>     → one frame per second, 9 per row, second labels
# ============================================================
import os
import sys

import cv2
import numpy as np


def label(im, text):
    cv2.rectangle(im, (0, 0), (96, 30), (0, 0, 0), -1)
    cv2.putText(im, text, (4, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)
    return im


def grid(tiles, per):
    while len(tiles) % per:
        tiles.append(np.zeros_like(tiles[0]))
    return np.vstack([np.hstack(tiles[i:i + per]) for i in range(0, len(tiles), per)])


if sys.argv[1] == '--video':
    cap = cv2.VideoCapture(sys.argv[2])
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    tiles, i = [], 0
    while True:
        ok, f = cap.read()
        if not ok:
            break
        # # the middle frame of each second
        if i % round(fps) == round(fps) // 2:
            tiles.append(label(cv2.resize(f, (240, 427)), f'{i / fps:.0f}s'))
        i += 1
    cv2.imwrite(sys.argv[3], grid(tiles, 9), [cv2.IMWRITE_JPEG_QUALITY, 85])
else:
    out, files = sys.argv[1], sys.argv[2:]
    tiles = [label(cv2.resize(cv2.imread(f), (360, 640)), str(int(''.join(ch for ch in os.path.basename(f) if ch.isdigit()) or 0))) for f in files]
    cv2.imwrite(os.path.join(out, 'sheet.jpg'), grid(tiles, 6), [cv2.IMWRITE_JPEG_QUALITY, 85])
