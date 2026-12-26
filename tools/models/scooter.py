"""Original 125cc-class delivery scooter. Blender axes: +Y forward, +X right, +Z up. usage: scooter.py out.glb [render.png]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
reset()
PAINT = mat('paint', (.045, .05, .16), .28, 0, coat=1); ACC = mat('accent', (.62, .85, .05), .35, 0, coat=1)
PL = mat('plastic', (.018, .018, .02), .55); PLG = mat('plastic_gloss', (.012, .012, .014), .18); RUB = mat('rubber', (.012, .012, .013), .82); ALU = mat('alloy', (.32, .33, .35), .32, 1)
CHR = mat('chrome', (.75, .76, .78), .1, 1); STEEL = mat('steel', (.35, .34, .33), .38, 1); SEAT = mat('seat', (.02, .019, .02), .58); GRIP = mat('grip', (.015, .015, .016), .75)
HL = mat('headlight', (.9, .95, 1), .1, emit=(.86, .93, 1, 14)); DRL = mat('drl', (1, 1, 1), .2, emit=(.8, .9, 1, 9)); TL = mat('taillight', (.6, .01, .01), .15, emit=(1, .03, .02, 7)); IND = mat('indicator', (.9, .32, .02), .2)
SCR = mat('screen', (.02, .03, .03), .1, emit=(.3, .7, 1, .6)); GLASS = mat('windscreen', (.6, .7, .75), .04, alpha=.18); MIR = mat('mirror', (.85, .87, .9), .02, 1); DEC = mat('decal_box', (1, 1, 1), .4); DECS = mat('decal_side', (1, 1, 1), .4); PLT = mat('plate', (.9, .72, .05), .4); BOXM = mat('boxshell', (.05, .055, .17), .42); REF = mat('reflector', (.85, .85, .8), .25)
root = empty('scooter'); steer = empty('steer', parent=root); wf = empty('wheelF', parent=root); wr = empty('wheelR', parent=root)
WB = .665; RW = .278
AX = V((0, -.42, .91)).normalized()              # steering axis direction (rake ~25deg)
FA = V((0, WB, RW)); RA = V((0, -WB, RW))

# ---- wheels, built around the X axis at the origin
def wheel(name, width, parent, disc):
    w = width / 2; r0, R0 = .185, RW; L = []
    tyre = [(r0 - .006, -w * .62), (r0 + .012, -w * .8), (r0 + .045, -w * .98), (R0 - .028, -w * .92), (R0 - .012, -w * .68), (R0 - .003, -w * .36), (R0, 0), (R0 - .003, w * .36), (R0 - .012, w * .68), (R0 - .028, w * .92), (r0 + .045, w * .98), (r0 + .012, w * .8), (r0 - .006, w * .62)]
    prof = [(p.x, p.y) for p in catmull([(a, b, 0) for a, b in tyre], 4)]
    t = lathe('t', prof, RUB, 96, 'X'); L.append(t)
    # sipes: thin dark grooves cut as sunken strips
    for i in range(36):
        for s in (-1, 1):
            a = 2 * math.pi * (i + (.5 if s > 0 else 0)) / 36; pts = []
            for k in range(5):
                u = k / 4; x = s * w * (.12 + .62 * u); r = R0 - .0005 - .0125 * (x / w / .68) ** 2 * .95; aa = a + u * .11
                pts.append((x, r * math.cos(aa), r * math.sin(aa)))
            L.append(tube('g', pts, .0028, PLG, 5, 2, cap=False))
    rim = [(r0 + .004, -w * .66), (r0 - .004, -w * .72), (r0 - .012, -w * .6), (r0 - .022, -w * .3), (r0 - .024, 0), (r0 - .022, w * .3), (r0 - .012, w * .6), (r0 - .004, w * .72), (r0 + .004, w * .66)]
    L.append(lathe('r', rim, ALU, 96, 'X')); L.append(lathe('hub', [(0, -.05), (.024, -.05), (.034, -.044), (.04, -.02), (.04, .02), (.034, .044), (.024, .05), (0, .05)], ALU, 40, 'X'))
    for i in range(5):
        for d in (-1, 1):
            a0 = 2 * math.pi * i / 5 + d * .1; a1 = 2 * math.pi * i / 5 + d * .27; secs = []
            for u in (0, .12, .5, .88, 1):
                r = .03 + (r0 - .02 - .03) * u; a = a0 + (a1 - a0) * u; hw = .011 - .003 * u; hd = .017 - .005 * u
                cx = V((.004 * math.sin(math.pi * u), r * math.cos(a), r * math.sin(a))); tn = V((0, -math.sin(a), math.cos(a)))
                secs.append([cx + V((p[0], 0, 0)) + tn * p[1] for p in sup(hd, hw, 4, 8)])
            L.append(loft('sp', secs, ALU, 1))
    if disc:
        x = -.058
        L.append(lathe('disc', [(.062, x - .002), (.112, x - .002), (.112, x + .002), (.062, x + .002)], STEEL, 72, 'X', closed=True))
        for i in range(24):
            a = 2 * math.pi * i / 24; r = .076 + .008 * (i % 3) + .008
            L.append(lathe('h', [(0, -.0026), (.0032, -.0026), (.0032, .0026), (0, .0026)], PLG, 8, 'X', (x, r * math.cos(a), r * math.sin(a))))
        for i in range(5):
            a = 2 * math.pi * i / 5; L.append(tube('c', [(x, .035 * math.cos(a), .035 * math.sin(a)), (x, .068 * math.cos(a + .2), .068 * math.sin(a + .2))], .006, ALU, 8))
    L.append(tube('v', [(.0, r0 - .024, .01), (.012, r0 - .05, .012)], .0035, PL, 8))
    return join(name + '_m', L, parent)
o = wheel('wf', .1, wf, True); wf.location = FA
o = wheel('wr', .12, wr, False); wr.location = RA

# ---- front end (steers)
F = []
for s in (-1, 1):
    top = V((s * .078, WB - .02, RW)) + AX * .39 + V((0, -.005, 0)); bot = V((s * .078, WB - .02, RW - .012))
    F.append(tube('fk', [top, bot + (top - bot) * .55], .0145, CHR, 20)); F.append(tube('fl', [bot + (top - bot) * .6, bot + (top - bot) * .57, bot + (top - bot) * .1, bot], [.019, .021, .023, .02], PL, 20, 4))
    F.append(lathe('ax', [(0, -.012), (.014, -.012), (.016, 0), (.012, .01), (0, .01)], STEEL, 20, 'X', (s * .098, WB, RW)))
F.append(box('cal', (-.066, WB - .098, RW + .035), (.045, .055, .09), ACC, .01, 3, (.35, 0, 0)))
F.append(tube('hose', [(-.075, WB - .1, RW + .08), (-.1, WB - .13, RW + .2), (-.07, WB - .2, RW + .36), (-.05, WB - .24, RW + .5)], .0045, RUB, 8))
# mudguard
def guard(name, c, r, a0, a1, w0, mt, nose=.45, n=12, drop=.045):
    secs = []
    for i in range(n + 1):
        u = i / n; a = math.radians(a0 + (a1 - a0) * u); e = 1 - abs(2 * u - 1) ** 3 * (1 - nose); hw = w0 * e
        rad = V((0, math.cos(a), math.sin(a))); P = []
        for k in range(9):
            t = (k / 8) * 2 - 1; x = hw * math.sin(t * math.pi / 2 * .97); d = -drop * abs(t) ** 2.6
            P.append(c + V((x, 0, 0)) + rad * (r + d + .012 * (1 - t * t)))
        secs.append(P)
    vs = [p for s in secs for p in s]; m_ = 9; fs = [(i * m_ + k, i * m_ + k + 1, (i + 1) * m_ + k + 1, (i + 1) * m_ + k) for i in range(n) for k in range(m_ - 1)]
    g = mesh(name, vs, fs, mt); solid(g, .005); subsurf(g, 2); g.data.shade_smooth(); return g
F.append(guard('mg', FA, RW + .016, -22, 158, .068, PAINT, .35))
for s in (-1, 1): F.append(loft('mgs', [[(s * .068 + a * .008, WB - .02 + b * .05 + .03 * u, RW + .19 + .09 * u + .02 * (b > 0)) for a, b in sup(1, 1 - .3 * u, 3, 8)] for u in (0, .5, 1)], PAINT, 1))
# handlebars + cockpit
H = V((0, .315, 1.035))
F.append(tube('stem', [V((0, WB - .26, .8)), H + V((0, 0, -.03))], .03, PL, 20))
for s in (-1, 1):
    F.append(tube('bar', [H + V((s * .05, 0, 0)), H + V((s * .16, .005, .012)), H + V((s * .25, -.035, .01)), H + V((s * .37, -.075, 0))], .0115, STEEL, 16))
    g0, g1 = H + V((s * .245, -.034, .01)), H + V((s * .372, -.076, 0)); F.append(tube('grip', [g0, g0.lerp(g1, .05), g0.lerp(g1, .5), g0.lerp(g1, .95), g1], [.019, .0172, .0168, .0172, .02], GRIP, 24, 4))
    for k in range(9): c = g0.lerp(g1, .12 + k * .09); d = (g1 - g0).normalized() * .0022; F.append(tube('gr', [c - d, c + d], .0182, GRIP, 24))
    F.append(lathe('be', [(0, -.012), (.017, -.012), (.018, 0), (.014, .012), (0, .012)], ALU, 24, 'X', g1 + V((s * .012, -.004, 0))))
    F.append(box('sw', H + V((s * .222, -.026, .012)), (.05, .05, .042), PL, .012, 3, (0, 0, -s * .3)))
    F.append(box('bt', H + V((s * .218, -.053, .018)), (.014, .008, .01), ACC if s > 0 else REF, .003, 2, (0, 0, -s * .3)))
    F.append(tube('lev', [H + V((s * .2, .03, .008)), H + V((s * .25, .048, .004)), H + V((s * .32, .025, -.002)), H + V((s * .375, -.012, -.004))], [.009, .0075, .006, .008], ALU, 12))
    F.append(box('mc', H + V((s * .195, .022, .02)), (.045, .04, .035), PL, .008))
    F.append(tube('ms', [H + V((s * .17, .02, .03)), H + V((s * .2, .045, .1)), H + V((s * .275, .035, .165)), H + V((s * .3, .025, .175))], .0062, PL, 12))
    c = H + V((s * .325, .02, .195)); secs = []
    for y, k in ((-.0, .9), (.006, 1), (.022, .9), (.034, .55), (.038, .15)): secs.append([c + V((s * a * k * (1 + .12 * b / .04), y + s * a * .12, b * k)) for a, b in sup(.066, .042, 2.8, 16)])
    F.append(loft('mir', secs, PLG, 2)); F.append(mesh('mg', [c + V((s * a * .88 * (1 + .12 * b / .04), -.0012 + s * a * .12, b * .88)) for a, b in sup(.066, .042, 2.8, 40)], [tuple(range(40))], MIR, False))
secs = []
for x, hw, hh, dy, dz in ((-.17, .022, .02, -.004, .012), (-.13, .04, .034, .0, .012), (-.07, .062, .046, .006, .012), (0, .072, .052, .01, .012), (.07, .062, .046, .006, .012), (.13, .04, .034, 0, .012), (.17, .022, .02, -.004, .012)):
    secs.append([H + V((x, dy + a, dz + b)) for a, b in sup(hw, hh, 2.8, 16)])
F.append(loft('cowl', secs, PAINT, 2)); F.append(box('dash', H + V((0, -.03, .058)), (.142, .078, .022), PLG, .01, 3, (.62, 0, 0))); F.append(box('scr', H + V((0, -.0365, .0665)), (.118, .056, .004), SCR, .0015, 2, (.62, 0, 0)))
# phone on a mount
F.append(tube('pm', [H + V((.105, -.01, .05)), H + V((.115, -.035, .1))], .006, ALU, 10)); F.append(box('ph', H + V((.118, -.042, .125)), (.074, .009, .15), PLG, .004, 3, (-.42, 0, 0))); F.append(box('phs', H + V((.118, -.0475, .1235)), (.067, .001, .14), mat('phone_ui', (.05, .05, .05), .1, emit=(.5, .8, 1, 1)), 0, 1, (-.42, 0, 0)))
# windscreen
vs, fs = [], []; nu, nv = 14, 10
for i in range(nu + 1):
    for j in range(nv + 1):
        u, v = i / nu * 2 - 1, j / nv; w = .165 + .055 * v - .12 * max(0, v - .72) ** 1.3 / .19; vs.append((u * w, .405 + .02 - .17 * v ** .9 - .085 * u * u, 1.015 + .42 * v - .05 * u * u * (1 - v)))
for i in range(nu):
    for j in range(nv): a = i * (nv + 1) + j; fs.append((a, a + 1, a + nv + 2, a + nv + 1))
ws = mesh('windscreen', vs, fs, GLASS, parent=steer); solid(ws, .004)
F.append(loft('wsb', [[H + V((x, .078 - .07 * (x / .2) ** 2 + a, .0 + b)) for a, b in sup(.014, .035, 3, 8)] for x in (-.16, -.08, 0, .08, .16)], PL, 1))
st = join('steer_m', F, steer)

# ---- body
Bd = []
def nose(w, df, db, e, n=20):
    """horizontal section: pointed towards +Y"""
    L = []
    for a, b in sup(1, 1, e, n): L.append((a * w * (1 - .34 * max(0, b) ** 1.5), b * (df if b > 0 else db)))
    return L
secs = []
for z, y, w, df, db, e in ((.285, .415, .125, .05, .05, 3), (.33, .43, .165, .075, .05, 3), (.45, .455, .215, .1, .052, 2.8), (.60, .445, .232, .125, .055, 2.6), (.74, .41, .222, .135, .055, 2.6), (.85, .37, .185, .115, .05, 2.6), (.935, .335, .125, .08, .045, 2.6), (.965, .322, .08, .05, .035, 2.6)):
    secs.append([(a, y + b, z) for a, b in nose(w, df, db, e)])
Bd.append(loft('apron', secs, PAINT, 2))
Bd.append(loft('inner', [[(a, y - .012 + b, z) for a, b in sup(w, d, 3.4, 16)] for z, y, w, d in ((.33, .385, .155, .03), (.45, .4, .2, .032), (.6, .387, .214, .034), (.74, .352, .2, .034), (.86, .318, .16, .032), (.94, .3, .1, .03))], PL, 2))
Bd.append(box('glove', (.0, .335, .72), (.2, .012, .13), PLG, .005, 3, (.2, 0, 0))); Bd.append(lathe('key', [(0, 0), (.018, 0), (.018, .012), (.012, .014), (0, .014)], ALU, 20, 'Y', (.09, .3, .85)).copy() if False else lathe('key', [(0, -.014), (.012, -.014), (.018, -.012), (.018, 0), (0, 0)], ALU, 20, 'Y', (.1, .288, .845)))
Bd.append(tube('hook', [(0, .3, .8), (0, .27, .79), (0, .258, .77), (0, .268, .755)], .005, STEEL, 8)); 
# headlamp: twin projector units inside a gloss mask
def on_apron(x, z, out=0.):
    T = ((.45, .455, .215, .1), (.60, .445, .232, .125), (.74, .41, .222, .135), (.85, .37, .185, .115), (.935, .335, .125, .08))
    for A, B_ in zip(T, T[1:]):
        if A[0] <= z <= B_[0] or B_ is T[-1]: t = min(1, max(0, (z - A[0]) / (B_[0] - A[0]))); y, w, d = [A[i] + (B_[i] - A[i]) * t for i in (1, 2, 3)]; break
    k = min(.999, abs(x) / w); b = (1 - k ** 2.6) ** (1 / 2.6); return V((x, y + d * b * .93 + out, z))
def patch(name, outline, mt, out, n=10, th=.008):
    """lens-shaped panel laid on the apron: outline(u in 0..1) -> (x, zlo, zhi)"""
    vs, fs = [], []
    for i in range(n + 1):
        x, lo, hi = outline(i / n)
        for j in range(6): v = j / 5; z = lo + (hi - lo) * v; ed = (1 - (2 * v - 1) ** 4) * min(1, 6 * min(i / n, 1 - i / n) + .25); vs.append(on_apron(x, z, out * ed - .002))
    for i in range(n):
        for j in range(5): a = i * 6 + j; fs.append((a, a + 1, a + 7, a + 6))
    o = mesh(name, vs, fs, mt); solid(o, th); subsurf(o, 1); o.data.shade_smooth(); return o
Bd.append(patch('mask', lambda u: ((u - .5) * .33, .655 + .05 * abs(2 * u - 1) ** 1.5, .765 + .035 * abs(2 * u - 1) - .07 * abs(2 * u - 1) ** 6), PLG, .006, 18))
for s in (-1, 1):
    c = on_apron(s * .062, .712, .0); Bd.append(lathe('pr', [(0, .012), (.012, .011), (.02, .007), (.0245, 0)], HL, 28, 'Y', c)); Bd.append(lathe('prr', [(.0245, -.004), (.026, .006), (.031, .006), (.033, -.004)], CHR, 28, 'Y', c))
    Bd.append(tube('drl', [on_apron(s * (.022 + .135 * u), .752 + .045 * u ** 1.5, .007) for u in (0, .2, .4, .6, .8, 1)], .0038, DRL, 8, 4)); 
    Bd.append(patch('ind', lambda u, s=s: (s * (.125 + .06 * u), .555 + .025 * u, .575 + .045 * u), IND, .008, 6))
    Bd.append(tube('acc', [on_apron(s * (.205 - .03 * u), .5 + .36 * u, .001) for u in (0, .25, .5, .75, 1)], .005, ACC, 8, 4))
Bd.append(patch('grille', lambda u: ((u - .5) * .2, .585 - .02 * (1 - abs(2 * u - 1)), .625), PL, .003, 10))
# floorboard + belly
Bd.append(loft('floor', [[(a, y, .315 + b) for a, b in sup(w, .03, 5, 16, 3)] for y, w in ((-.09, .15), (-.02, .175), (.12, .185), (.28, .18), (.4, .16))], PL, 2))
Bd.append(loft('belly', [[(a, y, z + b) for a, b in sup(w, h, 3, 16)] for y, z, w, h in ((-.16, .27, .11, .05), (0, .25, .13, .055), (.2, .25, .135, .055), (.38, .275, .12, .05), (.44, .31, .08, .035))], PAINT, 2))
for k in range(7): Bd.append(box('rib', (0, .02 + k * .052, .347), (.27, .016, .006), RUB, .002, 2))
# rear body
def rear(name, T, mt, e=2.7): return loft(name, [[(a, y, z + b * (1 if b < 0 else .85)) for a, b in sup(w, h, e, 20)] for y, z, w, h in T], mt, 2)
Bd.append(rear('tail', ((-.03, .45, .1, .13), (-.05, .47, .125, .165), (-.14, .54, .15, .165), (-.32, .605, .172, .14), (-.52, .655, .168, .112), (-.72, .71, .135, .08), (-.86, .752, .095, .052), (-.93, .772, .06, .03)), PAINT))
Bd.append(rear('under', ((-.05, .4, .09, .1), (-.16, .44, .12, .1), (-.34, .5, .135, .09), (-.55, .565, .13, .07), (-.74, .63, .1, .05), (-.84, .67, .06, .03)), PL))
for s in (-1, 1):       # accent blade + side duct
    Bd.append(loft('blade', [[(s * (x + a * .008), y, z + b * h) for a, b in sup(1, 1, 3, 8)] for y, x, z, h in ((-.1, .13, .5, .012), (-.25, .163, .56, .024), (-.45, .168, .625, .022), (-.65, .15, .685, .014), (-.82, .108, .74, .005))], ACC, 2))
    Bd.append(tube('grab', [(s * .13, -.42, .755), (s * .165, -.5, .79), (s * .165, -.72, .822), (s * .12, -.86, .835), (s * .04, -.9, .838)], .012, PLG, 14))
    dq = [(-.36, .615), (-.62, .688), (-.62, .725), (-.36, .672)]; 
# seat with stepped pillion pad
S = []
for y, z, w, h in ((.0, .735, .055, .028), (-.03, .742, .085, .04), (-.12, .752, .125, .046), (-.26, .752, .16, .048), (-.38, .765, .165, .052), (-.44, .79, .16, .056), (-.52, .806, .15, .052), (-.68, .815, .13, .045), (-.77, .81, .1, .03)):
    S.append([(a, y, z + (b if b > 0 else b * .7) - .012 * (abs(a) / w) ** 2 * (b > 0)) for a, b in sup(w, h, 3.1, 20)])
Bd.append(loft('seat', S, SEAT, 2))
Bd.append(tube('piping', [(-.158, -.40, .795), (-.12, -.415, .826), (0, -.42, .834), (.12, -.415, .826), (.158, -.40, .795)], .003, ACC, 8))
# tail light, plate, rear guard
Bd.append(loft('tl', [[(x, -.945 + .10 * (x / .1) ** 2 * .6 + a, .775 + b) for a, b in sup(.02, .026 - .008 * abs(x / .1) ** 2, 3, 8)] for x in (-.095, -.06, 0, .06, .095)], TL, 2))
for s in (-1, 1): Bd.append(loft('ri', [[(s * (.1 + .045 * u), -.86 + .02 * u + a, .757 + b) for a, b in sup(.012, .012 * (1 - .4 * u), 3, 8)] for u in (0, .5, 1)], IND, 1))
Bd.append(guard('rg', RA, RW + .035, 95, 188, .075, PL, .6)); Bd.append(loft('pl', [[(a, y, z + b) for a, b in sup(w, .012, 3, 8)] for y, z, w in ((-.84, .69, .05), (-.93, .64, .05), (-1.0, .56, .06))], PL, 1))
Bd.append(box('plb', (0, -.998, .565), (.18, .006, .17), PL, .003, 2, (-.32, 0, 0)))
pq = mesh('plate', [V((x, -1.0025 - .32 * z * 0, .565)) + Euler((-.32, 0, 0)).to_matrix() @ V((0, 0, z)) for x, z in ((-.085, -.08), (.085, -.08), (.085, .08), (-.085, .08))], [(0, 1, 2, 3)], PLT, False)
uv = pq.data.uv_layers.new(name='UVMap'); 
for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]): uv.data[i].uv = c
Bd.append(tube('pll', [(-.03, -.965, .665), (.03, -.965, .665)], .008, PL, 10))
# engine, CVT, exhaust, shocks
Bd.append(loft('cvt', [[(-.108 + a, y, z + b) for a, b in sup(w, h, 3.2, 16)] for y, z, w, h in ((-.1, .335, .028, .05), (-.17, .33, .042, .082), (-.34, .315, .045, .088), (-.5, .295, .04, .07), (-.66, .278, .042, .082), (-.75, .275, .035, .06))], ALU, 2))
Bd.append(loft('cvtc', [[(-.155 + a, y, z + b) for a, b in sup(.01, h, 3.2, 12)] for y, z, h in ((-.15, .33, .05), (-.24, .325, .066), (-.4, .31, .05), (-.56, .29, .045), (-.68, .278, .06), (-.73, .276, .04))], PL, 2))
for k in range(6): Bd.append(box('fin', (-.166, -.2 - k * .03, .325), (.004, .01, .07 - .004 * k), STEEL, .0015, 2, (.3, 0, 0)))
Bd.append(loft('eng', [[(a, y, z + b) for a, b in sup(w, h, 3, 16)] for y, z, w, h in ((-.05, .31, .06, .06), (-.14, .32, .095, .085), (-.3, .32, .1, .09), (-.42, .32, .085, .08))], STEEL, 1))
for k in range(7): Bd.append(box('cyl', (.0, -.075 + k * .017, .33), (.17, .006, .15), ALU, .002, 1))
Bd.append(tube('ex', [(.04, -.02, .26), (.07, -.04, .2), (.1, -.16, .17), (.12, -.32, .2), (.135, -.42, .245)], [.016, .016, .017, .018, .024], STEEL, 16))
mu = [(0, -.21), (.03, -.21), (.046, -.195), (.053, -.16), (.055, 0), (.053, .16), (.045, .2), (.03, .215), (.028, .2), (0, .2)]
m1 = lathe('muf', mu, PL, 40, 'Y'); m1.data.transform(Matrix.Translation((.155, -.6, .335)) @ Euler((-.27, 0, 0)).to_matrix().to_4x4() @ Matrix.Rotation(math.pi, 4, 'Z')); Bd.append(m1)
Bd.append(loft('shield', [[V((.155 + .058 * math.cos(t), y, .335 + -.27 * (y + .6) * -1.0 * -1 + .058 * math.sin(t) * 1.0)) for t in [(-.75 + 1.5 * k / 7) for k in range(8)]] + [V((.155 + .062 * math.cos(t), y, .335 - .27 * (y + .6) + .062 * math.sin(t))) for t in [(.75 - 1.5 * k / 7) for k in range(8)]] for y in (-.73, -.66, -.55, -.47)], CHR, 1))
Bd.append(lathe('tip', [(.017, 0), (.02, 0), (.02, .03), (.017, .03)], CHR, 24, 'Y', (.155, -.84, .395), closed=True))
for s in (-1, 1):
    a, b = V((s * .125, -.68, .3)), V((s * .118, -.56, .6)); d = b - a; Bd.append(tube('sh', [a, a + d * .5], .016, PL, 14)); Bd.append(tube('sr', [a + d * .45, b], .008, CHR, 12)); hel = []
    N = d.normalized().orthogonal().normalized(); Bn = d.normalized().cross(N)
    for k in range(85): t = k / 84; an = t * 7 * 2 * math.pi; hel.append(a + d * (.18 + .72 * t) + (N * math.cos(an) + Bn * math.sin(an)) * .024)
    Bd.append(tube('spr', hel, .0042, ACC, 8, smooth_path=False))
Bd.append(tube('axl', [(-.13, -WB, RW), (.13, -WB, RW)], .012, STEEL, 16)); Bd.append(loft('arm', [[(.115 + a, y, z + b) for a, b in sup(.012, h, 3, 8)] for y, z, h in ((-.36, .31, .03), (-.5, .3, .022), (-.68, .28, .028))], ALU, 1))
Bd.append(tube('stand', [(-.1, .02, .24), (-.14, -.1, .2), (-.155, -.26, .19)], .009, PL, 10)); Bd.append(tube('cstand', [(.1, -.2, .22), (.13, -.42, .13), (.09, -.44, .12), (-.09, -.44, .12), (-.13, -.42, .13), (-.1, -.2, .22)], .01, PL, 10))
# rack + delivery box
for s in (-1, 1): Bd.append(tube('rk', [(s * .1, -.52, .8), (s * .1, -.66, .872), (s * .1, -1.03, .872)], .009, STEEL, 12))
for y in (-.68, -.84, -1.0): Bd.append(tube('rk', [(-.15, y, .872), (.15, y, .872)], .008, STEEL, 12))
BC = V((0, -.86, 1.125)); bw, bl, bh = .47, .43, .46
def rbox(z0, z1, k0, k1, mt, r=9.):
    zs = [(z0, k0 * .93), (z0 + .012, k0), (z0 + (z1 - z0) * .5, (k0 + k1) / 2), (z1 - .014, k1), (z1, k1 * .95)]
    return loft('bx', [[(BC.x + a * k, BC.y + b * k, BC.z + z) for a, b in sup(bw / 2, bl / 2, r, 28)] for z, k in zs], mt, 2)
Bd.append(rbox(-bh / 2, bh / 2 - .098, .955, .985, BOXM)); Bd.append(rbox(bh / 2 - .125, bh / 2 - .085, 1.012, 1.012, PL))
Bd.append(loft('lid', [[(BC.x + a * k, BC.y + b * k, BC.z + z) for a, b in sup(bw / 2, bl / 2, 7, 28)] for z, k in ((bh / 2 - .105, .9), (bh / 2 - .1, 1.), (bh / 2 - .094, 1.004), (bh / 2 - .045, .995), (bh / 2 - .012, .96), (bh / 2 + .006, .84), (bh / 2 + .012, .4))], BOXM, 2))
for s in (-1, 1): Bd.append(box('lt', BC + V((s * .12, -bl / 2 - .006, bh / 2 - .125)), (.045, .016, .07), PLG, .005))
def quad(name, c, u, v, mt):
    c, u, v = V(c), V(u), V(v); q = mesh(name, [c - u - v, c + u - v, c + u + v, c - u + v], [(0, 1, 2, 3)], mt, False); l = q.data.uv_layers.new(name='UVMap')
    n = u.cross(v); fl = q.data.polygons[0].normal.dot(n) < 0
    for li in q.data.loops: k = li.vertex_index; l.data[li.index].uv = [(0, 0), (1, 0), (1, 1), (0, 1)][k]
    return q
yb = BC.y - bl / 2 * .985; Bd.append(quad('d1', (0, yb - .0035, BC.z - .055), (.185, 0, 0), (0, 0, .125), DEC))
for s in (-1, 1): Bd.append(quad('d2', (s * (bw / 2 * .985 + .0035), BC.y, BC.z - .055), (0, s * .165, 0), (0, 0, .125), DECS))
for z in (-.205,): 
    Bd.append(box('rf', (0, yb - .002, BC.z + z), (.36, .003, .028), REF)); [Bd.append(box('rf', (s * (bw / 2 * .965), BC.y, BC.z + z), (.004, .32, .028), REF)) for s in (-1, 1)]
join('body', Bd, root)
for o in bpy.context.scene.objects:
    if o.type == 'MESH' and o.parent: o.matrix_parent_inverse.identity()
print('tris', tris())
if len(sys.argv) > 2:
    studio(sys.argv[2] + '_a.png', (2.3, 1.9, 1.25), (0, -.1, .66), (1000, 800), 50, 20); studio(sys.argv[2] + '_b.png', (-1.7, -2.6, 1.5), (0, -.15, .68), (1000, 800), 50, 20)
bpy.ops.object.select_all(action='DESELECT'); export(sys.argv[1])
