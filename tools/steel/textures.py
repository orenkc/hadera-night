# Downloads CC0 scans from Poly Haven and packs them into vertical strips, one 512px layer under the other:
# *_c.webp = colour, *_n.webp = normal.x, normal.y, roughness.   usage: python3 textures.py <cache dir> <out dir>
import io, json, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
CACHE, OUT = sys.argv[1], sys.argv[2]; os.makedirs(CACHE, exist_ok=True)
# (texture, how much colour to remove, brightness to settle on): neutral layers get their colour from the model's tint
GROUND = [('sparse_grass', 1, 150), ('forrest_ground_01', .8, 150), ('forest_leaves_03', .25, 0), ('brown_mud_dry', .2, 0), ('marble_cliff_01', .72, 128), ('coast_sand_02', .1, 150), ('brown_mud_03', .1, 0), ('farm_soil', .15, 0)]
BUILD = [('thatch_roof_angled', 1, 160), ('weathered_brown_planks', .55, 150), ('bark_brown_02', .5, 120), ('castle_wall_slates', .25, 0), ('large_sandstone_blocks_01', .2, 0), ('clay_plaster', 1, 175), ('beige_wall_001', 1, 185), ('clay_roof_tiles_02', .35, 128),
  ('grey_roof_tiles_02', .2, 0), ('red_brick_03', .1, 0), ('concrete_wall_006', .9, 160), ('corrugated_iron', .9, 165), ('blue_metal_plate', 1, 170), ('hessian_230', 1, 170), ('fabric_leather_02', 1, 165), ('marble_01', .3, 0), ('cobblestone_floor_08', .2, 0), ('poly_wool_herringbone', 1, 170), ('marble_cliff_01', .8, 140), ('dry_ground_01', .4, 0)]
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'texture-build'}), timeout=90).read()
def neutral(im, k, mean):
    a = np.asarray(im).astype('f4'); g = a @ [.3, .59, .11]; a = a * (1 - k) + g[..., None] * k
    if mean: a = (a - a.mean()) * min(1.25, 42 / max(8, a.std())) + mean
    return Image.fromarray(np.clip(a, 0, 255).astype('u1'))
def layer(spec):
    name, grey, mean = spec
    f = json.loads(get(f'https://api.polyhaven.com/files/{name}')); out = []
    for key in ('Diffuse', 'nor_gl', 'Rough'):
        p = f'{CACHE}/{name}_{key}.jpg'
        if not os.path.exists(p):
            k = key if key in f else next(x for x in f if x.lower().startswith(key.lower()[:4]))
            open(p, 'wb').write(get(f[k]['1k']['jpg']['url']))
        out.append(Image.open(p).convert('RGB' if key != 'Rough' else 'L').resize((512, 512), Image.LANCZOS))
    d, n, r = out; nx, ny, _ = n.split(); return neutral(d, grey, mean), Image.merge('RGB', (nx, ny, r))
for tag, names in (('ground', GROUND), ('build', BUILD)):
    with ThreadPoolExecutor(6) as ex: ls = list(ex.map(layer, names))
    for i, s in enumerate('cn'):
        im = Image.new('RGB', (512, 512 * len(ls)))
        for k, l in enumerate(ls): im.paste(l[i], (0, 512 * k))
        im.save(f'{OUT}/{tag}_{s}.webp', quality=82 if s == 'c' else 86, method=6)
        im.resize((256, 256 * len(ls)), Image.LANCZOS).save(f'{OUT}/{tag}_{s}_m.webp', quality=82, method=6)
json.dump({'source': 'https://polyhaven.com', 'licence': 'CC0', 'ground': [g[0] for g in GROUND], 'build': [b[0] for b in BUILD], 'plants': ['island_tree_01', 'island_tree_02', 'island_tree_03', 'tree_small_02', 'searsia_burchellii', 'fir_tree_01'], 'sky': 'kloofendal_48d_partly_cloudy_puresky'}, open(f'{OUT}/CREDITS.json', 'w'), indent=1)
