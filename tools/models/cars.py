"""Three unbranded parked cars built from section lofts. usage: cars.py out.glb [render]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
reset()
PAINT = mat('carpaint', (.5, .5, .52), .3, 0, coat=1); GL = mat('carglass', (.01, .012, .014), .04); PL = mat('plastic', (.018, .018, .02), .6); GLO = mat('plastic_gloss', (.012, .012, .014), .15); RUB = mat('rubber', (.012, .012, .013), .85); ALU = mat('alloy', (.4, .41, .43), .3, 1); CHR = mat('chrome', (.75, .76, .78), .1, 1)
HL = mat('car_headlight', (.75, .8, .85), .06); TL = mat('car_taillight', (.35, .008, .008), .1); PLT = mat('car_plate', (.9, .72, .05), .4); IND = mat('indicator', (.9, .32, .02), .2); GAP = mat('gap', (.003, .003, .003), .9)
def ip(T, y):
    if y <= T[0][0]: return T[0][1]
    for (a, u), (b, v) in zip(T, T[1:]):
        if y <= b: k = (y - a) / (b - a); return u + (v - u) * k
    return T[-1][1]
def car(name, L, W, wb, R, belt, top, plan, sill, ang, pillars, hatch):
    """belt/top/plan/sill: profiles over y (rear -> front)."""
    root = empty(name); h = L / 2; O = []
    ys = sorted(set([y for y, _ in belt] + [y for y, _ in top] + [y for y, _ in plan] + [-h + .02, h - .02])); st = [ys[0]]
    for a, b in zip(ys, ys[1:]):
        n = max(1, round((b - a) / .14)); st += [a + (b - a) * (i + 1) / n for i in range(n)]
    st = [y for i, y in enumerate(st) if i == 0 or y - st[i - 1] > 1e-4]; secs = []
    for y in st:
        w, zb, zt, zs = ip(plan, y) * W / 2, ip(belt, y), max(ip(top, y), ip(belt, y) + .012), ip(sill, y); cab = min(1, max(0, (zt - zb) / .42)); tw = w * (1 - .035 - ang * cab)
        P = [(0, zs), (w * .82, zs), (w * .955, zs + .03), (w * .99, zs + .13), (w * .975, zs + (zb - zs) * .48), (w * 1., zb - .13), (w * .985, zb - .045), (w * .945, zb), (w * .915, zb + .004 + .012 * cab), (tw * (1 - .02) + (w * .9 - tw) * .5, zb + (zt - zb) * .5), (tw, zt - .075 * cab - .006), (tw * .93, zt - .022 * cab - .003), (tw * .6, zt + .008 * cab), (0, zt + .018 * cab + .004)]
        secs.append([V((x, y, z)) for x, z in P])
    m = len(secs[0]); vs = []; idx = []
    for s in secs:
        row = [];
        for p in s: row.append(len(vs)); vs.append(p)
        for p in reversed(s[1:-1]): row.append(len(vs)); vs.append(V((-p.x, p.y, p.z)))
        idx.append(row)
    n = len(idx[0]); fs = []; fm = []
    for i in range(len(idx) - 1):
        yc = (st[i] + st[i + 1]) / 2; cab = (ip(top, yc) - ip(belt, yc))
        for k in range(n):
            k2 = (k + 1) % n; f = (idx[i][k], idx[i][k2], idx[i + 1][k2], idx[i + 1][k]); fs.append(f); kk = k if k < m - 1 else n - 1 - k; g = 0
            pil = any(abs(yc - p) < .05 for p in pillars[1:-1])
            if kk in (8, 9) and cab > .16 and pillars[0] + .0 < yc < pillars[-1] and not pil: g = 1
            slope = abs(ip(top, st[i + 1]) - ip(top, st[i])) / (st[i + 1] - st[i])
            if kk in (11, 12) and slope > .27 and cab > .08 and yc > 0: g = 1
            if kk in (11, 12) and slope > .27 and cab > .1 and yc < 0: g = 1
            fm.append(g)
    fs += [tuple(reversed(idx[0])), tuple(idx[-1])]; fm += [0, 0]
    b = mesh('body', vs, fs, PAINT); b.data.materials.append(GL)
    at = b.data.attributes.new('crease_edge', 'FLOAT', 'EDGE')
    for p, g in zip(b.data.polygons, fm): p.material_index = g
    em = {}
    for p in b.data.polygons:
        for e in p.edge_keys: em.setdefault(e, []).append(p.material_index)
    for e in b.data.edges:
        ms = em.get(tuple(sorted(e.vertices)), [])
        if len(set(ms)) > 1: at.data[e.index].value = .75
        a, c = (b.data.vertices[v].co for v in e.vertices)
        if abs(a.y) > h - .03 and abs(c.y) > h - .03: at.data[e.index].value = .35
    subsurf(b, 2)
    cut = []
    for sy in (-1, 1): cut.append(lathe('c', [(0, -W), (R + .045, -W), (R + .045, W), (0, W)], GAP, 48, 'X', (0, sy * wb / 2, R + .01)))
    cc = join('cut', cut); inner = box('core', (0, 0, .5), (W * .62, L * .9, .5), GAP)
    md = mod(b, 'BOOLEAN', operation='DIFFERENCE', object=cc, solver='EXACT'); apply(b); bpy.data.objects.remove(cc); autosmooth(b, 32); O += [b]; bpy.data.objects.remove(inner)
    for sy in (-1, 1):       # wheel wells + arches
        c = (0, sy * wb / 2, R + .01); O.append(lathe('well', [(R + .046, -W * .47), (R + .046, W * .47)], GAP, 40, 'X', c)); O.append(lathe('ax', [(0, -W * .33), (R + .05, -W * .33), (R + .05, W * .33), (0, W * .33)], GAP, 32, 'X', c))
        for s in (-1, 1):
            x = s * ip(plan, sy * wb / 2) * W / 2 * .985; pts = [(x, c[1] + (R + .05) * math.cos(a), c[2] + (R + .05) * math.sin(a)) for a in [math.radians(-12 + 204 * i / 16) for i in range(17)]]
            O.append(tube('arch', pts, .016, PL, 8, smooth_path=False))
            tw = .205; X = s * (W / 2 * .985 - tw / 2 - .012); r0 = R * .69; w = tw / 2
            pr = [(p.x, p.y) for p in catmull([(r0, -w * .8, 0), (r0 + .02, -w * .97, 0), (R - .035, -w, 0), (R - .008, -w * .84, 0), (R, -w * .5, 0), (R, w * .5, 0), (R - .008, w * .84, 0), (R - .035, w, 0), (r0 + .02, w * .97, 0), (r0, w * .8, 0)], 3)]
            O.append(lathe('ty', pr, RUB, 48, 'X', (X, c[1], R))); xo = X + s * w * .72
            O.append(lathe('rm', [(r0 + .004, s * w * .82), (r0 - .012, s * w * .8), (r0 - .02, s * w * .5), (r0 - .03, -s * w * .6)], ALU, 48, 'X', (X, c[1], R))); O.append(lathe('dk', [(0, 0), (r0 - .02, 0)], GAP, 32, 'X', (X + s * .005, c[1], R)))
            O.append(lathe('dsc', [(0, .0), (r0 * .72, 0)], CHR, 32, 'X', (X + s * .012, c[1], R)))
            for i in range(5 if name != 'car2' else 7):
                q = 5 if name != 'car2' else 7
                for d in (-1, 1):
                    a0 = 2 * math.pi * i / q; S = []
                    for u in (0, .3, .75, 1): r = .02 + (r0 - .028) * u; a = a0 + d * (.05 + .13 * u); cx = V((xo + s * .02 * math.sin(u * 2.2) - s * .012, c[1] + r * math.cos(a), R + r * math.sin(a))); tn = V((0, -math.sin(a), math.cos(a))); S.append([cx + V((p[1], 0, 0)) + tn * p[0] for p in sup(.014 - .003 * u, .012, 3, 8)])
                    O.append(loft('sp', S, ALU, 1))
            O.append(lathe('cap', [(0, s * .012), (.028, s * .01), (.034, 0)], ALU, 20, 'X', (xo, c[1], R)))
    # surface probe for placing details
    from mathutils.bvhtree import BVHTree
    bv = BVHTree.FromPolygons([v.co.copy() for v in b.data.vertices], [tuple(p.vertices) for p in b.data.polygons])
    def side(s, y, z, o=.002): r = bv.ray_cast(V((s * 3, y, z)), V((-s, 0, 0))); return (r[0] + V((s * o, 0, 0))) if r[0] else V((s * W / 2, y, z))
    def end(s, x, z, o=.002): r = bv.ray_cast(V((x, s * 5, z)), V((0, -s, 0))); return (r[0] + V((0, s * o, 0))) if r[0] else V((x, s * h, z))
    def panel(nm_, F, nu, nv, mt, th=.012):
        vs = [F(i / nu, j / nv) for i in range(nu + 1) for j in range(nv + 1)]; q = nv + 1; o = mesh(nm_, vs, [(i * q + j, i * q + j + 1, (i + 1) * q + j + 1, (i + 1) * q + j) for i in range(nu) for j in range(nv)], mt); solid(o, th, 0); o.data.shade_smooth(); return o
    zb = ip(belt, 0); zs0 = ip(sill, 0)
    for s in (-1, 1):
        for y in pillars[1:-1] + [pillars[-1] - .05]:       # door gaps
            yy = y; O.append(tube('gap', [side(s, yy + (.02 if z < .5 else 0), z, -.001) for z in [zs0 + .08 + (zb - zs0 - .1) * i / 7 for i in range(8)]], .004, GAP, 6))
        O.append(tube('gapb', [side(s, y, zs0 + .1, -.001) for y in [pillars[1] - .55 + (pillars[-1] - pillars[1] + .5) * i / 14 for i in range(15)]], .004, GAP, 6)) if False else None
        O.append(panel('sk', lambda u, v, s=s: side(s, -wb / 2 + R + .1 + u * (wb - 2 * R - .2), zs0 + .02 + v * .09, .004), 16, 2, PL, .02))
        for y in [pillars[1] + .16] + [p + .16 for p in pillars[2:-1]]:
            c = side(s, y, zb - .1, .014); O.append(tube('hdl', [c + V((-s * .012, -.09, 0)), c + V((0, -.06, .002)), c + V((0, .05, .002)), c + V((-s * .012, .08, 0))], .0095, PAINT, 10))
        y = pillars[-1] - .06; c = side(s, y, zb + .0, .0); O.append(tube('mst', [c, c + V((s * .07, .01, .03))], .02, PL, 10)); O.append(loft('mir', [[c + V((s * (.13 + a), yy, .06 + b)) for a, b in sup(.085 * k, .055 * k, 3, 12)] for yy, k in ((-.035, .92), (-.03, 1), (.02, .95), (.06, .6), (.075, .2))], PAINT, 2))
        # lamps wrap the corners
        fz = ip(belt, h - .1); O.append(panel('hl', lambda u, v, s=s: end(1, s * W / 2 * (.5 + .40 * u), fz - .17 + v * (.085 + .03 * u) + .03 * u, .003), 10, 4, HL)); O.append(tube('hlb', [end(1, s * W / 2 * (.5 + .4 * u), fz - .178 + .03 * u, .006) for u in (0, .33, .66, 1)], .006, CHR, 8))
        rz = ip(belt, -h + .08); O.append(panel('tl', lambda u, v, s=s: end(-1, s * W / 2 * (.55 + .34 * u), rz - .22 + v * (.13 + .03 * u), .004), 8, 4, TL)); O.append(panel('tli', lambda u, v, s=s: end(-1, s * W / 2 * (.58 + .28 * u), rz - .245 + v * .018, .005), 6, 1, IND))
    gz = ip(belt, h - .1) - .2; O.append(panel('gr', lambda u, v: end(1, (u - .5) * W * .56, gz - .02 + v * .055, .003), 12, 3, GLO)); O.append(panel('gr2', lambda u, v: end(1, (u - .5) * W * .66 * (1 - .12 * (1 - v)), ip(sill, h) + .05 + v * .1, .003), 12, 3, PL)); O.append(panel('dif', lambda u, v: end(-1, (u - .5) * W * .72, ip(sill, -h) + .05 + v * .1, .004), 12, 3, PL))
    for k in range(3): O.append(tube('gs', [end(1, (u - .5) * W * .52, gz - .008 + k * .016, .008) for u in (0, .25, .5, .75, 1)], .003, CHR, 6))
    for s, z in ((1, ip(sill, h) + .12), (-1, .56 if hatch else .6)):
        c = end(s, 0, z, .012); vs = [c + V((x, 0, zz)) for x, zz in ((-.26, -.056), (.26, -.056), (.26, .056), (-.26, .056))]; q = mesh('pl', vs, [(0, 1, 2, 3)], PLT, False); l = q.data.uv_layers.new(name='UVMap')
        for li in q.data.loops: k = li.vertex_index; u, v = [(0, 0), (1, 0), (1, 1), (0, 1)][k]; l.data[li.index].uv = (u if s < 0 else 1 - u, v)
        nrm = q.data.polygons[0].normal.y * s
        if nrm < 0: q.data.flip_normals()
        O.append(box('plb', c + V((0, -s * .006, 0)), (.54, .008, .13), PL, .002, 1))
    O.append(tube('wip', [(-.35, pillars[-1] + .06, ip(belt, pillars[-1] + .1) + .06), (.1, pillars[-1] + .1, ip(belt, pillars[-1] + .1) + .05)], .007, PL, 6)); O.append(tube('ant', [(0, -h * .45, ip(top, -h * .45)), (0, -h * .52, ip(top, -h * .45) + .16)], .004, PL, 6))
    hi = join(name + '_m', O, root); lo = hi.copy(); lo.data = hi.data.copy(); lo.name = name + '_lo'; bpy.context.scene.collection.objects.link(lo); lo.parent = root
    mod(lo, 'DECIMATE', ratio=.085); apply(lo); lo.data.name = name + '_lo'; lo.hide_render = True; return hi
# hatchback / compact SUV / sedan
car('car0', 4.02, 1.74, 2.55, .305, [(-2.01, .78), (-1.8, .93), (-.9, .95), (.8, .91), (1.0, .93), (1.6, .82), (1.88, .7), (2.01, .56)], [(-2.01, .79), (-1.93, .97), (-1.62, 1.36), (-1.3, 1.44), (-.3, 1.49), (.3, 1.43), (1.02, .96), (1.6, .83), (1.88, .71), (2.01, .57)], [(-2.01, .8), (-1.85, .93), (-1.2, 1), (1.1, 1), (1.6, .95), (1.86, .84), (2.01, .62)], [(-2.01, .34), (-1.7, .24), (1.7, .22), (2.01, .3)], .13, [-1.55, -.62, .28, .98], True)
car('car1', 4.32, 1.83, 2.64, .345, [(-2.16, .9), (-1.98, 1.04), (-.9, 1.06), (.8, 1.02), (1.05, 1.03), (1.75, .95), (2.03, .82), (2.16, .66)], [(-2.16, .91), (-2.08, 1.1), (-1.85, 1.5), (-1.45, 1.6), (-.3, 1.65), (.3, 1.59), (1.07, 1.06), (1.75, .96), (2.03, .83), (2.16, .67)], [(-2.16, .84), (-2.0, .95), (-1.3, 1), (1.2, 1), (1.75, .96), (2.02, .87), (2.16, .68)], [(-2.16, .4), (-1.8, .3), (1.8, .29), (2.16, .38)], .12, [-1.78, -.66, .28, 1.02], True)
car('car2', 4.6, 1.8, 2.7, .32, [(-2.3, .8), (-2.12, .95), (-1.5, .97), (-.9, .95), (.7, .91), (.95, .92), (1.8, .81), (2.13, .69), (2.3, .54)], [(-2.3, .81), (-2.14, .98), (-1.62, 1.03), (-.95, 1.38), (-.6, 1.44), (-.1, 1.45), (.3, 1.4), (.98, .95), (1.8, .82), (2.13, .7), (2.3, .55)], [(-2.3, .8), (-2.12, .93), (-1.4, 1), (1.2, 1), (1.8, .95), (2.12, .84), (2.3, .6)], [(-2.3, .36), (-1.9, .25), (1.9, .23), (2.3, .3)], .14, [-1.35, -.55, .32, .95], False)
print('tris', tris())
if len(sys.argv) > 2:
    for i in range(3): bpy.data.objects[f'car{i}'].location = ((i - 1) * 2.6, (i - 1) * -.6, 0)
    studio(sys.argv[2] + '_a.png', (6.5, 7.5, 2.2), (0, 0, .6), (1000, 620), 50, 14); studio(sys.argv[2] + '_b.png', (-6, -7.5, 2.4), (0, 0, .6), (1000, 620), 50, 14)
    for i in range(3): bpy.data.objects[f'car{i}'].location = (0, 0, 0)
export(sys.argv[1])
