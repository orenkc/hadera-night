"""Night pedestrians. Bodies are lofted from scratch, skinned by hand to a small skeleton and baked to vertex animation:
walk cycle (24 frames), idle (12 frames). Output: public/models/people.bin + people.json. usage: people.py <outdir> [preview.png]
Axes: x right, y up, z back (the game's), feet at y=0, facing -z."""
import sys, os, math, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
rng = np.random.default_rng(4)
# colour regions: 0 skin 1 hair 2 top 3 bottom 4 shoes 5 accessory-dark 6 accessory-light(phone glow) 7 second top
BONES = ['pelvis', 'spine', 'chest', 'neck', 'head', 'uaL', 'faL', 'haL', 'uaR', 'faR', 'haR', 'thL', 'shL', 'ftL', 'thR', 'shR', 'ftR']
PAR = dict(spine='pelvis', chest='spine', neck='chest', head='neck', uaL='chest', faL='uaL', haL='faL', uaR='chest', faR='uaR', haR='faR', thL='pelvis', shL='thL', ftL='shL', thR='pelvis', shR='thR', ftR='shR')
def noise(p, f, s):
    q = p * f + s; return (np.sin(q[:, 0] * 1.7 + np.sin(q[:, 1] * 2.3 + s)) + np.sin(q[:, 1] * 2.1 + np.sin(q[:, 2] * 1.9)) + np.sin(q[:, 2] * 2.7 + np.sin(q[:, 0] * 1.3 - s))) / 3
class Mesh:
    def __init__(s): s.v, s.f, s.r, s.w, s.n = [], [], [], [], 0
    def add(s, v, f, region, weights):
        v = np.asarray(v, float); f = np.asarray(f, int); c = v - v.mean(0)
        if np.einsum('ij,ij->i', c[f[:, 0]], np.cross(c[f[:, 1]], c[f[:, 2]])).sum() < 0: f = f[:, ::-1]      # every part faces outward
        s.v.append(v); s.f.append(f + s.n); s.r.append(np.full(len(v), region)); s.w.append(weights); s.n += len(v)
def ring(n, e=2.0):
    a = np.linspace(0, 2 * np.pi, n, endpoint=False); c, d = np.cos(a), np.sin(a); return np.sign(c) * np.abs(c) ** (2 / e), np.sign(d) * np.abs(d) ** (2 / e)
def loft(m, secs, region, bone, n=16, e=2.2, wrinkle=0., seed=0., cap=(True, True), sub=3):
    """secs: [center, rx, rz, (axisX, axisZ) optional, weights dict]; smooth interpolation between sections"""
    C = np.array([q[0] for q in secs], float); RX = np.array([q[1] for q in secs]); RZ = np.array([q[2] for q in secs]); W = [q[3] for q in secs]; k = len(secs); T = np.linspace(0, k - 1, (k - 1) * sub + 1)
    def cr(A, t):
        i = min(int(t), k - 2); u = t - i; p0, p1, p2, p3 = A[max(i - 1, 0)], A[i], A[i + 1], A[min(i + 2, k - 1)]; return .5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u ** 3)
    P = np.array([cr(C, t) for t in T]); X = np.array([cr(RX, t) for t in T]); Z = np.array([cr(RZ, t) for t in T]); D = np.gradient(P, axis=0); D /= np.linalg.norm(D, axis=1)[:, None]; cx, cz = ring(n, e); vs, ws = [], []
    for i, t in enumerate(T):
        d = D[i]; fwd = np.array([0, 0, 1.]) if abs(d[2]) < .8 else np.array([0, 1., 0]); ax = np.cross(d, fwd); ax /= np.linalg.norm(ax); az = np.cross(ax, d); ax = -ax if ax[0] < 0 else ax; vs.append(P[i] + np.outer(cx * X[i], ax) + np.outer(cz * Z[i], az)); j = min(int(t), k - 2); u = t - j; u = u * u * (3 - 2 * u); w = {}
        for q, a in ((W[j], 1 - u), (W[j + 1], u)):
            for b, g in q.items(): w[b] = w.get(b, 0) + g * a
        ws += [w] * n
    V = np.concatenate(vs)
    if wrinkle: c = np.repeat(P, n, 0); r = V - c; l = np.linalg.norm(r, axis=1)[:, None] + 1e-6; V = V + r / l * ((noise(V, 21, seed) + .7 * (1 - np.abs(noise(V, 34, seed + 2))) - .35) * wrinkle)[:, None]
    F = []; L = len(T)
    for i in range(L - 1):
        for j in range(n): a, b = i * n + j, i * n + (j + 1) % n; F += [(a, b, b + n), (a, b + n, a + n)]
    for on, i in ((cap[0], 0), (cap[1], L - 1)):
        if on: V = np.vstack([V, P[i]]); ws.append(ws[i * n]); c = len(V) - 1; F += [(c, i * n + (j + 1) % n, i * n + j) if i == 0 else (c, i * n + j, i * n + (j + 1) % n) for j in range(n)]
    m.add(V, F, region, ws)
def ball(m, c, r, region, w, nu=14, nv=10, shape=None):
    vs, F = [], []
    for i in range(nv + 1):
        th = math.pi * i / nv
        for j in range(nu): ph = 2 * math.pi * j / nu; p = np.array([math.sin(th) * math.cos(ph), math.cos(th), math.sin(th) * math.sin(ph)]); vs.append(shape(p) if shape else p)
    for i in range(nv):
        for j in range(nu): a, b = i * nu + j, i * nu + (j + 1) % nu; F += [(a, b, b + nu), (a, b + nu, a + nu)]
    V = np.array(vs) * np.asarray(r) + np.asarray(c); m.add(V, F, region, [w] * len(V))
def person(kind):
    m = Mesh(); f = kind['f']; H = kind['h']; k = H / 1.75; sh = (.185 if f else .215) * k * kind.get('wide', 1); hip = (.165 if f else .155) * k * kind.get('wide', 1); b = kind.get('belly', 0)
    J = dict(pelvis=(0, .96, 0), spine=(0, 1.08, .0), chest=(0, 1.24, .01), neck=(0, 1.475, .015), head=(0, 1.55, 0))
    for s, q in ((-1, 'L'), (1, 'R')): J['ua' + q] = (s * (sh / k - .035), 1.372, .012); J['fa' + q] = (s * (sh / k + .018), 1.115, .02); J['ha' + q] = (s * (sh / k + .03), .872, -.012); J['th' + q] = (s * .09, .92, 0); J['sh' + q] = (s * .095, .5, -.008); J['ft' + q] = (s * .098, .085, .02)
    J = {a: np.array(v) * [1, k, k] if a[:2] in ('ua', 'fa', 'ha') else np.array(v) * k for a, v in J.items()}; y = lambda v: v * k
    coat = kind.get('coat', 0); skirt = kind.get('skirt', 0); thick = kind.get('thick', .0)
    # torso
    lo = .8 if coat else .965 if skirt else .885; S = [((0, y(lo), .004), hip + (.045 if coat else -.004 if skirt else .021), .115 * k + (.034 if coat else 0 if skirt else .021), {'pelvis': 1}), ((0, y(1.0), 0), hip + (-.006 if skirt else .013), .112 * k + b * .5 + (0 if skirt else .01), {'pelvis': .7, 'spine': .3}), ((0, y(1.1), -b * .5), (.128 if f else .146) * k * kind.get('wide', 1) + thick, .098 * k + b, {'spine': .8, 'chest': .2}), ((0, y(1.23), -.006 - b * .3), (.142 if f else .165) * k * kind.get('wide', 1) + thick, (.118 if f else .115) * k + b * .5, {'chest': 1}), ((0, y(1.325), .004), sh * .92, .108 * k, {'chest': 1}), ((0, y(1.385), .01), sh * .9, .092 * k, {'chest': 1}), ((0, y(1.43), .016), sh * .66, .074 * k, {'chest': 1}), ((0, y(1.458), .018), sh * .42, .064 * k, {'chest': 1}), ((0, y(1.482), .016), .056 * k, .056 * k, {'chest': .5, 'neck': .5})]
    loft(m, S, 2, None, 24, 2.3, .0075, kind['seed'], (True, True), 4)
    if kind.get('open'): v = m.v[-1]; m.r[-1][(np.abs(v[:, 0]) < .03) & (v[:, 2] < -.02)] = 7
    loft(m, [((0, y(1.44), .02), .07 * k, .068 * k, {'chest': 1}), ((0, y(1.475), .012), .062 * k, .066 * k, {'chest': .6, 'neck': .4}), ((0, y(1.505), .014), .06 * k, .066 * k, {'chest': .4, 'neck': .6})], 2, None, 16, 2, .003, 2, (False, False), 2)
    if kind.get('hood'): loft(m, [((0, y(1.4), .075), .1, .03, {'chest': 1}), ((0, y(1.47), .085), .125, .05, {'chest': 1}), ((0, y(1.52), .07), .09, .035, {'chest': 1})], 2, None, 14, 2, .004, 3)
    loft(m, [((0, y(1.44), .016), .046 * k, .05 * k, {'neck': 1}), ((0, y(1.56), .004), .044 * k, .05 * k, {'neck': .5, 'head': .5})], 0, None, 12)
    # head: skull, jaw, nose, ears
    hc = np.array([0, y(1.64), -.012 * k])
    def skull(p):
        q = p.copy(); q[0] *= 1 - .2 * max(0, -p[1]) ** 1.4; q[2] *= 1 - .12 * max(0, -p[1]); q[2] -= .1 * max(0, -p[1]) * max(0, 1 - abs(p[0]) * 1.4)
        fr = max(0, -p[2]); q[2] += .07 * math.exp(-((p[1] - .1) / .12) ** 2) * fr; q[2] -= .15 * math.exp(-(p[0] / .15) ** 2) * math.exp(-((p[1] + .12) / .13) ** 2) * fr; q[2] -= .07 * math.exp(-(p[0] / .3) ** 2) * math.exp(-((p[1] + .5) / .09) ** 2) * fr; return q
    m.face = (m.n, m.n + 24 * 21); ball(m, hc, (.076 * k, .114 * k, .094 * k), 0, {'head': 1}, 24, 20, skull)
    for s in (-1, 1): ball(m, hc + [s * .076 * k, -.004, .008], (.009, .027, .016), 0, {'head': 1}, 8, 6)
    for s in (-1, 1):
        ball(m, hc + [s * .029 * k, .014 * k, -.0795 * k], (.0092, .0042, .006), 5, {'head': 1}, 8, 6); ball(m, hc + [s * .03 * k, .0305 * k, -.081 * k], (.0145, .0022, .006), 1, {'head': 1}, 8, 5)
    ball(m, hc + [0, -.054 * k, -.0885 * k], (.0135, .0028, .006), 8, {'head': 1}, 8, 5)
    hair = kind['hair']
    def cap(p):
        q = p * 1.0; front = max(0, -p[2]); t = max(0, min(1, (p[1] - (.32 + .25 * front) + (.75 if p[2] > .1 else .38 if hair == 'long' else .2) * (1 - front)) * 5)); return q * ((.86 if p[1] > .1 else .86 if kind.get('beard') else .6) * (1 - t) + 1.08 * t + .015 * math.sin(p[0] * 23 + p[2] * 17) * t)
    if hair != 'hat': ball(m, hc + [0, .012 * k, .006], (.079 * k, .117 * k, .1 * k), 1, {'head': 1}, 22, 16, cap)
    else: ball(m, hc + [0, .03 * k, .002], (.084 * k, .108 * k, .104 * k), 5, {'head': 1}, 20, 14, lambda p: p * (1 if p[1] > -.12 else .8) if p[1] > -.2 else np.array([p[0] * .8, -.2, p[2] * .8]))
    if hair == 'long': loft(m, [((0, y(1.72), .055), .066, .038, {'head': 1}), ((0, y(1.6), .075), .082, .04, {'head': .9, 'chest': .1}), ((0, y(1.47), .085), .084, .034, {'head': .4, 'chest': .6}), ((0, y(1.36), .1), .06, .02, {'chest': 1})], 1, None, 14, 2.2, .006, 5)
    if hair == 'bun': ball(m, hc + [0, .06, .1], (.038, .036, .036), 1, {'head': 1}, 12, 8)
    # arms
    for s, q in ((-1, 'L'), (1, 'R')):
        a, e, h = J['ua' + q], J['fa' + q], J['ha' + q]; g = (.047 if f else .054) * k + thick * .6; loft(m, [(a + [-s * .06, .022, 0], g * .7, g * .8, {'chest': .8, 'ua' + q: .2}), (a + [-s * .026, .012, 0], g * .96, g * 1.12, {'chest': .5, 'ua' + q: .5}), (a + [0, -.03, 0], g * 1.1, g * 1.2, {'chest': .12, 'ua' + q: .88}), (a * .5 + e * .5, g * .92, g * .98, {'ua' + q: 1}), (e + [0, .025, 0], g * .84, g * .88, {'ua' + q: .6, 'fa' + q: .4}), (e - [0, .03, 0], g * .82, g * .86, {'fa' + q: 1}), (e * .35 + h * .65, g * .72, g * .74, {'fa' + q: 1}), (h + [0, .012, 0], g * .68, g * .7, {'fa' + q: .8, 'ha' + q: .2})], 2, None, 14, 2.1, .006, kind['seed'] + s)
        loft(m, [(h + [0, .02, 0], .024 * k, .028 * k, {'fa' + q: .5, 'ha' + q: .5}), (h + [0, -.04, -.004], .02 * k, .041 * k, {'ha' + q: 1}), (h + [-s * .004, -.09, -.01], .018 * k, .04 * k, {'ha' + q: 1}), (h + [-s * .012, -.15, -.022], .012 * k, .026 * k, {'ha' + q: 1})], 0, None, 10, 2.4)
        loft(m, [(h + [-s * .008, -.03, -.035], .011, .012, {'ha' + q: 1}), (h + [-s * .014, -.09, -.05], .009, .01, {'ha' + q: 1})], 0, None, 7)
    # legs / skirt / shoes
    for s, q in ((-1, 'L'), (1, 'R')):
        t, n, a = J['th' + q], J['sh' + q], J['ft' + q]; w = kind.get('leg', 1.); lr = 0 if skirt else 3
        if not skirt: loft(m, [(t + [-s * .012, .075, 0], .08 * k * w, .096 * k * w, {'pelvis': .7, 'th' + q: .3}), (t + [0, -.03, 0], .083 * k * w, .096 * k * w, {'pelvis': .15, 'th' + q: .85}), (t * .5 + n * .5, .068 * k * w, .076 * k * w, {'th' + q: 1}), (n + [0, .04, 0], .056 * k * w, .062 * k * w, {'th' + q: .65, 'sh' + q: .35}), (n - [0, .05, 0], .053 * k * w, .06 * k * w, {'sh' + q: 1}), (n * .4 + a * .6, .049 * k * w, .055 * k * w, {'sh' + q: 1}), (a + [0, .015, 0], .05 * k * w, .06 * k * w, {'sh' + q: .85, 'ft' + q: .15})], 3, None, 16, 2.15, .008, kind['seed'] + 5 + s, (True, True), 3)
        else: loft(m, [(n + [0, .12, 0], .05 * k, .056 * k, {'th' + q: 1}), (n + [0, .0, 0], .043 * k, .048 * k, {'th' + q: .5, 'sh' + q: .5}), (n * .6 + a * .4 + [0, 0, .01], .041 * k, .048 * k, {'sh' + q: 1}), (a + [0, .02, 0], .028 * k, .032 * k, {'sh' + q: 1})], 7, None, 12)
        F = 'ft' + q; loft(m, [(a + [0, -.03, .062], .026, .04, {F: 1}), (a + [0, -.034, .03], .036, .046, {F: 1}), (a + [0, -.042, -.04], .04, .04, {F: 1}), (a + [0, -.054, -.11], .043, .028, {F: 1}), (a + [0, -.062, -.165], .03, .018, {F: 1})], 4, None, 14, 2.6)
    if skirt:
        zz = y(.9 - skirt); loft(m, [((0, y(1.0), 0), hip + .004, .112 * k, {'pelvis': 1}), ((0, y(.86), 0), hip + .03, .14 * k, {'pelvis': .8, 'thL': .1, 'thR': .1}), ((0, (y(.86) + zz) / 2, 0), hip + .05, .17 * k, {'pelvis': .4, 'thL': .3, 'thR': .3}), ((0, zz, 0), hip + .066, .19 * k, {'pelvis': .2, 'thL': .4, 'thR': .4})], 3, None, 26, 2.1, .012, 9, (False, True), 3)
    if coat: loft(m, [((0, y(1.0), 0), hip + .026, .135 * k, {'pelvis': 1}), ((0, y(.8), 0), hip + .036, .155 * k, {'pelvis': .7, 'thL': .15, 'thR': .15}), ((0, y(.6), 0), hip + .044, .172 * k, {'pelvis': .3, 'thL': .35, 'thR': .35})], 2, None, 24, 2.3, .009, 7, (False, True), 3)
    if kind.get('bag') == 'back': loft(m, [((0, y(1.02), .17), .12, .05, {'chest': 1}), ((0, y(1.15), .2), .145, .085, {'chest': 1}), ((0, y(1.32), .185), .135, .075, {'chest': 1}), ((0, y(1.42), .15), .09, .03, {'chest': 1})], 5, None, 18, 3, .005, 2)
    if kind.get('bag') == 'tote': h = J['haR']; loft(m, [(h + [.02, -.13, 0], .012, .02, {'haR': 1}), (h + [.025, -.24, 0], .04, .13, {'haR': 1}), (h + [.03, -.5, 0], .06, .16, {'haR': 1})], 6 if kind.get('lightbag') else 5, None, 14, 3)
    if kind.get('umbrella'):
        h = J['haR']; top = np.array([.12, y(2.12), -.12]); w = {'umb': 1}; loft(m, [([top[0], y(1.2), top[2]], .008, .008, w), (top, .007, .007, w)], 5, None, 6, 2, 0, 0, (True, True), 1); V, F = [], []; N = 16
        for i in range(5):
            for j in range(N): a = 2 * math.pi * j / N; r = .56 * math.sin(i / 4 * 1.2) / math.sin(1.2); sc = 1 - .07 * (j % 2) * (i / 4); V.append(top + [r * sc * math.cos(a), .02 - .2 * (1 - math.cos(i / 4 * 1.2)) / (1 - math.cos(1.2)), r * sc * math.sin(a)])
        for i in range(4):
            for j in range(N): a, b2 = i * N + j, i * N + (j + 1) % N; F += [(a, b2, b2 + N), (a, b2 + N, a + N)]
        m.add(V, F, 7, [w] * len(V))
    if kind.get('phone'): h = J['haL']; loft(m, [(h + [.02, -.03, -.05], .036, .005, {'haL': 1}), (h + [.02, -.175, -.05], .036, .005, {'haL': 1})], 6, None, 8, 6, 0, 0, (True, True), 1)
    return m, J, k
R = lambda ax, a: {'x': np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]]), 'y': np.array([[math.cos(a), 0, math.sin(a)], [0, 1, 0], [-math.sin(a), 0, math.cos(a)]]), 'z': np.array([[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1]])}[ax]
def curve(P, t): # periodic catmull through (phase, degrees)
    P = sorted(P); n = len(P); t %= 1
    for i in range(n):
        a, b = P[i], P[(i + 1) % n]; tb = b[0] + (1 if i == n - 1 else 0); tt = t + (1 if t < P[0][0] else 0) if i == n - 1 else t
        if a[0] <= tt <= tb: p, q = P[i - 1][1], P[(i + 2) % n][1]; u = (tt - a[0]) / (tb - a[0]); return math.radians(.5 * (2 * a[1] + (b[1] - p) * u + (2 * p - 5 * a[1] + 4 * b[1] - q) * u * u + (3 * a[1] - p - 3 * b[1] + q) * u ** 3))
HIP = [(0, 26), (.12, 19), (.3, 2), (.5, -13), (.6, -6), (.75, 20), (.88, 30)]; KNEE = [(0, 4), (.13, 16), (.32, 5), (.5, 17), (.62, 46), (.73, 60), (.87, 26), (.96, 4)]; ANK = [(0, 0), (.07, -8), (.3, 7), (.48, 12), (.62, -17), (.75, -3), (.9, 2)]
def pose(kind, t, walk):
    p = {b: np.eye(3) for b in BONES}; root = np.zeros(3); s1 = math.sin(2 * math.pi * t); f = kind['f']
    if walk:
        for q, o in (('L', 0), ('R', .5)): p['th' + q] = R('x', curve(HIP, t + o) * .95); p['sh' + q] = R('x', -curve(KNEE, t + o)); p['ft' + q] = R('x', curve(ANK, t + o))
        sw = 24 if not kind.get('old') else 13
        for q, o, s in (('L', .5, -1), ('R', 0, 1)): a = math.cos(2 * math.pi * (t + o)); p['ua' + q] = R('x', math.radians(a * sw - 4)) @ R('z', s * math.radians(5)); p['fa' + q] = R('x', math.radians(16 + 11 * a))
        y = math.cos(2 * math.pi * t); p['pelvis'] = R('y', math.radians(5 * y)) @ R('z', math.radians((4 if f else 2.4) * s1)); p['chest'] = R('y', math.radians(-9 * y)) @ R('z', math.radians(-(3 if f else 2) * s1)); p['spine'] = R('x', math.radians(-4 - (9 if kind.get('old') else 0))); p['head'] = R('x', math.radians(2 + (7 if kind.get('old') else 0))) @ R('y', math.radians(4 * y)); root[0] = .018 * s1
    else:
        p['pelvis'] = R('z', math.radians(2.4 + .8 * s1)); p['chest'] = R('z', math.radians(-2.6 - .6 * s1)) @ R('x', math.radians(.8 * math.sin(4 * math.pi * t))); p['head'] = R('y', math.radians(14 * s1)); root[0] = .02 + .012 * s1
        for q, s in (('L', -1), ('R', 1)): p['ua' + q] = R('z', s * math.radians(6)) @ R('x', math.radians(3)); p['fa' + q] = R('x', math.radians(14))
        p['thL'] = R('x', math.radians(4)); p['shL'] = R('x', math.radians(-9)); p['ftL'] = R('x', math.radians(5))
    if kind.get('phone'): p['uaL'] = R('x', math.radians(34)) @ R('z', math.radians(6)); p['faL'] = R('x', math.radians(88)) @ R('y', math.radians(-24)); p['haL'] = R('x', math.radians(-12)); p['head'] = p['head'] @ R('x', math.radians(-20))
    if kind.get('umbrella'): p['uaR'] = R('x', math.radians(38)) @ R('z', math.radians(-6)); p['faR'] = R('x', math.radians(92))
    return p, root
def skin(m, J, kind, t, walk, k):
    P, root = pose(kind, t, walk); G = {}
    for b in BONES:
        pa = PAR.get(b)
        if pa is None: G[b] = (P[b], J[b] + root)
        else: Rp, tp = G[pa]; G[b] = (Rp @ P[b], tp + Rp @ (J[b] - J[pa]))
    V, W = np.concatenate(m.v), sum(m.w, []); O = np.zeros_like(V); names = BONES + ['umb']; A = np.zeros((len(V), len(names)))
    for i, w in enumerate(W):
        for b, g in w.items(): A[i, names.index(b)] = g
    A /= A.sum(1)[:, None]; ch = G['chest']
    for j, b in enumerate(names):
        g = A[:, j]; ix = g > 0
        if not ix.any(): continue
        if b == 'umb': hr = G['haR'][1]; O[ix] += g[ix, None] * (V[ix] + [hr[0] - .12, hr[1] - 1.2 * k - .02, hr[2] + .12]); continue
        Rb, tb = G[b]; O[ix] += g[ix, None] * ((V[ix] - J[b]) @ Rb.T + tb)
    sole = min(G['ftL'][1][1], G['ftR'][1][1]); foot = np.concatenate(m.r) == 4; O[:, 1] -= O[foot, 1].min(); return O
def normals(V, F):
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V)
    for i in range(3): np.add.at(N, F[:, i], n)
    return N / (np.linalg.norm(N, axis=1)[:, None] + 1e-9)
KINDS = [dict(n='man', beard=1, open=1, f=0, h=1.78, hair='short', seed=1., thick=.006, hood=1), dict(n='woman', open=1, f=1, h=1.66, hair='long', seed=2., coat=1, thick=.006, bag='tote'), dict(n='student', open=1, f=0, h=1.74, hair='short', seed=3., thick=.012, hood=1, bag='back', phone=1, leg=1.12), dict(n='party', f=1, h=1.69, hair='long', seed=4., skirt=.4, phone=0), dict(n='elder', f=0, h=1.68, hair='hat', beard=1, seed=5., belly=.045, wide=1.08, coat=0, old=1, thick=.01, bag='tote', lightbag=1), dict(n='umbrella', f=1, h=1.67, hair='bun', seed=6., coat=1, umbrella=1, thick=.008)]
WF, IF = 24, 12
out = sys.argv[1]; meta, files, off, prev = [], [], 0, []
for K in KINDS:
    m, J, k = person(K); F = np.concatenate(m.f); r = np.concatenate(m.r); fr = [skin(m, J, K, i / WF, True, k) for i in range(WF)] + [skin(m, J, K, i / IF, False, k) for i in range(IF)]
    n = len(r); P = np.stack(fr); N = np.stack([normals(v, F) for v in fr]); a0, a1 = m.face
    for v, q in zip(fr, N): # light faces like a smooth egg tilted a little upward, or street lamps carve them into masks
        c = v[a0:a1].mean(0); e_ = (v[a0:a1] - c) / [.076, .114, .094]; e_ /= np.linalg.norm(e_, axis=1)[:, None] + 1e-9; e_[:, 1] = e_[:, 1] * .55 + .22; w_ = q[a0:a1] * .3 + e_ * .7; q[a0:a1] = w_ / np.linalg.norm(w_, axis=1)[:, None]
    lo, hi = P.min((0, 1)), P.max((0, 1)); stride = 2 * (P[0][r == 4][:, 2].max() - P[0][r == 4][:, 2].min() - .27)
    q = np.round((P - lo) / (hi - lo) * 65535).astype('<u2'); a = np.round(np.clip(N, -1, 1) * 127).astype(np.int8); pack = lambda A: (A.tobytes(), len(A.tobytes()))
    blob, off = [], 0
    e = dict(n=K['n'], verts=n, tris=len(F), lo=lo.tolist(), hi=hi.tolist(), stride=round(float(stride), 3), walk=WF, idle=IF, at={})
    for key, arr in (('idx', F.astype('<u2')), ('reg', r.astype(np.uint8)), ('pos', q), ('nor', a)):
        b = arr.tobytes(); e['at'][key] = [off, len(b)]; pad = (-len(b)) % 4; blob.append(b + b'\0' * pad); off += len(b) + pad
    meta.append(e); files.append(b''.join(blob)); prev.append((fr, F, r)); print(K['n'], n, 'verts', len(F), 'tris stride', e['stride'])
os.makedirs(out + '/people', exist_ok=True)
for e, b in zip(meta, files): open(f"{out}/people/{e['n']}.bin", 'wb').write(b)
json.dump(meta, open(out + '/people.json', 'w')); print(sum(map(len, files)) // 1000, 'KB')
if len(sys.argv) > 2:
    from common import *
    reset(); C = {0: (.55, .33, .22), 1: (.03, .02, .015), 2: (.12, .16, .25), 3: (.03, .035, .05), 4: (.02, .02, .02), 5: (.03, .03, .035), 6: (.6, .6, .55), 7: (.3, .05, .06)}
    for i, (fr, F, r) in enumerate(prev):
        for row, fi in enumerate((2, WF + 2)):
            v = fr[fi]; me = bpy.data.meshes.new('p'); me.from_pydata([(p[0] + i * .95 - 2.4, -p[2] + row * 1.6, p[1]) for p in v], [], F.tolist()); o = obj('p', me)
            for c in range(8): me.materials.append(mat(f'r{c}', C[c], .6))
            me.polygons.foreach_set('material_index', [int(r[f[0]]) for f in F]); me.shade_smooth()
    studio(sys.argv[2], (.9, 8.6, 1.9), (0, .4, 1.02), (1600, 760), 50, 16)
