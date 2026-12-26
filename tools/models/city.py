"""City furniture for a living street: 12 m bus, bus shelter, traffic signals, police light bar, taxi sign, speed camera."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
reset()
W = mat('bus_white', (.6, .62, .62), .3, coat=1); LM = mat('bus_lime', (.42, .68, .03), .3, coat=1); GL = mat('bus_glass', (.02, .024, .028), .05); GLI = mat('bus_lit', (1, .95, .85), .3); PL = mat('plastic', (.018, .018, .02), .55); RUB = mat('rubber', (.012, .012, .013), .85); ALU = mat('alloy', (.33, .34, .36), .35, 1); HLM = mat('car_headlight', (.9, .9, .9), .1); TLM = mat('car_taillight', (.4, .01, .01), .1); IND = mat('indicator', (.6, .2, .01), .2); GA = mat('galv', (.06, .063, .068), .42, .6); LED = mat('bus_led', (1, .6, .1), .4); SEAT = mat('seat', (.03, .05, .12), .8)
AD = mat('shelter_ad', (1, 1, 1), .3); SG = mat('shelter_glass', (.05, .06, .065), .08); WD = mat('wood', (.13, .07, .035), .5); SB = mat('sign_blue', (.008, .05, .22), .4); LL = mat('lamp_strip', (1, 1, 1), .3); BK = mat('sig_black', (.012, .012, .013), .6)
R_ = mat('sig_red', (.3, .01, .01), .3); Y_ = mat('sig_yellow', (.3, .15, .01), .3); G_ = mat('sig_green', (.01, .25, .08), .3); PR = mat('ped_red', (.3, .01, .01), .3); PG = mat('ped_green', (.01, .25, .08), .3); CL = mat('cop_l', (.01, .03, .4), .2); CR = mat('cop_r', (.01, .03, .4), .2); TX = mat('taxi_sign', (1, .85, .3), .4); CAMW = mat('sign_white', (.65, .65, .62), .4)
def quad(name, P, m, uv=True):
    o = mesh(name, [V(p) for p in P], [(0, 1, 2, 3)], m, False); l = o.data.uv_layers.new(name='UVMap')
    for li in o.data.loops: l.data[li.index].uv = ((0, 0), (1, 0), (1, 1), (0, 1))[li.vertex_index]
    return o
# Blender axes: x right, y forward, z up (exported y-up, forward = -z)
def bus():
    L, w, z0, z1 = 5.95, 1.255, .34, 3.05; P = []
    def sec(y, wx, lo, hi, e=7): return [V((a, y, (lo + hi) / 2 + b)) for a, b in sup(wx, (hi - lo) / 2, e, 40)]
    P.append(loft('shell', [sec(-L, w * .9, z0 + .2, z1 - .12), sec(-L + .05, w * .975, z0 + .06, z1 - .03), sec(-L + .22, w, z0, z1), sec(0, w, z0, z1), sec(L - .5, w, z0, z1), sec(L - .16, w * .975, z0, z1 - .03), sec(L - .02, w * .9, z0 + .03, z1 - .16)], W, 0))
    e = .012
    for s in (-1, 1):  # window band, lit panes inside a dark strip, lime swoosh, skirt line, wheel arches
        x = s * (w + e); y0, y1 = -L + .5, L - .75; f = (lambda a, b, c, d, m, o=0.: quad('q', [(x + s * o, a, c), (x + s * o, b, c), (x + s * o, b, d), (x + s * o, a, d)][::s], m)); P.append(f(y0, y1, 1.28, 2.62, GL))
        n = 7; dw = (y1 - y0 - .2) / n
        for i in range(n):
            a = y0 + .1 + i * dw + .06; b = a + dw - .12
            if s > 0 and i in (1, 5): continue
            P.append(f(a, b, 1.36, 2.54, GLI, .004))
        if s > 0:  # doors on the kerb side
            for c in (L - 1.35, .15):
                P.append(f(c - .68, c + .68, .42, 2.62, GL, .003)); P.append(f(c - .6, c - .05, .55, 2.52, GLI, .006)); P.append(f(c + .05, c + .6, .55, 2.52, GLI, .006))
                for q in (-.66, 0, .66): P.append(box('rail', (x + .012, c + q, 1.5), (.02, .035, 2.2), PL, .004, 1))
        P.append(f(-L + .3, -L + 3.4, .62, 1.24, LM, .003)); P.append(f(-L + 3.4, L - 2.4, .98, 1.24, LM, .003)); P.append(box('skirt', (s * (w + .004), 0, .39), (.02, 2 * L - .6, .1), PL, .004, 1)); P.append(box('gut', (s * (w - .05), 0, z1 - .005), (.06, 2 * L - .7, .05), PL, .01, 1))
        for yc in (L - 2.65, -L + 3.05):
            P.append(lathe('arch', [(0, .0), (.56, .0), (.56, .02), (.5, .03)], BK, 40, 'X', (s * (w - .008), yc, .5)) if s > 0 else lathe('arch', [(0, -.0), (.56, -.0), (.56, -.02), (.5, -.03)], BK, 40, 'X', (s * (w - .008), yc, .5)))
            P.append(lathe('tyre', [(.28, s * -.12), (.44, s * -.13), (.485, s * -.09), (.485, s * .09), (.44, s * .13), (.29, s * .12)], RUB, 40, 'X', (s * (w - .075), yc, .485))); P.append(lathe('rim', [(0, s * .06), (.09, s * .07), (.13, s * .03), (.24, s * .05), (.29, s * .12)], ALU, 32, 'X', (s * (w - .075), yc, .485)))
            for k in range(8): a = k * math.pi / 4; P.append(lathe('nut', [(0, s * .09), (.016, s * .085), (.018, s * .03)], ALU, 8, 'X', (s * (w - .075), yc + .165 * math.cos(a), .485 + .165 * math.sin(a))))
        P.append(box('mir', (s * (w + .2), L - .1, 2.35), (.13, .1, .36), PL, .03, 3)); P.append(tube('mirarm', [(s * w * .92, L - .1, 2.75), (s * (w + .15), L - .02, 2.72), (s * (w + .2), L - .1, 2.5)], .018, PL, 8))
        P.append(box('hl', (s * .92, L - .02, .82), (.42, .06, .17), HLM, .03, 3)); P.append(box('ind', (s * 1.1, L - .07, 1.0), (.12, .06, .07), IND, .015, 2)); P.append(box('tl', (s * 1.08, -L + .0, 1.35), (.1, .05, .62), TLM, .02, 2)); P.append(box('tl2', (s * 1.08, -L + .0, .85), (.1, .05, .18), IND, .02, 2))
    yF = L + .012; P.append(mesh('wind', [V((-1.06, L - .012, 1.12)), V((1.06, L - .012, 1.12)), V((1.04, L - .012, 2.55)), V((-1.04, L - .012, 2.55)), V((0, L, 1.12)), V((0, L, 2.55))], [(0, 4, 5, 3), (4, 1, 2, 5)], GL, False)); 
    for o in P[-1:]: o.location = (0, .002, 0); bpy.context.view_layer.update(); o.data.transform(o.matrix_world); o.location = (0, 0, 0)
    P.append(box('dash', (0, L - .02, 1.08), (2.0, .05, .05), PL, .01, 1)); P.append(box('bump', (0, L - .03, .5), (2.3, .12, .26), PL, .05, 3)); P.append(box('rb', (0, -L + .02, .5), (2.3, .1, .26), PL, .05, 3)); P.append(box('ledbox', (0, L - .04, 2.76), (1.86, .06, .32), BK, .02, 2)); P.append(box('rearw', (0, -L + .015, 2.15), (1.8, .03, .8), GL, .03, 2)); P.append(box('ac', (0, -.6, z1 + .1), (1.9, 3.2, .24), W, .08, 3)); P.append(box('pod', (0, 3.2, z1 + .05), (1.6, 1.2, .14), W, .05, 3))
    for i in range(3): P.append(box('wip', (-.5 + i * .5, L + .035, 1.3), (.5, .012, .016), PL, 0))
    b = join('bus_m', P); q = [quad('led', [(.88, L - .004, 2.63), (-.88, L - .004, 2.63), (-.88, L - .004, 2.89), (.88, L - .004, 2.89)], LED)]
    for s in (1,): q.append(quad('led2', [(w + .02, L - 2.3, 2.68), (w + .02, L - 3.6, 2.68), (w + .02, L - 3.6, 2.9), (w + .02, L - 2.3, 2.9)][::-1], LED))
    d = join('bus_led', q); return b, d
bus()
# light version
P = [box('b', (0, 0, 1.72), (2.5, 11.8, 2.64), W, .12, 2)]
for s in (-1, 1):
    P.append(quad('g', [(s * 1.262, -5.4, 1.28), (s * 1.262, 5.2, 1.28), (s * 1.262, 5.2, 2.62), (s * 1.262, -5.4, 2.62)][::s], GL))
    for i in range(7): a = -5.25 + i * 1.47; P.append(quad('l', [(s * 1.268, a, 1.36), (s * 1.268, a + 1.3, 1.36), (s * 1.268, a + 1.3, 2.54), (s * 1.268, a, 2.54)][::s], GLI))
    P.append(quad('li', [(s * 1.265, -5.6, .62), (s * 1.265, -2.5, .62), (s * 1.265, -2.5, 1.24), (s * 1.265, -5.6, 1.24)][::s], LM))
    for yc in (3.3, -2.9): P.append(lathe('t', [(0, s * .1), (.485, s * .1), (.485, -s * .1)], RUB, 16, 'X', (s * 1.18, yc, .485)))
    P.append(box('hl', (s * .92, 5.9, .82), (.42, .06, .17), HLM, 0)); P.append(box('tl', (s * 1.08, -5.9, 1.3), (.1, .05, .62), TLM, 0))
P.append(quad('w', [(1.06, 5.915, 1.12), (-1.06, 5.915, 1.12), (-1.03, 5.915, 2.5), (1.03, 5.915, 2.5)], GL)); join('bus_lo', P)
# shelter: opens towards +y (the road)
P = [box('roof', (0, -.1, 2.52), (4.3, 1.65, .09), GA, .02, 2), box('strip', (0, .3, 2.468), (3.9, .07, .02), LL, 0), box('bench', (-.35, -.42, .47), (2.2, .34, .05), WD, .012, 2)]
for x in (-2.05, -.7, .7, 2.05): P.append(box('post', (x, -.8, 1.25), (.07, .07, 2.5), GA, .01, 2))
for x in (-1.1, .4): P.append(box('leg', (x, -.42, .23), (.05, .28, .46), GA, .008, 1))
for x in (-1.375, 0): P.append(box('gl', (x, -.8, 1.3), (1.25, .012, 1.9), SG, 0))
P.append(box('gl', (1.375, -.8, 1.3), (1.25, .012, 1.9), SG, 0)); P.append(box('adbox', (2.06, -.1, 1.25), (.13, 1.3, 2.05), BK, .02, 2)); P.append(box('pole', (-2.75, .35, 1.45), (.06, .06, 2.9), GA, .01, 1)); P.append(box('flag', (-2.75, .35, 2.65), (.05, .5, .5), SB, .02, 2)); P.append(box('flagw', (-2.75, .35, 2.7), (.06, .3, .22), CAMW, .01, 1)); join('shelter_m', P)
join('shelter_ads', [quad('ad', [(2.13, .47, .33), (2.13, -.67, .33), (2.13, -.67, 2.17), (2.13, .47, 2.17)][::-1], AD), quad('ad', [(1.99, -.67, .33), (1.99, .47, .33), (1.99, .47, 2.17), (1.99, -.67, 2.17)][::-1], AD)])
# signal: head faces +y at 3 lamps, plus an overhead arm version
def head(cx, cy, cz, P):
    P.append(box('case', (cx, cy, cz), (.34, .16, 1.0), BK, .04, 3)); P.append(box('back', (cx, cy - .07, cz), (.56, .015, 1.24), BK, .05, 2))
    for i, m in ((1, R_), (0, Y_), (-1, G_)):
        c = (cx, cy + .085, cz + i * .3); P.append(lathe('lens', [(0, .018), (.06, .014), (.105, 0)], m, 24, 'Y', c)); v = lathe('visor', [(.12, 0), (.125, .17), (.118, .17), (.112, 0)], BK, 24, 'Y', c); bm = bmesh.new(); bm.from_mesh(v.data); bmesh.ops.delete(bm, geom=[q for q in bm.faces if q.calc_center_median().z < c[2] - .055], context='FACES'); bm.to_mesh(v.data); bm.free(); P.append(v)
P = [lathe('pole', [(0, 0), (.13, 0), (.13, .05), (.065, .1), (.055, 3.4), (0, 3.42)], GA, 20, 'Z')]; head(0, .12, 2.85, P); P.append(box('pc', (.0, -.17, 2.35), (.3, .16, .6), BK, .03, 2)); P.append(lathe('pr', [(0, -.016), (.1, 0)], PR, 20, 'Y', (0, -.255, 2.49))); P.append(lathe('pg', [(0, -.016), (.1, 0)], PG, 20, 'Y', (0, -.255, 2.21))); P.append(box('btn', (.0, -.1, 1.1), (.11, .1, .2), IND, .02, 2)); join('signal_m', P)
P = [lathe('pole', [(0, 0), (.17, 0), (.17, .06), (.09, .12), (.075, 5.9), (0, 5.92)], GA, 20, 'Z'), tube('arm', [(0, 0, 5.6), (1.2, .0, 5.95), (3.6, 0, 6.05)], [.065, .055, .045], GA, 14)]; head(3.5, .1, 5.5, P); head(0, .15, 2.95, P); P.append(tube('hang', [(3.5, 0, 6.05), (3.5, .02, 5.9)], .03, GA, 8)); join('signalarm_m', P)
# police bar and taxi sign sit on the car roof (z=0 is the roof)
join('copbar_m', [box('b', (0, 0, .05), (1.05, .2, .05), BK, .015, 2), box('l', (-.33, 0, .105), (.38, .17, .085), CL, .03, 3), box('r', (.33, 0, .105), (.38, .17, .085), CR, .03, 3), box('m', (0, 0, .1), (.24, .15, .06), CAMW, .02, 2)])
join('taxi_m', [box('b', (0, 0, .09), (.42, .14, .15), TX, .05, 3), box('f', (0, 0, .015), (.46, .16, .03), BK, .01, 1)])
join('camera_m', [lathe('pole', [(0, 0), (.14, 0), (.14, .05), (.07, .1), (.06, 3.3), (0, 3.32)], GA, 18, 'Z'), box('cab', (0, 0, 3.05), (.42, .5, .62), CAMW, .04, 3), box('win', (0, .252, 3.15), (.3, .012, .2), GL, .01, 1), box('fl', (0, .252, 2.9), (.24, .012, .14), LL, .01, 1), box('sgn', (0, .06, 2.35), (.5, .02, .5), SB, .02, 2), box('sgw', (0, .072, 2.35), (.3, .012, .18), CAMW, .01, 1)])
for o in bpy.context.scene.objects: print(o.name, sum(len(p.vertices) - 2 for p in o.data.polygons))
if len(sys.argv) > 2:
    O = {o.name: o for o in bpy.context.scene.objects}; pos = dict(bus_lo=(60, 0, 0), signal_m=(3.2, 5.2, 0), signalarm_m=(5.5, 4.5, 0), shelter_m=(6.8, .5, 0), shelter_ads=(6.8, .5, 0), copbar_m=(3.4, 7, 1), taxi_m=(4.6, 7, 1), camera_m=(2.4, 4.2, 0))
    for k, p in pos.items(): O[k].location = p
    studio(sys.argv[2], (9.5, 15, 3.2), (3, 0, 1.9), (1500, 850), 40, 16, 2600)
    for k in pos: O[k].location = (0, 0, 0)
export(sys.argv[1])
