"""Trees and bushes of the coastal plain: fan palm, date palm, eucalyptus, cypress, citrus, bougainvillea, plus a flowering crown.
Leaf cards reuse the ficus atlas. usage: trees.py out.glb [render]"""
import sys, os, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1]; reset()
BK = mat('bark', (.17, .15, .13), .85); LF = mat('foliage', (.05, .12, .03), .5); PB = mat('palmbark', (.2, .14, .09), .9); PL = mat('palmleaf', (.1, .2, .04), .5); DRY = mat('palmdry', (.3, .2, .09), .8); OR = mat('orange', (.9, .3, .02), .5); DT = mat('dates', (.5, .2, .03), .6)
def cards(nm, pts, size, root, seed, hang=0., mat_=None):
    """pts: (centre, outward normal). hang tips the sprays downwards"""
    random.seed(seed); vs, fs, uvs, ns = [], [], [], []
    for p, o in pts:
        n = (o + V((random.gauss(0, .5), random.gauss(0, .5), random.gauss(.1, .4)))).normalized(); r = n.cross(V((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1)))).normalized(); u = n.cross(r)
        if hang: u = (u * (1 - hang) + V((0, 0, -1)) * hang).normalized(); r = u.cross(n).normalized()
        s = size * random.uniform(.75, 1.25); b = len(vs); tl = random.randrange(4); ux, uy = (tl % 2) * .5, (tl // 2) * .5; bend = n * s * .16
        vs += [p - r * s - u * s - bend, p + r * s - u * s - bend, p + r * s + bend * .4, p + r * s + u * s - bend, p - r * s + u * s - bend, p - r * s + bend * .4]; fs += [(b, b + 1, b + 2, b + 5), (b + 5, b + 2, b + 3, b + 4)]
        U = [(ux, uy), (ux + .5, uy), (ux + .5, uy + .25), (ux + .5, uy + .5), (ux, uy + .5), (ux, uy + .25)]; uvs += [U[0], U[1], U[2], U[5], U[5], U[2], U[3], U[4]]; ns += [(o * .75 + n * .45).normalized()] * 6
    me = bpy.data.meshes.new(nm); me.from_pydata(vs, [], fs); me.update(); ob = obj(nm, me, mat_ or LF, root); l = me.uv_layers.new(name='UVMap')
    for i, x in enumerate(uvs): l.data[i].uv = x
    me.shade_smooth(); me.normals_split_custom_set_from_vertices(ns); return ob
def blob(c, rx, rz, n, seed, lo=-.8, k=.25):
    random.seed(seed); P = []
    for i in range(n):
        a, z = random.random() * 6.283, random.uniform(lo, 1); s = math.sqrt(max(0, 1 - z * z)); p = V((rx * s * math.cos(a), rx * s * math.sin(a), rz * z)) * random.uniform(.72, 1.02); p *= 1 + k * noise.noise(p * 1.1 + V((seed, 3, 1))); P.append((V(c) + p, (p + V((0, 0, .3))).normalized()))
    return P
def strips(nm, S, m, root):
    """flat ribbons: S = [(points, widths, side)]"""
    vs, fs = [], []
    for P, W, sd in S:
        b = len(vs)
        for p, w in zip(P, W): vs += [p - sd * w, p + sd * w]
        fs += [(b + 2 * i, b + 2 * i + 1, b + 2 * i + 3, b + 2 * i + 2) for i in range(len(P) - 1)]
    me = bpy.data.meshes.new(nm); me.from_pydata([tuple(v) for v in vs], [], fs); me.update(); return obj(nm, me, m, root)
def fan(top, n, L, seed, lo):
    """Washingtonia: folded fans on long stalks, old ones hanging as a dry skirt"""
    random.seed(seed); S, dry = [], []
    for i in range(n):
        a = i * 2.39996 + random.uniform(-.2, .2); t = i / n; el = 1.25 - t * 2.35 + random.uniform(-.12, .12); d = V((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el))); sd = V((-math.sin(a), math.cos(a), 0)); up = sd.cross(d) * -1; st = L * random.uniform(.8, 1.05); hub = top + d * st + V((0, 0, -.12 * st * st * math.cos(el))); (dry if t > .84 else S).append(([top, top.lerp(hub, .5) + V((0, 0, .05)), hub], [.03, .022, .016], sd))
        k = 5 if lo else 15
        for j in range(k):
            f = (j / (k - 1) * 2 - 1) * 1.75; q = d * math.cos(f) + sd * math.sin(f); l = L * .62 * (1 - .22 * abs(f) / 1.75); e = hub + q * l * .62; tip = hub + q * l + V((0, 0, -.3 * l)); w = q.cross(up).normalized() * (1 if not lo else 1)
            wd = .06 if not lo else .2; (dry if t > .84 else S).append(([hub, e + up * .03, tip], [.012, wd, .008], w))
    return S, dry
def feather(top, n, L, seed, lo):
    """date palm: arched feathers of narrow leaflets"""
    random.seed(seed); S = []
    for i in range(n):
        a = i * 2.39996; t = i / n; el = 1.2 - t * 1.75 + random.uniform(-.1, .1); dh = V((math.cos(a), math.sin(a), 0)); sd = V((-math.sin(a), math.cos(a), 0)); N = 5 if lo else 11; P = []; p = V(top); e = el
        for k in range(N + 1): P.append(V(p)); p = p + (dh * math.cos(e) + V((0, 0, 1)) * math.sin(e)) * L / N; e -= 1.35 / N * (1 + k / N * .5)
        if lo: S.append((P, [.1] + [.42 * math.sin(math.pi * min(1, (k + .7) / N)) + .05 for k in range(1, N + 1)], (sd + V((0, 0, -.25))).normalized())); continue
        S.append((P, [.035 * (1 - k / N * .8) for k in range(N + 1)], sd))
        for k in range(1, N * 2):
            f = k / (N * 2); q = f * N; i0 = min(N - 1, int(q)); b = P[i0].lerp(P[i0 + 1], q - i0); dr = (P[i0 + 1] - P[i0]).normalized(); l = L * .2 * math.sin(math.pi * (.12 + .8 * f)) ** .7
            for s in (-1, 1): v = (sd * s * .85 + dr * .6 + V((0, 0, .18))).normalized(); S.append(([b, b + v * l * .55, b + v * l + V((0, 0, -.12 * l))], [.01, .024, .004], dr))
    return S
def palm(nm, H, r0, r1, seed, kind):
    root = empty(nm); random.seed(seed); lean = V((random.uniform(-.25, .25), random.uniform(-.25, .25), 0)); path = [V((0, 0, -.1)), V((0, 0, .35)) + lean * .05, V((0, 0, H * .5)) + lean * .5, V((0, 0, H)) + lean]
    for lo in (0, 1):
        t = tube('t', path, [r0 * 1.35, r0, r1, r1 * 1.05], PB, 7 if lo else 14, 4 if lo else 22)
        if not lo:
            for v in t.data.vertices: z = v.co.z; c = V((lean.x * max(0, z / H) ** 1, lean.y * max(0, z / H), z)); v.co = c + (v.co - c) * (1 + (.09 if kind == 'fan' else .2) * (abs((z * (3.2 if kind == 'fan' else 4.6)) % 1 - .5) * 2 - .3))
        join(f'{nm}_wood' + ('_lo' if lo else ''), [t], root); top = path[-1]
        if kind == 'fan': S, dry = fan(top, 22 if lo else 40, 1.35, seed, lo); L = [strips('s', S, PL, root), strips('d', dry, DRY, root)]
        else: L = [strips('s', feather(top, 20 if lo else 34, 3.3, seed, lo), PL, root)] + ([] if lo else [lathe('d', [(.01, 0), (.09, -.12), (.13, -.4), (.02, -.62)], DT, 7, c=(top.x + .42 * math.cos(a), top.y + .42 * math.sin(a), top.z - .12)) for a in (0, 1.6, 3.2, 4.7)])
        join(f'{nm}_leaves' + ('_lo' if lo else ''), L, root)
palm('fanpalm', 8.6, .21, .15, 5, 'fan'); palm('datepalm', 5.6, .27, .23, 9, 'feather')
def simple(nm, trunk, pts, npts_lo, size, size_lo, seed, hang=0., extra=None):
    root = empty(nm); W = [tube('w', P, r, BK, 9, 4) for P, r in trunk]; w = join(f'{nm}_wood', W, root); wl = w.copy(); wl.data = w.data.copy(); wl.name = f'{nm}_wood_lo'; bpy.context.scene.collection.objects.link(wl); wl.parent = root; mod(wl, 'DECIMATE', ratio=.3); apply(wl)
    a = cards(f'{nm}_leaves', pts, size, root, seed, hang); random.seed(seed); lo = random.sample(pts, npts_lo); b = cards(f'{nm}_leaves_lo', lo, size_lo, root, seed + 1, hang)
    if extra: e = extra(); join(f'{nm}_leaves', [a] + e, root)
# eucalyptus: tall pale trunk, airy hanging clouds of leaves
random.seed(21); tr = [([V((0, 0, -.1)), V((.05, .03, 2.2)), V((-.1, .1, 5)), V((.05, .1, 8.4)), V((.15, 0, 11.2))], [.33, .24, .19, .12, .04])]; P = []
for i, (z, a, L, r) in enumerate([(4.2, .4, 2.3, .95), (5.0, 2.7, 2.6, 1.05), (5.9, 4.9, 2.4, 1.1), (6.6, 1.4, 2.4, 1.15), (7.3, 3.5, 2.1, 1.15), (8.0, 5.6, 1.9, 1.1), (8.7, 2.2, 1.6, 1.1), (9.3, 4.3, 1.4, 1.05), (10.0, .3, 1.0, 1.0), (10.8, 3., .5, 1.1), (11.6, .5, .2, .9)]):
    b = V((0, .08, z)); e = b + V((math.cos(a) * L * .8, math.sin(a) * L * .8, L * .75)); tr.append(([b, b.lerp(e, .5) + V((0, 0, -.15)), e], [.09, .055, .02])); P += blob(e + V((0, 0, -.35)), r, r * 1.15, 150, 30 + i, -1, .6)
simple('eucalyptus', tr, P, 330, .3, .62, 21, .7)
P = []; random.seed(8)
for i in range(1500): z = random.random() ** .8; a = random.random() * 6.283; r = .62 * math.sin(math.pi * min(1, .12 + .88 * (1 - z))) ** .75 * random.uniform(.82, 1.04) * (1 if z < .97 else .4); P.append((V((r * math.cos(a), r * math.sin(a), .35 + z * 7)), V((math.cos(a), math.sin(a), .35)).normalized()))
simple('cypress', [([V((0, 0, -.1)), V((0, 0, .7)), V((0, 0, 6))], [.12, .1, .03])], P, 300, .22, .5, 8)
def oranges():
    random.seed(77); o = []
    for p, n in blob((0, 0, 1.75), 1.22, 1.02, 46, 77, -.7, .12): o.append(lathe('o', [(.0, -.052), (.045, -.03), (.055, .0), (.045, .03), (0, .052)], OR, 6, c=tuple(p)))
    return o
simple('citrus', [([V((0, 0, -.1)), V((.03, 0, .5)), V((0, .05, 1.3))], [.09, .075, .05])], blob((0, 0, 1.75), 1.2, 1.0, 900, 5, -.85, .12), 190, .2, .46, 5, 0., oranges)
simple('bougain', [([V((0, 0, -.1)), V((.05, 0, .5)), V((0, .05, 1.2))], [.05, .04, .03])], blob((0, 0, 1.0), .95, .85, 420, 6, -.9, .35) + blob((.75, .1, .75), .7, .6, 230, 7, -.9, .35) + blob((-.55, -.1, 1.45), .62, .5, 180, 9, -.9, .35), 170, .2, .42, 6)
print('tris', tris()); [print(o.name, sum(len(p.vertices) - 2 for p in o.data.polygons)) for o in bpy.data.objects if o.type == 'MESH']
if len(sys.argv) > 2:
    img = bpy.data.images.load(os.path.abspath('public/textures/leaf/leaf_color.webp')); nt = LF.node_tree; t = nt.nodes.new('ShaderNodeTexImage'); t.image = img; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); nt.links.new(t.outputs[0], b.inputs['Base Color']); nt.links.new(t.outputs[1], b.inputs['Alpha'])
    R = ['fanpalm', 'datepalm', 'eucalyptus', 'cypress', 'citrus', 'bougain']
    for i, r in enumerate(R):
        bpy.data.objects[r].location.x = (i - 2.5) * 5.2
        for q in ('_leaves_lo', '_wood_lo'): bpy.data.objects[r + q].hide_render = True
    studio(sys.argv[2], (0, -34, 4), (0, 0, 5.5), (1300, 640), 40, 10, 1500)
    for i, r in enumerate(R):
        bpy.data.objects[r].location.x = 0
        for q in ('_leaves_lo', '_wood_lo'): bpy.data.objects[r + q].hide_render = False
    LF.node_tree.links.clear()
export(out)
