"""Street furniture and facade hardware. Each root empty is one instanced prop; origin on the ground / wall. usage: props.py out.glb [render]"""
import sys, os, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
reset(); random.seed(2)
ST = mat('galv', (.09, .095, .1), .45, .7); PL = mat('plastic', (.018, .018, .02), .6); WH = mat('ac_white', (.62, .6, .55), .5); GR = mat('grille', (.03, .03, .03), .6); LED = mat('lamp_led', (1, .9, .7), .3, emit=(1, .72, .42, 30)); WD = mat('wood', (.2, .11, .055), .6)
GRN = mat('bin_green', (.02, .13, .06), .5); RUB = mat('rubber', (.012, .012, .013), .85); CON = mat('concrete', (.32, .31, .29), .85); TANK = mat('tank', (.6, .6, .6), .45); PV = mat('collector', (.008, .012, .03), .08); CU = mat('pipe', (.08, .08, .08), .6)
SGN = mat('sign_blue', (.012, .06, .25), .4); RED = mat('sign_red', (.5, .015, .015), .45); WHT = mat('sign_white', (.75, .75, .72), .45); ORG = mat('bar_orange', (.75, .16, .01), .5); AMB = mat('amber_led', (1, .5, .05), .3, emit=(1, .42, .03, 18)); CH = mat('chair', (.35, .06, .035), .5); MET = mat('steel', (.35, .34, .33), .35, 1); GLS = mat('bulb', (1, .8, .5), .3, emit=(1, .62, .28, 12)); CER = mat('pot', (.3, .12, .06), .8); LEAFM = mat('hedge', (.02, .06, .018), .6)
def group(name, L): r = empty(name); return join(name + '_m', L, r)
# --- street lamp, arm toward +X (the road)
L = [lathe('b', [(0, 0), (.16, 0), (.16, .03), (.11, .05), (.1, .5), (.085, .54), (.072, .6), (.052, 7.9), (.0, 7.92)], ST, 28), box('dr', (.0, -.095, .32), (.09, .012, .26), ST, .004), tube('arm', [(0, 0, 7.6), (.06, 0, 7.95), (.45, 0, 8.14), (1.15, 0, 8.2)], [.04, .036, .032, .03], ST, 16)]
L.append(loft('hd', [[(x, a, 8.2 + b + (.0 if b > 0 else .01)) for a, b in sup(w, h, 3, 16)] for x, w, h in ((1.02, .05, .035), (1.15, .115, .045), (1.45, .15, .045), (1.68, .13, .035), (1.76, .07, .02))], ST, 2)); L.append(box('led', (1.42, 0, 8.158), (.46, .2, .014), LED, .004))
for k in range(5): L.append(box('fn', (1.22 + k * .09, 0, 8.25), (.012, .18, .03), ST, .003, 1))
group('lamp', L)
# --- low park lamp
group('plamp', [lathe('b', [(0, 0), (.07, 0), (.07, .02), (.045, .05), (.04, 3.6), (0, 3.62)], ST, 20), lathe('t', [(0, 3.78), (.26, 3.76), (.27, 3.73), (.05, 3.66), (0, 3.66)], ST, 36), lathe('g', [(.045, 3.58), (.12, 3.62), (.14, 3.69), (0, 3.7)], LED, 28)])
# --- split AC condenser, back on wall at y=0, facing +Y
L = [box('b', (0, .19, .0), (.82, .3, .56), WH, .02, 3)]; c = V((-.12, .345, .0))
L.append(lathe('ring', [(.245, -.006), (.245, .012), (.225, .014), (.215, -.006)], WH, 40, 'Y', c)); L.append(lathe('hole', [(0, 0), (.22, 0)], GR, 40, 'Y', c - V((0, .003, 0))))
for r in (.05, .09, .13, .17, .205): L.append(lathe('w', [(r, .004), (r + .004, .008), (r + .008, .004), (r + .004, .0)], WH, 32, 'Y', c, closed=True))
for i in range(8): a = i * math.pi / 8; L.append(tube('sp', [c + V((-.22 * math.cos(a), .005, -.22 * math.sin(a))), c + V((.22 * math.cos(a), .005, .22 * math.sin(a)))], .003, WH, 5))
for k in range(9): L.append(box('lv', (.29, .342, -.2 + k * .045), (.17, .008, .012), GR, .002, 1))
for s in (-1, 1): L.append(box('br', (s * .28, .17, -.3), (.03, .36, .03), ST, .004)); L.append(box('br2', (s * .28, .015, -.42), (.03, .03, .26), ST, .004)); L.append(tube('dg', [(s * .28, .3, -.31), (s * .28, .02, -.52)], .01, ST, 8))
L.append(tube('pipe', [(.36, .16, -.18), (.47, .14, -.16), (.49, .06, -.05), (.485, .035, .4), (.44, .02, .75)], .022, CU, 10)); L.append(tube('dr', [(.2, .1, -.28), (.21, .05, -.5), (.2, .025, -1.2)], .009, WH, 8)); group('ac', L)
# --- solar water heater (dud shemesh)
L = [lathe('t', [(0, -.62), (.2, -.62), (.265, -.6), (.28, -.56), (.28, .56), (.265, .6), (.2, .62), (0, .62)], TANK, 40, 'X', (0, -.5, 1.35)), box('pv', (0, .45, .62), (1.1, 1.75, .07), PV, .008, 2, (-.72, 0, 0)), box('fr', (0, .45, .605), (1.16, 1.81, .06), ST, .008, 2, (-.72, 0, 0))]
for s in (-1, 1): L += [tube('l', [(s * .45, -.5, 0), (s * .45, -.5, 1.1)], .02, ST, 8), tube('l', [(s * .45, 1.1, 0), (s * .45, -.45, 1.12)], .02, ST, 8), tube('p', [(s * .5, -.2, 1.15), (s * .62, -.3, 1.2), (s * .55, -.5, 1.35)], .014, CU, 8)]
group('boiler', L)
# --- bench, facing +Y
L = [box('s', (0, -.02 + k * .1, .45), (1.75, .08, .035), WD, .01, 2) for k in range(4)] + [box('bk', (0, -.12 - k * .035, .58 + k * .11), (1.75, .03, .085), WD, .01, 2, (.3, 0, 0)) for k in range(3)]
for s in (-1, 1): L.append(tube('lg', [(s * .7, .3, 0), (s * .7, .27, .41), (s * .7, -.05, .41), (s * .7, -.1, .5), (s * .7, -.24, .88)], .022, ST, 10)); L.append(tube('lg', [(s * .7, -.12, 0), (s * .7, -.05, .41)], .022, ST, 10))
group('bench', L)
# --- wheelie bin
L = [loft('b', [[(a, b * .95 + dy, z) for a, b in sup(w, d, 6, 16)] for z, w, d, dy in ((.06, .2, .24, 0), (.1, .215, .25, 0), (.6, .25, .3, 0), (.98, .275, .34, .01), (1.0, .29, .355, .01), (1.03, .29, .355, .01))], GRN, 2), loft('l', [[(a, b * .95 + dy, z) for a, b in sup(w, d, 5, 16)] for z, w, d, dy in ((1.035, .285, .35, .02), (1.05, .29, .355, .02), (1.09, .26, .32, .02), (1.105, .16, .22, .02))], GRN, 2), tube('h', [(-.24, -.37, 1.0), (.24, -.37, 1.0)], .016, GRN, 10), tube('ax', [(-.27, -.22, .1), (.27, -.22, .1)], .012, ST, 8)]
for s in (-1, 1): L.append(lathe('w', [(0, -.025), (.09, -.025), (.1, -.015), (.1, .015), (.09, .025), (0, .025)], RUB, 24, 'X', (s * .26, -.22, .1)))
group('bin', L)
# --- street name sign (text plane is added by the game). faces +-Y
L = [lathe('p', [(0, 0), (.032, 0), (.03, 2.95), (0, 2.96)], ST, 16), box('pl', (.5, 0, 2.72), (.94, .02, .34), SGN, .006, 2), box('cl', (.02, 0, 2.72), (.07, .05, .1), ST, .006)]; group('nameplate', L)
def disc(z, r, m1, m2): return [lathe('d', [(0, 0), (r, 0), (r, .004), (0, .004)], m1, 40, 'Y', (0, .035, z)), lathe('d2', [(0, .005), (r * .86, .005)], m2, 40, 'Y', (0, .035, z))]
tri = lambda r, y, m: mesh('t', [(r * math.cos(a), y, 2.3 + r * math.sin(a)) for a in (-math.pi / 2, math.pi / 6, 5 * math.pi / 6)], [(0, 1, 2)], m, False)
group('noentry', [lathe('p', [(0, 0), (.032, 0), (.03, 2.65), (0, 2.66)], ST, 16)] + disc(2.32, .3, WHT, RED) + [box('b', (0, .043, 2.32), (.36, .006, .085), WHT)])
sq = [box('b', (0, .036, 2.3), (.6, .006, .6), SGN, .002), tri(.24, .0415, WHT)]
sq[1].data.transform(Matrix.Translation((0, 0, 2.27)) @ Matrix.Rotation(math.pi, 4, 'Y') @ Matrix.Translation((0, 0, -2.3)))
wk = [lathe('hd', [(0, 0), (.022, 0)], PL, 16, 'Y', (0, .044, 2.37)), box('t', (0, .044, 2.29), (.035, .002, .1), PL), box('l1', (-.022, .044, 2.2), (.022, .002, .12), PL, 0, 1, (0, .35, 0)), box('l2', (.026, .044, 2.2), (.022, .002, .12), PL, 0, 1, (0, -.35, 0)), box('a', (.0, .044, 2.31), (.12, .002, .018), PL, 0, 1, (0, .4, 0))]
group('crosssign', [lathe('p', [(0, 0), (.032, 0), (.03, 2.6), (0, 2.61)], ST, 16)] + sq + wk)
# --- utility cabinet, hydrant, bollard
group('cabinet', [box('b', (0, 0, .62), (.95, .36, 1.12), WH, .02), box('pl', (0, 0, .04), (1.0, .4, .1), CON, .01), box('dr', (0, .185, .62), (.004, .006, 1.02), GR), box('h', (.06, .19, .66), (.02, .02, .12), PL, .004), box('rf', (0, 0, 1.2), (1.02, .43, .05), WH, .012)])
group('hydrant', [lathe('b', [(0, 0), (.12, 0), (.12, .03), (.07, .05), (.065, .6), (.09, .62), (.09, .66), (.07, .72), (.03, .77), (0, .78)], RED, 28), tube('o', [(0, 0, .5), (.17, 0, .5)], .045, RED, 16), lathe('c', [(0, .17), (.055, .17), (.055, .21), (0, .22)], MET, 20, 'X', (0, 0, .5))])
group('bollard', [lathe('b', [(0, 0), (.055, 0), (.055, .82), (.05, .87), (.03, .9), (0, .905)], ST, 24), lathe('r', [(.0562, .7), (.0562, .78)], WHT, 24)])
# --- roadworks barrier
L = [box('b', (0, 0, .95 - k * .34), (2.3, .045, .2), WHT, .01) for k in range(2)]
for k in range(2):
    for i in range(6): L.append(box('st', (-.96 + i * .38, 0, .95 - k * .34), (.17, .049, .2), ORG, 0, 1))
for s in (-1, 1): L += [box('lg', (s * .9, 0, .55), (.05, .04, 1.05), PL, .006), box('ft', (s * .9, 0, .05), (.22, .75, .09), RUB, .02), lathe('am', [(0, 0), (.06, 0), (.065, .03), (.05, .1), (0, .12)], AMB, 20, 'Z', (s * .9, 0, 1.08))]
group('barrier', L)
# --- cafe set: table + 2 chairs, parasol pole lamp string post
def chair(x, y, r):
    L = [loft('s', [[(a, b, z) for a, b in sup(w, w, 3, 12)] for z, w in ((.44, .19), (.455, .205), (.47, .2))], CH, 1), loft('bk', [[(x_, -.2 - .03 * (z - .45) + .05 * (x_ / .2) ** 2 + a, z + b) for a, b in sup(.01, .15, 4, 8)] for x_, z in ((-.19, .7), (-.1, .72), (0, .725), (.1, .72), (.19, .7))], CH, 1)]
    for sx in (-1, 1):
        for sy in (-1, 1): L.append(tube('l', [(sx * .16, sy * .16, .45), (sx * .2, sy * .2, 0)], .011, MET, 8))
        L.append(tube('u', [(sx * .17, -.17, .45), (sx * .17, -.2, .72)], .01, MET, 8))
    M = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(r, 4, 'Z'); [o.data.transform(M) for o in L]; return L
group('cafe', [lathe('t', [(0, .72), (.34, .72), (.35, .735), (.34, .75), (0, .75)], WD, 40), lathe('p', [(0, 0), (.21, 0), (.21, .015), (.03, .04), (.025, .72), (0, .72)], PL, 24), lathe('cd', [(0, .75), (.03, .75), (.035, .83), (0, .83)], GLS, 16)] + chair(.62, .05, math.pi / 2 + .2) + chair(-.6, -.1, -math.pi / 2 + .1))
# --- planter with shrub (leaf cards come from the ficus atlas in-game via material 'foliage')
FO = mat('foliage', (.03, .08, .02), .5)
def shrub(name, wx, wy, z0, H, N, size, extra):
    vs, fs, uvs = [], [], []
    for i in range(N):
        p = V((random.uniform(-1, 1) * wx, random.uniform(-1, 1) * wy, z0 + random.random() ** .7 * H)); o = V((p.x / wx * .5, p.y / wy, (p.z - z0) / H)).normalized(); n = (o + V((random.gauss(0, .5), random.gauss(0, .5), random.gauss(.2, .4)))).normalized(); r = n.cross(V((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1)))).normalized(); u = n.cross(r); s = size * random.uniform(.7, 1.2); b = len(vs); t = random.randrange(4); ux, uy = (t % 2) * .5, (t // 2) * .5
        vs += [p - r * s - u * s, p + r * s - u * s, p + r * s + u * s, p - r * s + u * s]; fs.append((b, b + 1, b + 2, b + 3)); uvs += [(ux, uy), (ux + .5, uy), (ux + .5, uy + .5), (ux, uy + .5)]
    me = bpy.data.meshes.new('sh'); me.from_pydata(vs, [], fs); me.update(); o = obj('sh', me, FO); l = me.uv_layers.new(name='UVMap')
    for i, x in enumerate(uvs): l.data[i].uv = x
    group(name, extra + [o])
shrub('planter', .5, .2, .5, .5, 90, .16, [loft('p', [[(a, b, z) for a, b in sup(w, d, 8, 20)] for z, w, d in ((0, .5, .2), (.02, .52, .22), (.5, .56, .25), (.54, .57, .26), (.54, .52, .21), (.46, .51, .2))], CON, 1)])
shrub('hedge', 1.02, .3, .05, 1.0, 260, .17, [box('c', (0, 0, .5), (1.96, .36, .86), LEAFM, .06)])
print('tris', tris()); print({o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.context.scene.objects if o.type == 'MESH'})
if len(sys.argv) > 2:
    rs = [o for o in bpy.context.scene.objects if o.type == 'EMPTY']; x = -9
    for i, o in enumerate(rs): o.location = (x, 0, 1.2 if o.name == 'ac' else 0); x += 1.2 if o.name not in ('barrier', 'hedge', 'bench', 'cafe', 'boiler') else 2.2
    studio(sys.argv[2] + '.png', (4, 17, 2.6), (1.5, 0, 1.3), (1900, 520), 40, 10)
    for o in rs: o.location = (0, 0, 0)
export(sys.argv[1])
