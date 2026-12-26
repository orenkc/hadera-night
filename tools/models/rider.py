"""Seated night-shift rider: helmet, waterproof jacket, trousers, gloves, boots. Same axes as scooter.py."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
reset()
JK = mat('jacket', (.028, .032, .085), .6); JK2 = mat('jacket_accent', (.5, .72, .05), .55); REF = mat('reflector', (.8, .8, .78), .3); PT = mat('trousers', (.022, .023, .027), .72)
SH = mat('boots', (.016, .015, .015), .5); SOLE = mat('sole', (.05, .048, .045), .8); GL = mat('gloves', (.014, .014, .016), .6); HM = mat('helmet', (.03, .035, .12), .22, coat=1); HM2 = mat('helmet_accent', (.6, .83, .05), .25, coat=1); VI = mat('visor', (.01, .012, .016), .05, alpha=1); PL = mat('plastic', (.018, .018, .02), .55); ZIP = mat('zip', (.01, .01, .01), .4)
root = empty('rider')
def nz(p, f, s=0.): return noise.noise(V((p[0] * f + s, p[1] * f - s, p[2] * f + 2 * s)))
def ridge(v): return (1 - abs(v)) ** 3
def limb(name, P, prof, mt, joints, n=64, seg=40, amp=.007, seed=1., flat=1., cuff=False, up=V((0, 0, 1))):
    """cloth sleeve/leg with folds that bunch at joints. prof=[(t,radius)], joints=[(t,width,strength)]"""
    Q = catmull(P, 40); Ls = [0]
    for a, b in zip(Q, Q[1:]): Ls.append(Ls[-1] + (b - a).length)
    T_ = Ls[-1]; vs, fs = [], []; N = None
    def at(t):
        d = t * T_
        for i in range(len(Ls) - 1):
            if Ls[i + 1] >= d: k = (d - Ls[i]) / max(1e-9, Ls[i + 1] - Ls[i]); return Q[i].lerp(Q[i + 1], k)
        return Q[-1].copy()
    def rad(t):
        for (a, ra), (b, rb) in zip(prof, prof[1:]):
            if t <= b: k = (t - a) / (b - a); k = k * k * (3 - 2 * k); return ra + (rb - ra) * k
        return prof[-1][1]
    for i in range(n + 1):
        t = i / n; c = at(t); T = (at(min(1, t + .01)) - at(max(0, t - .01))).normalized()
        N = (up - T * up.dot(T)).normalized() if N is None else (N - T * N.dot(T)).normalized(); B = T.cross(N); r = rad(t)
        for k in range(seg):
            a = 2 * math.pi * k / seg; d = N * math.cos(a) + B * math.sin(a); q = c + d * r
            f = amp * .55 * nz(q, 9, seed) + amp * .5 * (ridge(nz((q.x, q.y, q.z), 14, seed + 3)) - .4)
            for jt, jw, js in joints:
                g = math.exp(-((t - jt) / jw) ** 2); f += js * amp * g * (ridge(math.sin((t - jt) / jw * 5.5 + 1.6 * math.cos(a + seed) + 2 * nz(q, 7, seed))) - .35)
            if cuff and t > .965: f = .003
            vs.append(c + d * (r + f))
    for i in range(n):
        for k in range(seg): a, b = i * seg + k, i * seg + (k + 1) % seg; fs.append((a, b, b + seg, a + seg))
    fs += [tuple(reversed(range(seg))), tuple(range(n * seg, (n + 1) * seg))]
    o = mesh(name, vs, fs, mt); return o, at, rad
def band(at, rad, t, w, mt, extra=.004, seg=40):
    P = [at(t - w), at(t), at(t + w)]; return tube('band', P, [rad(t - w) + extra + .003, rad(t) + extra + .003, rad(t + w) + extra + .003], mt, seg, 3, cap=False)
# ---- torso
T = ((.79, .165, .125, -.3), (.84, .19, .14, -.3), (.93, .186, .137, -.3), (1.05, .178, .13, -.292), (1.17, .196, .136, -.272), (1.28, .218, .138, -.25), (1.345, .212, .124, -.236), (1.39, .172, .106, -.224), (1.42, .118, .094, -.212), (1.445, .096, .09, -.202), (1.47, .092, .088, -.196))
def tor(z):
    for a, b in zip(T, T[1:]):
        if z <= b[0]: k = (z - a[0]) / (b[0] - a[0]); k = k * k * (3 - 2 * k) if False else k; return [a[i] + (b[i] - a[i]) * k for i in (1, 2, 3)]
    return T[-1][1:]
def ring_(z, n, out=0., fold=1.):
    w, d, y = tor(z); L = []
    for a, b in sup(1, 1, 2.35, n):
        p = V((a * (w + out), y + b * (d + out), z)); q = V((a, b, 0)).normalized()
        f = .010 * nz(p, 7, 5) + .008 * (ridge(nz((p.x * 1.2, p.y, p.z * 2.2), 7, 9)) - .4)
        g = math.exp(-((z - .93) / .09) ** 2); f += .011 * g * (ridge(math.sin(z * 62 + 3 * a + 2.4 * nz(p, 6, 2))) - .35)
        if z > 1.4: f *= .25
        L.append(p + q * f * fold)
    return L
zs = [.785 + i * (1.47 - .785) / 70 for i in range(71)]; n = 72; vs = [p for z in zs for p in ring_(z, n)]; fs = []
for i in range(70):
    for k in range(n): a, b = i * n + k, i * n + (k + 1) % n; fs.append((a, b, b + n, a + n))
fs.append(tuple(range(70 * n, 71 * n))); fs.append(tuple(reversed(range(n))))
torso = [mesh('torso', vs, fs, JK)]
def hoop(z, h, mt, out):
    vs, fs = [], []
    for j in range(4): vs += ring_(z + h * j / 3, n, out + (.0 if j in (1, 2) else -.002))
    for j in range(3):
        for k in range(n): a, b = j * n + k, j * n + (k + 1) % n; fs.append((a, b, b + n, a + n))
    return mesh('hoop', vs, fs, mt)
torso += [hoop(1.085, .05, REF, .0035), hoop(1.072, .012, JK2, .003), hoop(1.136, .012, JK2, .003), hoop(1.45, .02, ZIP, .003), hoop(.79, .035, JK, .007)]
# yoke stripe over shoulders + front zip + chest pocket + back vent flap
def on_t(x, z, front=True, out=.004):
    w, d, y = tor(z); k = min(.999, abs(x) / w); return V((x, y + (1 if front else -1) * (d * (1 - k ** 2.35) ** (1 / 2.35) + out), z))
torso.append(tube('zip', [on_t(0, z, True, .006) for z in (.82, .95, 1.1, 1.25, 1.34, 1.39, 1.425, 1.45)], .005, ZIP, 8))
for s in (-1, 1): torso.append(tube('piping', [on_t(s * .185, 1.3, False), on_t(s * .12, 1.265, False), on_t(0.0, 1.25, False)], .0035, JK2, 8)); torso.append(tube('piping', [on_t(s * .1, .84, False), on_t(s * .12, 1.0, False), on_t(s * .135, 1.06, False)], .0022, ZIP, 6))
join('torso', torso, root)
# back print
def quad(c, u, v, mt):
    c, u, v = V(c), V(u), V(v); vs = []; N = 12; fs = []
    for j in range(5):
        for i in range(N + 1):
            x = (i / N * 2 - 1); z = (j / 4 * 2 - 1); p = on_t(u.x * x, c.z + v.z * z, False, .0065); vs.append(p)
    for j in range(4):
        for i in range(N): a = j * (N + 1) + i; fs.append((a, a + 1, a + N + 2, a + N + 1))
    q = mesh('backprint', vs, fs, mt); l = q.data.uv_layers.new(name='UVMap')
    for li in q.data.loops: k = li.vertex_index; l.data[li.index].uv = ((k % (N + 1)) / N, (k // (N + 1)) / 4)
    return q
bp = quad((0, 0, 1.2), (.125, 0, 0), (0, 0, .045), mat('decal_back', (1, 1, 1), .5)); bp.parent = root
# ---- arms + gloves. Vertices keep their rest pose; the game bends them with the bars.
for s, nme in ((-1, 'L'), (1, 'R')):
    P = [(s * .13, -.232, 1.372), (s * .2, -.21, 1.33), (s * .262, -.10, 1.2), (s * .292, .01, 1.125), (s * .302, .11, 1.075), (s * .31, .2, 1.045)]
    o, at, rad = limb('sleeve', P, [(0, .07), (.2, .078), (.45, .064), (.62, .061), (.85, .052), (1, .045)], JK, [(.56, .1, 1.5), (.9, .06, 1.1), (.18, .1, .7)], amp=.0085, seed=3 + s, cuff=True)
    A = [o, band(at, rad, .36, .035, REF), band(at, rad, .32, .008, JK2), band(at, rad, .40, .008, JK2), band(at, rad, .975, .02, ZIP, .001)]
    g0, g1 = V((s * .262, .275, 1.043)), V((s * .368, .242, 1.036)); gd = (g1 - g0).normalized(); wrist = V((s * .311, .2, 1.045))
    A.append(tube('cuff', [wrist + V((0, -.03, .012)), wrist, wrist + V((s * .002, .035, .012))], [.045, .04, .036], GL, 24))
    kn = g0.lerp(g1, .5) + V((0, -.012, .034)); A.append(loft('palm', [[c + gd * a * w + V((0, .25, 1)).normalized() * b * h for a, b in sup(1, 1, 2.8, 12)] for c, w, h in ((wrist + V((0, .02, .008)), .034, .026), (kn + V((0, -.03, -.002)), .045, .02), (kn + V((0, .006, .004)), .046, .019), (kn + V((0, .028, -.004)), .044, .014))], GL, 2))
    for k in range(4):
        c = g0.lerp(g1, .12 + k * .245); r = .0118 - .0012 * (k == 3); q = [(-.004, .034), (.022, .031), (.034, .008), (.024, -.016), (.0, -.024), (-.018, -.014)] if k > 1 or True else 0
        A.append(tube('f', [c + V((0, a, b)) for a, b in q], [r * 1.05, r * 1.1, r * 1.04, r, r * .95, r * .7], GL, 14)); A.append(lathe('kn', [(0, .006), (.006, .005), (.009, 0), (.009, -.005)], ZIP, 12, 'Z', c + V((0, .006, .043))))
    t0 = g0.lerp(g1, -.02) if s > 0 else g0.lerp(g1, -.02); A.append(tube('th', [wrist + V((-s * .02, .02, 0)), t0 + V((s * .012, -.028, .01)), t0 + V((s * .006, -.02, -.012)), t0 + V((s * .022, .004, -.024))], [.014, .0145, .013, .009], GL, 14))
    join('arm' + nme, A, root)
# ---- legs. left leg also has a "foot down" pose for stops
def leg(name, s, hip, knee, ankle, toe, pitch=0.):
    hip, knee, ankle = V(hip), V(knee), V(ankle); P = [hip, hip.lerp(knee, .5) + V((0, 0, .012)), knee, knee.lerp(ankle, .5) + V((0, -.012, 0)), ankle]
    o, at, rad = limb('leg', P, [(0, .1), (.25, .094), (.52, .068), (.75, .062), (1, .058)], PT, [(.53, .1, 1.5), (.93, .1, 1.9), (.1, .1, 1.0)], amp=.0085, seed=11 + s, up=V((0, 1, .2)))
    L = [o, band(at, rad, .78, .02, REF, .004), tube('seam', [at(t / 10) + V((s * (rad(t / 10) + .004), 0, 0)) for t in range(1, 10)], .0022, ZIP, 6)]
    f = V((toe, 1, 0)).normalized(); r = V((f.y, -f.x, 0)); base = ankle + V((0, 0, -.095))
    B = ((-.075, .05, .035, .045), (-.055, .065, .043, .065), (0, .075, .046, .075), (.05, .055, .046, .055), (.1, .043, .05, .043), (.155, .038, .05, .036), (.2, .034, .042, .03), (.225, .028, .026, .02))
    L.append(loft('boot', [[base + f * y + r * a + V((0, 0, h + b)) for a, b in sup(w, hh, 2.6, 16)] for y, h, w, hh in B], SH, 2))
    L.append(loft('sole', [[base + f * y + r * a + V((0, 0, .008 + b)) for a, b in sup(w + .003, .013, 4, 16)] for y, h, w, hh in ((-.085, 0, .03, 0), (-.07, 0, .042, 0), (-.02, 0, .043, 0), (.04, 0, .042, 0), (.1, 0, .05, 0), (.16, 0, .05, 0), (.21, 0, .04, 0), (.232, 0, .024, 0))], SOLE, 2))
    L.append(tube('shaft', [ankle + V((0, .0, -.05)), ankle + V((0, -.004, .03))], [.05, .054], SH, 24)); 
    for k in range(4): c = base + f * (.045 + .024 * k) + V((0, 0, .112 - .013 * k)); L.append(tube('lace', [c - r * .026 - V((0, 0, .006)), c + V((0, 0, .003)), c + r * .026 - V((0, 0, .006))], .0028, ZIP, 6))
    return join(name, L, root)
leg('legR', 1, (.095, -.27, .85), (.172, .135, .835), (.135, .09, .445), .12)
leg('legL', -1, (-.095, -.27, .85), (-.172, .135, .835), (-.135, .09, .445), -.12)
leg('legL_down', -1, (-.1, -.27, .85), (-.27, .075, .53), (-.35, -.0, .1), -.3)
# ---- head + helmet
hd = empty('head', (0, -.165, 1.425), root); HL = []
C = V((0, .012, .145))      # helmet centre in head space
def shell(name, mt, cut, k=1., seg=64, rn=40, inner=False):
    vs, fs, idx = [], [], {}
    for i in range(rn + 1):
        th = math.pi * i / rn
        for j in range(seg):
            ph = 2 * math.pi * j / seg; x, y, z = math.sin(th) * math.cos(ph), math.sin(th) * math.sin(ph), math.cos(th)
            ry = .162 if y < 0 else .158; p = V((x * .134 * k, y * ry * k, z * .148 * k))
            if z < -.35: p.x *= 1 - .25 * (-z - .35); p.y *= 1 - .1 * (-z - .35)
            if y > .35 and z < -.1: p.y += .03 * (y - .35) / .65 * min(1, (-z - .1) / .35)     # chin bar
            if y < -.5 and z > -.2: p.y -= .012 * (-y - .5)
            idx[i, j] = len(vs); vs.append(p + C)
    for i in range(rn):
        for j in range(seg):
            f = (idx[i, j], idx[i, (j + 1) % seg], idx[i + 1, (j + 1) % seg], idx[i + 1, j]); c = sum((vs[a] for a in f), V((0, 0, 0))) / 4 - C
            if cut(c): fs.append(f)
    o = mesh(name, vs, fs, mt); weld(o); return o
eye = lambda c: c.y > .02 and -.045 < c.z - .10 * max(0, abs(c.x) - .09) < .055
s_ = shell('shell', HM, lambda c: not eye(c) and c.z > -.125); solid(s_, .008); HL.append(s_)
v_ = shell('vis', VI, lambda c: c.y > -.0 and -.062 < c.z < .068, 1.022); solid(v_, .003); HL.append(v_)
HL.append(shell('lin', ZIP, lambda c: c.z > -.118, .955))
for s in (-1, 1): HL.append(lathe('piv', [(0, .01), (.02, .009), (.026, .004), (.028, -.006)], PL, 28, 'X', C + V((s * .128, .012, .005)))) if s > 0 else HL.append(lathe('piv', [(0, -.01), (.02, -.009), (.026, -.004), (.028, .006)], PL, 28, 'X', C + V((s * .128, .012, .005))))
st = shell('stripe', HM2, lambda c: abs(c.x) < .017 and c.z > -.03 and not (c.y > 0 and c.z < .075), 1.004, 128, 72); HL.append(solid(st, .002, 1))
rb = shell('refl', REF, lambda c: c.y < -.05 and -.075 < c.z < -.055, 1.005, 64, 100); HL.append(rb)
HL.append(box('vent', C + V((0, .118, .098)), (.05, .03, .012), PL, .005, 3, (-.75, 0, 0))); HL.append(box('chin', C + V((0, .183, -.083)), (.06, .012, .016), PL, .005, 3, (.1, 0, 0)))
HL.append(tube('neck', [(0, -.01, -.05), (0, .0, .06)], [.066, .07], ZIP, 24))
join('helmet', HL, hd)
print('tris', tris())
if len(sys.argv) > 2:
    keep = set(bpy.context.scene.objects); bpy.ops.import_scene.gltf(filepath=os.path.join(os.path.dirname(sys.argv[1]), 'scooter.glb')); extra = [o for o in bpy.context.scene.objects if o not in keep]
    bpy.data.objects['legL_down'].hide_render = True
    studio(sys.argv[2] + '_a.png', (2.3, 2.1, 1.5), (0, -.1, .88), (900, 850), 50, 16); studio(sys.argv[2] + '_b.png', (-1.9, -2.9, 1.75), (0, -.15, .9), (900, 850), 50, 16)
    for o in extra: bpy.data.objects.remove(o)
export(sys.argv[1])
