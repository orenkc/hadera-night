"""OSM extract -> public/data/ecopark.json.   usage: python build.py <parquet dir> <out.json>
World axes: x = east, z = south (metres), origin = centroid of Eco Park (OSM way 663180385)."""
import sys, os, math, json, random, collections
import pyarrow.parquet as pq, shapely
from shapely.affinity import affine_transform
from shapely.geometry import Polygon, LineString, Point, box, MultiLineString
from shapely.ops import unary_union, linemerge
from shapely.strtree import STRtree
src, out = sys.argv[1:3]
random.seed(20)
LON, LAT = 34.93478, 32.42917
KX, KY = 111320 * math.cos(math.radians(LAT)), 110900
def loc(w): return affine_transform(shapely.from_wkb(w), [KX, 0, 0, -KY, -LON * KX, LAT * KY])
def rows(n): return pq.read_table(f'{src}/{n}.parquet').to_pylist()
def nm(r): v = (r['names'] or {}).get('primary'); return v.replace('"', '״') if v else v
def osm(r): return r['sources'][0]['dataset'] == 'OpenStreetMap'
def rid(r): return (r['sources'][0].get('record_id') or '').split('@')[0]
# full street furniture + collision detail: Eco Park and its surroundings, then Beit Eliezer out to its ring road
PLAY = unary_union([box(-880, -650, 330, 320), Polygon([(329, -460), (1480, -400), (1760, -310), (2010, 30), (2060, 400), (2150, 620), (2310, 1130), (2160, 1520), (1800, 1660), (1560, 1620), (1320, 1400), (1050, 1020), (840, 700), (600, 300), (329, 320)])])
WORLD = PLAY.buffer(210, join_style='mitre').simplify(5)          # everything we draw
for _g in (PLAY, WORLD): shapely.prepare(_g)
polys = lambda g: [] if g.is_empty else [g] if g.geom_type == 'Polygon' else [p for p in getattr(g, 'geoms', []) if p.geom_type == 'Polygon']
lines = lambda g: [] if g.is_empty else [g] if g.geom_type == 'LineString' else [p for p in getattr(g, 'geoms', []) if p.geom_type == 'LineString']
R = lambda c: [round(v, 2) for p in c for v in p[:2]]
def ring(r):
    c = list(r.coords)[:-1]
    return R(c)
def pj(g, tol=.03, amin=.5):
    return [dict(o=ring(p.exterior), h=[ring(i) for i in p.interiors if Polygon(i).area > .3]) for p in polys(g.simplify(tol)) if p.area > amin]

# ---------------------------------------------------------------- streets
HALF = dict(secondary=3.9, tertiary=3.8, residential=5.3, living_street=3.4, unclassified=3.6, service=2.7)
roads, foot, OW = [], [], {}
def oneway(r):          # 1 = only along the geometry, -1 = only against it, 0 = both ways
    h = [(x.get('when') or {}).get('heading') for x in (r['access_restrictions'] or []) if x['access_type'] == 'denied' and not (x.get('when') or {}).get('mode')]
    return 1 if 'backward' in h else -1 if 'forward' in h else 0
for r in rows('segment'):
    if not osm(r) or r['subtype'] != 'road': continue
    g = loc(r['geometry'])
    if not WORLD.intersects(g): continue
    c = r['class']
    if c in HALF: roads.append((g, c, nm(r), rid(r))); OW[g.wkb] = oneway(r)
    elif c in ('footway', 'cycleway', 'path', 'pedestrian'): foot.append((g, c, rid(r)))
main = [x for x in roads if x[1] != 'service']
asph_main = unary_union([g.buffer(HALF[c], quad_segs=10) for g, c, *_ in main])
asph_main = asph_main.buffer(5, quad_segs=10).buffer(-5, quad_segs=10)      # kerb radii at junctions
asph_main = asph_main.buffer(-1).buffer(1, quad_segs=8)
raw = unary_union([g.buffer(3.35, quad_segs=10) for g, c, *_ in main if c in ('secondary', 'tertiary')] + [g.buffer(HALF[c]) for g, c, *_ in main if c not in ('secondary', 'tertiary')])
gaps = [m.buffer(-.25).buffer(.25, quad_segs=6) for m in polys(asph_main.difference(raw))]
medians = [m for q in gaps for m in polys(q) if m.area > 22 and m.length > 24 and 2 * m.area / m.length > .4 and any(len([1 for g, c, *_ in main if c in ('secondary', 'tertiary') and g.distance(m.centroid) < 9]) >= 2 for _ in [0])]
asph_main = asph_main.difference(unary_union(medians)) if medians else asph_main
# drop slivers between dual carriageways
asph_main = unary_union([Polygon(p.exterior, [i for i in p.interiors if Polygon(i).area > 14]) for p in polys(asph_main)])
serv = unary_union([g.buffer(HALF['service'], cap_style='flat') for g, c, *_ in roads if c == 'service'])
blds = [(r, loc(r['geometry'])) for r in rows('building') if osm(r)]
blds = [(r, g) for r, g in blds if g.geom_type == 'Polygon' and g.intersects(WORLD) and g.area > 25]
B = unary_union([g for _, g in blds])
serv = serv.difference(asph_main).difference(B.buffer(.6))
asph = asph_main.intersection(WORLD)
serv = serv.intersection(WORLD)
filled = unary_union([Polygon(p.exterior) for p in polys(asph_main.buffer(3.6, quad_segs=8))])
walk = asph_main.buffer(3.6, quad_segs=8).difference(asph_main).difference(B.buffer(.3)).intersection(WORLD)
islands = [Polygon(i) for p in polys(asph_main) for i in p.interiors]
small = [i for i in islands if i.area < 2600 and i.length > 0 and 4 * math.pi * i.area / i.length ** 2 > .7]
walk = walk.difference(unary_union([i.buffer(.01) for i in small + medians]))

# ---------------------------------------------------------------- park, water, paths
eco = next(loc(r['geometry']) for r in rows('land_use') if osm(r) and rid(r) == 'w663180385')
water = [loc(r['geometry']) for r in rows('water') if osm(r)]
water = unary_union([w for w in water if w.geom_type in ('Polygon', 'MultiPolygon') and w.intersects(WORLD) and w.area > 200])
paths = unary_union([g.buffer(1.5, cap_style='flat') for g, c, _ in foot]).difference(asph_main).difference(B.buffer(.2)).difference(walk).difference(water).intersection(WORLD)

# ---------------------------------------------------------------- buildings
HERO = [g for g, c, n, _ in roads if n == 'שניר']
heroL = unary_union(HERO)
def clean(p):
    p = p.simplify(.25); p = shapely.geometry.polygon.orient(p, -1)     # clockwise in x/z(down) == outward normals by our convention
    return p
named = unary_union([g for g, c, n, _ in main])
JB = []
for r, g in blds:
    p = clean(g); d = p.distance(heroL); a = p.area
    fl, h = r['num_floors'], r['height']
    assumed = fl is None
    if fl is None:
        # OSM has no height here. Assumption: small lots = villas, others = 5-8 storey Bauhaus-style walk-ups.
        rnd = random.Random(rid(r)); fl = 2 if a < 260 else 3 if (r['class'] in ('kindergarten', 'school', 'commercial') or a > 1500) else rnd.choice([5, 6, 6, 7, 8])
    det = 0 if d < 45 else 1 if PLAY.intersects(p) else 2
    dm = p.distance(named); shop = (d < 26 and a > 450) or (det < 2 and dm < 24 and 320 < a < 3200 and r['class'] not in ('kindergarten', 'school', 'synagogue', 'house') and random.Random(rid(r) + 's').random() < .17)
    JB.append(dict(id=rid(r), n=nm(r), k=r['class'], p=ring(p.exterior), f=int(fl), a=int(assumed), l=det, s=int(shop)))
lots = unary_union([shapely.buffer(g, 4.0, join_style='mitre') for r, g in blds if g.distance(heroL) < 45 or PLAY.intersects(g)])
# hero frontages: paved plaza between building and pavement
front = []
SHOPID = {b['id'] for b in JB if b['s']}
for r, g in blds:
    if rid(r) in SHOPID:
        L = heroL if g.distance(heroL) < 26 else named; front.append(unary_union([g, L.intersection(g.buffer(30)).buffer(1)]).convex_hull.intersection(L.buffer(24)))
lots = unary_union([lots] + front).difference(asph_main.buffer(3.45)).difference(serv).difference(eco.intersection(paths)).difference(B.buffer(-.4))
lots = lots.buffer(-.4).buffer(.4).intersection(WORLD)

# ---------------------------------------------------------------- crossings + junctions
cnt = collections.Counter()
for g, *_ in main:
    for e in (g.coords[0], g.coords[-1]): cnt[(round(e[0]), round(e[1]))] += 1
junc = [k for k, v in cnt.items() if v >= 3]
rtree = STRtree([g for g, *_ in main])
cross = []
def add_cross(pt, i):
    g, c, n, _ = main[i]
    if any(math.dist((pt.x, pt.y), (q[0], q[1])) < 9 for q in cross): return
    if len(g.coords) > 6 and LineString(g.coords).is_ring: return
    s = g.project(pt); a, b = g.interpolate(max(0, s - 1)), g.interpolate(min(g.length, s + 1))
    cross.append((round(pt.x, 2), round(pt.y, 2), round(math.atan2(b.y - a.y, b.x - a.x), 4), HALF[c]))
for g, c, _ in foot:
    for i in rtree.query(g, predicate='intersects'):
        x = g.intersection(main[i][0])
        for p in getattr(x, 'geoms', [x]):
            if p.geom_type == 'Point': add_cross(p, i)
for j in junc:                                       # legs of Snir junctions
    for i in rtree.query(Point(j).buffer(1.5), predicate='intersects'):
        g, c, n, _ = main[i]
        if n not in ('שניר', 'גמלא', 'ציפורי', 'אחים טפר') or g.length < 40: continue
        s = 13 if Point(g.coords[0]).distance(Point(j)) < 2 else g.length - 13
        add_cross(g.interpolate(s), i)
cross = [c for c in cross if WORLD.contains(Point(c[0], c[1]))]

# ---------------------------------------------------------------- lane paint
center = []
for name in {n for _, c, n, _ in main if c == 'residential' and n}:
    m = linemerge(MultiLineString([g for g, c, n, _ in main if n == name and c == 'residential'])) if sum(n == name for _, _, n, _ in main) > 1 else next(g for g, c, n, _ in main if n == name)
    keep = m
    for j in junc: keep = keep.difference(Point(j).buffer(11))
    for c in cross: keep = keep.difference(Point(c[0], c[1]).buffer(4))
    for l in lines(keep):
        if l.length > 8: center.append(R(l.simplify(.05).coords))

# ---------------------------------------------------------------- things along kerbs
lamps, trees, cars, bins, signs, hyd = [], [], [], [], [], []
rnames = [(g, n, c) for g, c, n, _ in main]
JP = STRtree([Point(j) for j in junc]); CP = STRtree([Point(c[0], c[1]) for c in cross]); RT = STRtree([g for g, *_ in rnames]); BT = STRtree([g for _, g in blds])
SM = unary_union([i.buffer(9) for i in small]) if small else Polygon()
servB = serv.buffer(1.5)
for _g in (asph_main, walk, servB, SM): shapely.prepare(_g)
def near(pt, T, d): return len(T.query(pt, predicate='dwithin', distance=d)) > 0 if isinstance(T, STRtree) else any(pt.distance(q) < d for q in T)
def kerbs():
    for p in polys(asph):
        for ri, rg in enumerate([p.exterior] + list(p.interiors)):
            yield LineString(rg.coords), ri
for kl, _ in kerbs():
    n = int(kl.length)
    if n < 30: continue
    lampc = 9; treec = 4; carc = 0; sgn = 0
    for s in range(n):
        q = kl.interpolate(s)
        if not PLAY.contains(q): continue
        a, b = kl.interpolate(max(0, s - .5)), kl.interpolate(min(kl.length, s + .5))
        tx, ty = b.x - a.x, b.y - a.y; L = math.hypot(tx, ty) or 1; tx /= L; ty /= L
        nx, ny = -ty, tx
        if asph_main.contains(Point(q.x + nx * .6, q.y + ny * .6)): nx, ny = -nx, -ny
        lampc += 1; treec += 1; carc -= 1
        gi = int(RT.nearest(q)); cls = rnames[gi][2]
        onmed = not walk.contains(Point(q.x + nx * 1.2, q.y + ny * 1.2))
        ang = math.atan2(ty, tx)
        if servB.contains(q) or SM.contains(q): continue
        hero = rnames[gi][1] == 'שניר'
        J, C = near(q, JP, 12), near(q, CP, 5.5)
        spacing = 27 if hero else 32
        if lampc >= spacing and not onmed and not C:
            lamps.append([round(q.x + nx * .55, 2), round(q.y + ny * .55, 2), round(math.atan2(-ny, -nx), 3)]); lampc = 0; treec = min(treec, 3); continue
        if treec >= 8 and lampc > 3 and spacing - lampc > 2 and not C and not J:
            tp = Point(q.x + nx * 1.15, q.y + ny * 1.15)
            if not near(tp, BT, 3.2): trees.append([round(tp.x, 2), round(tp.y, 2), round(random.uniform(.8, 1.15), 2), round(random.uniform(0, 6.28), 2), random.randrange(3)]); treec = 0
            continue
        if cls == 'residential' and carc <= 0 and not near(q, JP, 15) and not near(q, CP, 9):
            if random.random() < (.72 if hero else .6):
                cars.append([round(q.x - nx * 1.12, 2), round(q.y - ny * 1.12, 2), round(ang + (math.pi if random.random() < .12 else 0), 3), random.randrange(3), random.randrange(8)])
                carc = 6
            else: carc = random.choice([5, 7, 9])
# junctions must not fall into a gap between lamps: light any corner that has none within 17 m
edgeJ = unary_union([Polygon(p.exterior) for p in polys(asph_main)]).boundary
for j in junc + [tuple(c[:2]) for c in cross]:
    P_ = Point(j)
    if not PLAY.contains(P_) or any(math.dist(j, l[:2]) < 17 for l in lamps): continue
    q = edgeJ.interpolate(edgeJ.project(P_)); d = math.dist(j, (q.x, q.y))
    if d > 16 or d < .5: continue
    nx, ny = (q.x - j[0]) / d, (q.y - j[1]) / d; lx, ly = q.x + nx * .55, q.y + ny * .55
    if servB.contains(Point(lx, ly)) or near(Point(lx, ly), BT, .8) or asph_main.contains(Point(lx, ly)): continue
    lamps.append([round(lx, 2), round(ly, 2), round(math.atan2(-ny, -nx), 3)]); trees = [t for t in trees if math.dist(t[:2], (lx, ly)) > 2]
# street-name signs at junction corners
for j in junc:
    P = Point(j)
    if not PLAY.contains(P): continue
    ns = sorted({main[i][2] for i in rtree.query(P.buffer(2), predicate='intersects') if main[i][2]})
    if not ns: continue
    ringk = asph_main.boundary.intersection(P.buffer(16))
    if ringk.is_empty: continue
    q = ringk.interpolate(ringk.length * .3) if ringk.geom_type == 'LineString' else max(lines(ringk), key=lambda l: l.length).centroid
    v = (q.x - P.x, q.y - P.y); L = math.hypot(*v) or 1
    s = Point(q.x + v[0] / L * .8, q.y + v[1] / L * .8)
    if asph_main.contains(s): continue
    signs.append([round(s.x, 2), round(s.y, 2), round(math.atan2(v[1], v[0]), 3), ns])
# park planting
parkfree = eco.difference(paths.buffer(1.5)).difference(water.buffer(3)).difference(B.buffer(6)).difference(lots)
ptrees = []
x0, y0, x1, y1 = eco.bounds
while len(ptrees) < 150:
    p = Point(random.uniform(x0, x1), random.uniform(y0, y1))
    if parkfree.contains(p) and not near(p, [Point(t[0], t[1]) for t in ptrees], 6.5):
        ptrees.append([round(p.x, 2), round(p.y, 2), round(random.uniform(.8, 1.35), 2), round(random.uniform(0, 6.28), 2), random.randrange(3)])
# park path lamps
plamps = []
for l in lines(linemerge(unary_union([g for g, c, _ in foot if g.intersects(eco)]))) if foot else []:
    for s in range(8, int(l.length), 24):
        a, b = l.interpolate(s - .5), l.interpolate(s + .5); L = math.dist(a.coords[0], b.coords[0]) or 1
        p = Point(a.x - (b.y - a.y) / L * 2, a.y + (b.x - a.x) / L * 2)
        if eco.contains(p) and not water.contains(p) and p.distance(B) > 2 and p.distance(asph_main) > 5 and not near(p, [Point(q) for q in plamps], 14): plamps.append((round(p.x, 2), round(p.y, 2)))

# roadworks barriers where streets leave the playable area
bars = []
for g, c, n, _ in main:
    x = g.intersection(PLAY.boundary)
    for p in getattr(x, 'geoms', [x]):
        if p.geom_type == 'Point':
            s = g.project(p); a, b = g.interpolate(max(0, s - 1)), g.interpolate(min(g.length, s + 1))
            bars.append([round(p.x, 2), round(p.y, 2), round(math.atan2(b.y - a.y, b.x - a.x), 3), HALF[c]])
# lower sheets run on under higher ones, so low cameras never see through the open riser between two levels
servT = unary_union([serv, serv.buffer(.6).intersection(unary_union([lots, walk]))]); pathT = unary_union([paths, paths.buffer(.6).intersection(unary_union([lots, walk]))])
base = WORLD.difference(unary_union([asph.buffer(-.02), serv.buffer(-.6), walk.buffer(-.6), lots.buffer(-.6), paths.buffer(-.6), water] + [i.buffer(-.02) for i in small + medians]))
# ---------------------------------------------------------------- pavement walking lines, bus stops, signals
big = unary_union([Polygon(p.exterior, [i for i in p.interiors if Polygon(i).area > 1500 and not Polygon(i).buffer(-7).is_empty]) for p in polys(asph_main)])      # medians are not pavements
wl = big.buffer(2.35, quad_segs=6).boundary.intersection(PLAY.buffer(-6)).difference(B.buffer(.55)).difference(unary_union([Point(t[0], t[1]).buffer(.5) for t in trees]))
wlines = [R(l.simplify(.12).coords) for l in lines(linemerge(wl) if wl.geom_type == 'MultiLineString' else wl) if l.length > 14]
edge = big.boundary; stops = []
for r_ in rows('infrastructure'):
    if r_['class'] != 'bus_stop': continue
    q = loc(r_['geometry']).centroid
    if not PLAY.buffer(-20).contains(q) or q.distance(big) > 9: continue
    s_ = edge.project(q); k = edge.interpolate(s_); a, b = edge.interpolate(s_ - .6), edge.interpolate(s_ + .6); tx, ty = b.x - a.x, b.y - a.y; L = math.hypot(tx, ty) or 1; nx, ny = -ty / L, tx / L
    if big.contains(Point(k.x + nx, k.y + ny)): nx, ny = -nx, -ny
    if any(math.dist((k.x, k.y), t[:2]) < 18 for t in stops): continue
    stops.append([round(k.x, 2), round(k.y, 2), round(math.atan2(-ny, -nx), 3), nm(r_)])
def off(L, d): return [t for t in L if all(math.dist(t[:2], q[:2]) > d for q in stops)]
trees = off(trees, 6.5); lamps = [l for l in lamps if all(math.dist(l[:2], q[:2]) > 3.2 for q in stops)]; cars = off(cars, 13)
sig = [loc(r_['geometry']).centroid for r_ in rows('infrastructure') if r_['class'] == 'traffic_signals']; sig = [q for q in sig if PLAY.contains(q)]; sites = []
for q in sig:
    for t in sites:
        if math.dist((q.x, q.y), t[0]) < 22: t[1].append((q.x, q.y)); break
    else: sites.append([(q.x, q.y), [(q.x, q.y)]])
signals = [[round(sum(p[0] for p in t[1]) / len(t[1]), 2), round(sum(p[1] for p in t[1]) / len(t[1]), 2), len(t[1]), 1] for t in sites]
J = dict(meta=dict(source='OpenStreetMap contributors (ODbL) via Overture Maps 2026-12-16.0', origin=[LON, LAT], play=PLAY.bounds, world=WORLD.bounds, ring=R(PLAY.simplify(.5).exterior.coords), inner=R(PLAY.buffer(-12).simplify(.5).exterior.coords)),
    asphalt=pj(asph, .05), service=pj(servT), walk=pj(walk, .08), islands=pj(unary_union(small)), medians=pj(unary_union(medians)),
    lots=pj(lots, .12), base=pj(base, .15), paths=pj(pathT), water=pj(water, .2), park=pj(eco, .2),
    roads=[dict(p=R(g.simplify(.05).coords), c=c, n=n, id=i, o=OW[g.wkb]) for g, c, n, i in main],
    buildings=JB, cross=cross, center=center, lamps=lamps, plamps=plamps, trees=trees, ptrees=ptrees, cars=cars, signs=signs, bars=bars, walks=wlines, stops=stops, signals=signals)
# ---------------------------------------------------------------- what is underfoot: 0 pavement or grass, 1 service lane, 2 road. Run-length rows, 2 cells a metre
from PIL import Image, ImageDraw
import numpy as np
x0, y0, x1, y1 = WORLD.bounds; Q = 2; W_, H_ = math.ceil((x1 - x0) * Q), math.ceil((y1 - y0) * Q); im = Image.new('L', (W_, H_)); dr = ImageDraw.Draw(im); px = lambda c: [((x - x0) * Q - .5, (y - y0) * Q - .5) for x, y, *_ in c]
for g, v in ((servT, 1), (asph, 2)):
    m = Image.new('1', (W_, H_)); d_ = ImageDraw.Draw(m)
    for p in polys(g):
        d_.polygon(px(p.exterior.coords), fill=1)
        for i in p.interiors: d_.polygon(px(i.coords), fill=0)
    # islands may hold more road (a ring inside a ring): paint those polygons again
    for p in sorted(polys(g), key=lambda q: -q.area):
        if any(Polygon(o.exterior).contains(p) for o in polys(g) if o is not p):
            d_.polygon(px(p.exterior.coords), fill=1); [d_.polygon(px(i.coords), fill=0) for i in p.interiors]
    im.paste(v, mask=m)
A = np.asarray(im); off_, xs, vs_ = [0], [], []
for row in A:
    c = np.flatnonzero(np.diff(row)) + 1; c = np.concatenate([[0], c]); xs.append(c.astype('<u2')); vs_.append(row[c]); off_.append(off_[-1] + len(c))
import struct
with open(os.path.join(os.path.dirname(out), 'ground.bin'), 'wb') as f: f.write(struct.pack('<4f4I', x0, y0, Q, 0, W_, H_, off_[-1], 0)); f.write(np.array(off_, '<u4').tobytes()); f.write(np.concatenate(xs).tobytes()); f.write(b'\0' * (-2 * off_[-1] % 4)); f.write(np.concatenate(vs_).tobytes())
print('ground', W_, H_, 'runs', off_[-1])
json.dump(J, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
print({k: len(v) for k, v in J.items() if isinstance(v, list)}, 'bytes', len(json.dumps(J)))
print('hero buildings', sum(b['l'] == 0 for b in JB), 'floors known', sum(1 - b['a'] for b in JB), 'of', len(JB))
