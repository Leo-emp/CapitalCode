# place new v2 covers into EVERY output folder of a title (owner rules: every folder; old covers → old_thumbs/prev_*).
# usage: python scripts/cover-placev2.py short <id> "<title>" [<id> "<title>" ...]   |   python temp/placev2.py long <id> "<title>" ...
#   short: <id>-yt → new_cover.jpg, <id>-fb → new_cover_fb_ig.jpg, <id>-tt crop y240–1680 → new_cover_tiktok.jpg
#   long:  <id>    → new_cover.jpg, <id>-f  → new_cover_fb_ig.jpg (+ ig_cover.jpg), <id>-t crop → new_cover_tiktok.jpg
import sys, os, glob, shutil, re
from PIL import Image
kind, args = sys.argv[1], sys.argv[2:]
V = 'temp/v2covers/v2-%s_000000.png'
for i in range(0, len(args), 2):
    cid, title = args[i], args[i + 1]
    dirs = [d for d in glob.glob(f'output/{"shorts" if kind == "short" else "long"}/*') if re.sub(r'_\d{4}-\d{2}-\d{2}_\d{2}-\d{2}$', '', os.path.basename(d)) == title]  # strip the _YYYY-MM-DD_HH-MM stamp (rsplit('_20') broke on 20:xx times)
    if not dirs: print('!! no folder for', title); continue
    yt, fb, tt = (f'{cid}-yt', f'{cid}-fb', f'{cid}-tt') if kind == 'short' else (cid, f'{cid}-f', f'{cid}-t')
    for p in (yt, fb, tt):
        assert os.path.exists(V % p), V % p
    for d in dirs:
        os.makedirs(d + '/old_thumbs', exist_ok=True)
        for f in ('new_cover', 'new_cover_fb_ig', 'new_cover_tiktok', 'ig_cover'):
            if os.path.exists(f'{d}/{f}.jpg') and not os.path.exists(f'{d}/old_thumbs/prev_{f}.jpg'):
                shutil.copy(f'{d}/{f}.jpg', f'{d}/old_thumbs/prev_{f}.jpg')
        Image.open(V % yt).convert('RGB').save(d + '/new_cover.jpg', quality=92)
        Image.open(V % fb).convert('RGB').save(d + '/new_cover_fb_ig.jpg', quality=92)
        Image.open(V % tt).convert('RGB').crop((0, 240, 1080, 1680)).save(d + '/new_cover_tiktok.jpg', quality=92)
        if kind == 'long' and os.path.exists(d + '/ig_cover.jpg'):
            Image.open(V % fb).convert('RGB').save(d + '/ig_cover.jpg', quality=92)
        print('ok', os.path.basename(d))
