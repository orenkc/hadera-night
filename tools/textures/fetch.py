"""Download CC0 PBR scans from Poly Haven and pack them. usage: fetch.py <cache dir> <public/textures>
<slot>_c = colour, <slot>_n = GL normal, <slot>_r = R:AO G:roughness B:height"""
import sys, os, json, urllib.request, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
cache, out = sys.argv[1:3]; os.makedirs(cache, exist_ok=True)
SETS = dict(asphalt=('asphalt_02', '2k'), pavers=('brick_pavement_03', '2k'), plaza=('concrete_pavement', '1k'), stone=('large_grey_tiles', '1k'), plaster=('plastered_wall', '2k'), concrete=('concrete_floor_worn_001', '1k'), grass=('leafy_grass', '1k'), bark=('japanese_zelkova_bark', '1k'), fabric=('cotton_jersey', '1k'))
HDRI = ('cobblestone_street_night', '1k')
def get(u, p):
    if not os.path.exists(p):
        with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (asset fetch script)'}), timeout=60) as r: b = r.read()
        open(p, 'wb').write(b)
    return p
info = lambda s: json.load(open(get(f'https://api.polyhaven.com/files/{s}', f'{cache}/{s}.json')))
def one(kv):
    slot, (s, res) = kv; d = info(s); g = lambda k: Image.open(get(d[k][res]['jpg']['url'], f'{cache}/{s}_{k}_{res}.jpg'))
    g('Diffuse').convert('RGB').save(f'{out}/{slot}_c.webp', quality=86, method=5); g('nor_gl').convert('RGB').save(f'{out}/{slot}_n.webp', quality=90, method=5)
    arm = np.asarray(g('arm').convert('RGB')); h = np.asarray(g('Displacement').convert('L').resize(arm.shape[1::-1])).astype(float); lo, hi = np.percentile(h, [1, 99]); h = np.clip((h - lo) / max(1, hi - lo) * 255, 0, 255).astype(np.uint8)
    Image.fromarray(np.dstack([arm[..., 0], arm[..., 1], h])).save(f'{out}/{slot}_r.webp', quality=86, method=5); return slot, s
with ThreadPoolExecutor(4) as p: done = list(p.map(one, SETS.items()))
b = get(info(HDRI[0])['hdri'][HDRI[1]]['hdr']['url'], f'{cache}/{HDRI[0]}.hdr'); open(f'{out}/night.hdr', 'wb').write(open(b, 'rb').read())
json.dump([dict(slot=a, asset=s, url=f'https://polyhaven.com/a/{s}', license='CC0-1.0') for a, s in done + [('night.hdr', HDRI[0])]], open(f'{out}/CREDITS.json', 'w'), indent=1); print(done)
