"""Self-made tileable PBR sets, used only for slots that have no CC0 scan yet. usage: fallback.py <public/textures>
Each slot: <slot>_c.webp (sRGB colour)  <slot>_n.webp (GL normal)  <slot>_r.webp (R=AO G=roughness B=height)"""
import sys, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, distance_transform_edt as edt
out = sys.argv[1]; N = 1024; rng = np.random.default_rng(7)
def fbm(f0, o=5, g=.5, seed=0):
    r = np.random.default_rng(seed); a = np.zeros((N, N)); w = 1
    for i in range(o):
        s = N / (f0 * 2 ** i); n = gf(r.standard_normal((N, N)), s / 2.2, mode='wrap'); a += w * n / n.std(); w *= g
    a -= a.mean(); return a / a.std()
def save(slot, col, h, rough, strength, ao=None):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * strength; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * strength
    n = np.dstack([-gx, gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    hh = (h - h.min()) / (np.ptp(h) + 1e-9); ao = np.clip(1 - 2.2 * np.clip(gf(hh, 6, mode='wrap') - hh, 0, 1), 0, 1) if ao is None else ao
    q = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
    q(col).save(f'{out}/{slot}_c.webp', quality=88); q(n * .5 + .5).save(f'{out}/{slot}_n.webp', quality=92); q(np.dstack([ao, rough, hh])).save(f'{out}/{slot}_r.webp', quality=88)
C = lambda c, v: np.asarray(c)[None, None] * v[..., None]
yy, xx = np.mgrid[0:N, 0:N]
# asphalt: packed aggregate
p = rng.random((9000, 2)) * N; m = np.zeros((N, N), int); m[p[:, 0].astype(int), p[:, 1].astype(int)] = 1
d, ix = edt(np.tile(m, (3, 3)) == 0, return_indices=True); d = d[N:2 * N, N:2 * N]; cid = (ix[0][N:2 * N, N:2 * N] % N) * N + ix[1][N:2 * N, N:2 * N] % N
tone = np.random.default_rng(1).random(N * N)[cid]; st = np.clip(1 - d / 7, 0, 1) ** .6; h = st * (.5 + .5 * tone) + .1 * fbm(4) + .05 * fbm(200, 2)
save('asphalt', C((.30, .30, .305), .55 + .5 * tone * st + .06 * fbm(3)), h, .78 + .1 * (1 - st) + .03 * fbm(8), 2.2)
def pavers(slot, w, h_, bond, base, var, gap=3, seed=3):
    row = yy // h_; off = (row % 2) * (w // 2) if bond else 0; cx = ((xx + off) % N) // w; u = ((xx + off) % N) % w; v = yy % h_
    e = np.minimum(np.minimum(u, w - 1 - u), np.minimum(v, h_ - 1 - v)); b = np.clip((e - gap) / 5, 0, 1); t = np.random.default_rng(seed).random((64, 64))[row % 64, cx % 64]
    hh = b * .9 + .06 * t + .035 * fbm(60, 4, .7, 5); col = C(base, (1 - var + 2 * var * t) * (.45 + .55 * b) * (1 + .05 * fbm(5, 6, .6, 9))); save(slot, col, hh, .8 - .1 * t + .1 * (1 - b), 2.5)
pavers('pavers', 128, 64, True, (.47, .45, .42), .09); pavers('plaza', 256, 256, False, (.46, .43, .39), .06, 2, 8); pavers('stone', 256, 128, True, (.62, .56, .47), .08, 2, 12)
n = fbm(90, 4, .7, 21); save('plaster', C((.78, .76, .71), 1 + .02 * fbm(3, 5, .6, 22)), .5 * n + .2 * fbm(12, 3, .5, 23), .86 + .03 * n, .11)
n = fbm(50, 5, .7, 31); save('concrete', C((.44, .43, .41), 1 + .06 * fbm(4, 7, .62, 32)), .5 * n, .82 + .05 * fbm(6, 4, .5, 33), .12)
n = fbm(110, 4, .8, 41); m2 = fbm(5, 5, .6, 42); save('grass', np.clip(C((.13, .19, .06), 1 + .35 * n) + C((.05, .03, 0), .4 * m2), 0, 1), n + .4 * m2, .9 + 0 * n, .5)
a = np.random.default_rng(5).standard_normal((N, N)); b = gf(a, (26, 3), mode='wrap'); b /= b.std(); save('bark', C((.36, .33, .29), 1 + .13 * b + .08 * fbm(5, 5, .6, 52)), b + .4 * fbm(40, 4, .6, 53), .88 + 0 * b, .5)
w1 = np.sin(xx * 2 * np.pi / 8) * np.cos(yy * 2 * np.pi / 8); save('fabric', C((.5, .5, .5), 1 + .1 * w1 + .05 * fbm(4, 6, .6, 61)), w1 + .3 * fbm(90, 3, .6, 62), .72 + .05 * w1, .35)
