# Joins the plant sprites into texture strips and shrinks the sky. usage: python3 pack.py <impostor dir> <sky.hdr> <out dir>
import sys, json, numpy as np; from PIL import Image
SRC, SKY, OUT = sys.argv[1:4]; N = ['oak', 'round', 'wide', 'umbra', 'fir', 'fir2', 'bush']; N = [n for n in N if __import__('os').path.exists(f'{SRC}/{n}_c.webp')]; meta = []
ims = {s: [Image.open(f'{SRC}/{n}_{s}.webp').convert('RGBA' if s == 'c' else 'RGB') for n in N] for s in 'cn'}
for s in 'cn':
    w, h = ims[s][0].size; o = Image.new(ims[s][0].mode, (w, h * len(N)))
    for i, im in enumerate(ims[s]): o.paste(im, (0, i * h))
    o.save(f'{OUT}/trees_{s}.webp', quality=82 if s == 'c' else 72, method=6, exact=True); o.resize((w // 2, h * len(N) // 2), Image.LANCZOS).save(f'{OUT}/trees_{s}_m.webp', quality=80, method=6, exact=True)
for n in N: h, half, r = map(float, open(f'{SRC}/{n}.txt').read().split()); meta.append({'n': n, 'h': h, 'half': half, 'r': r})
d = open(SKY, 'rb').read(); p = d.index(b'\n\n') + 2; e = d.index(b'\n', p); H, W = int(d[p:e].split()[1]), int(d[p:e].split()[3]); q = e + 1; im = np.zeros((H, W, 4), 'u1'); b = np.frombuffer(d, 'u1')
for y in range(H):
    q += 4
    for c in range(4):
        x = 0
        while x < W:
            n = int(b[q]); q += 1
            if n > 128: im[y, x:x + n - 128, c] = b[q]; q += 1; x += n - 128
            else: im[y, x:x + n, c] = b[q:q + n]; q += n; x += n
f = im[..., :3].astype('f4') * np.exp2(im[..., 3:].astype('f4') - 136); f = f.reshape(H // 4, 4, W // 4, 4, 3).mean((1, 3)); f = np.minimum(f, 6.0); g = np.maximum(f.max(-1), 1e-6); ex = np.ceil(np.log2(g)); m = np.clip(f / np.exp2(ex)[..., None] * 256, 0, 255)
open(f'{OUT}/sky.bin', 'wb').write(np.concatenate([m, (ex + 128)[..., None]], -1).astype('u1').tobytes()); json.dump({'trees': meta, 'sky': [W // 4, H // 4]}, open(f'{OUT}/meta.json', 'w')); print(meta, W // 4, H // 4, f.mean((0, 1)))
