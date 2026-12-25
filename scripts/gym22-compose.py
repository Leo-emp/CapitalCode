# Gym "22 PEOPLE. 1 SPOT." scene cover -> FB/IG (1080x1920) + TikTok (1080x1440), 2026-11-28.
# Why: the cast looks zoe/max were removed, so the full scene can't be re-rendered.
# How: keep the ORIGINAL cover pixels for the people/floor/treadmill (rows below ~800),
#      and take the top band (background + mirrors + lowered headline + logo) from the fresh render.
import sys, numpy as np
from PIL import Image
D = 'output/shorts/Your Gym Sells 22 Memberships Per Spot_2026-11-02_22-52/'
orig = np.asarray(Image.open(D + 'new_cover_scene.jpg').convert('RGB'), np.float32)
A, B = 775, 815                                   # blend zone: fully render above A, fully original below B
w = np.clip((np.arange(1920) - A) / (B - A), 0, 1)[:, None, None]   # 0 = render, 1 = original
def make(kind):
    band = np.asarray(Image.open(f'temp/v2covers/v2-scgym28-{kind}_000000.png').convert('RGB'), np.float32)
    return Image.fromarray(np.clip(band * (1 - w) + orig * w, 0, 255).astype(np.uint8))
out = sys.argv[1] if len(sys.argv) > 1 else 'temp/v2covers/'
make('fb').save(out + 'gym28_fb_ig.jpg', quality=95)                       # FB + IG, full 9:16
make('tt').crop((0, 240, 1080, 1680)).save(out + 'gym28_tiktok.jpg', quality=95)   # TikTok 3:4
print('done')
