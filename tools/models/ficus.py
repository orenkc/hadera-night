"""Ficus microcarpa street trees: buttressed multi-stem trunks + foliage cards, and a leaf-spray atlas rendered from modelled leaves.
usage: ficus.py out.glb atlas_dir [render]"""
import sys, os, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out, atl = sys.argv[1:3]
# ---- atlas: 2x2 sprays of real leaf geometry, rendered orthographically (colour+alpha, then normals)
reset(); random.seed(4); LEAF = []
for i in range(4):
    c = [(.02, .062, .018), (.028, .078, .02), (.016, .05, .017), (.05, .1, .025)][i]; LEAF.append(mat(f'leaf{i}', c, .38))
TW = mat('twig', (.07, .055, .04), .8)
def leaf(p, d, up, L, m):
    d = d.normalized(); s = d.cross(up).normalized(); u = s.cross(d); vs, fs = [], []
    for i in range(9):
        t = i / 8; w = L * .24 * math.sin(math.pi * min(1, t ** .8 * 1.02)) ** .8 * (1 if t < .85 else (1 - t) / .15 * .8 + .1); sag = -.16 * L * t * t
        for j in range(5): a = j / 4 * 2 - 1; vs.append(p + d * L * t + s * w * a + u * (sag + abs(a) * w * .35 + .02 * L * math.sin(9 * t) * a))
    for i in range(8):
        for j in range(4): a = i * 5 + j; fs.append((a, a + 1, a + 6, a + 5))
    return mesh('l', vs, fs, m)
for cx, cy in ((-.5, -.5), (.5, -.5), (-.5, .5), (.5, .5)):
    O = V((cx, cy - .45, 0))
    stems = [[O, O + V((random.uniform(-.05, .05), .4, .02)), O + V((random.uniform(-.1, .1), .8, .0))]]
    for k in range(7): b = O + V((0, .08 + .09 * k, 0)); s = 1 if k % 2 else -1; stems.append([b, b + V((s * .16, .09, .03)), b + V((s * random.uniform(.26, .36), .2 - .012 * k, .01))])
    for S in stems:
        tube('tw', S, [.007, .005, .002], TW, 6, 4); Q = catmull(S, 7)
        for i in range(2, len(Q)):
            T = (Q[i] - Q[i - 1]).normalized()
            for s in (-1, 1):
                if random.random() < .93: leaf(Q[i] + V((0, 0, random.uniform(-.05, .05))), T * .75 + T.cross(V((0, 0, 1))) * s * random.uniform(.5, 1.2) + V((0, 0, random.uniform(-.3, .5))), V((random.uniform(-.4, .4), random.uniform(-.4, .4), 1)), random.uniform(.085, .135), random.choice(LEAF + LEAF[:3]))
sc = bpy.context.scene; c = bpy.data.cameras.new('C'); c.type = 'ORTHO'; c.ortho_scale = 2; co = bpy.data.objects.new('C', c); co.location = (0, 0, 5); sc.collection.objects.link(co); sc.camera = co
w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 1.5
sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = 1024; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'
sc.render.filepath = atl + '/leaf_color.png'; bpy.ops.render.render(write_still=True)
nm = bpy.data.materials.new('N'); nm.use_nodes = True; nt = nm.node_tree; nt.nodes.clear(); g = nt.nodes.new('ShaderNodeNewGeometry'); vm = nt.nodes.new('ShaderNodeVectorMath'); vm.operation = 'MULTIPLY_ADD'; vm.inputs[1].default_value = (.5,) * 3; vm.inputs[2].default_value = (.5,) * 3; e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial')
nt.links.new(g.outputs['Normal'], vm.inputs[0]); nt.links.new(vm.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], o.inputs[0])
sc.view_layers[0].material_override = nm; bg.inputs[1].default_value = 0; sc.cycles.samples = 8; sc.view_settings.view_transform = 'Raw'; sc.render.filepath = atl + '/leaf_normal.png'; bpy.ops.render.render(write_still=True)
# ---- trees
reset(); MATS.clear(); BK = mat('bark', (.17, .15, .13), .85); LF = mat('foliage', (.03, .08, .02), .5)
def tree(idx, seed, H, spread):
    random.seed(seed); root = empty(f'ficus{idx}'); W = []; tips = []
    nst = 3 + idx % 2; fork = 1.5 + .35 * (idx % 3)
    def rough_tube(P, r, seg=14, flute=0.):
        t = tube('b', P, r, BK, seg, 6)
        for v in t.data.vertices:
            n = noise.noise(v.co * 5 + V((seed, 0, 0))); a = math.atan2(v.co.y, v.co.x); d = V((v.co.x, v.co.y, 0)); k = flute * max(0, 1 - v.co.z / 1.5)
            v.co += v.normal * (.018 * n * min(1, r[0] * 8)) + d * k * (.5 * math.sin(a * 5 + seed) + .35 * math.sin(a * 3 + 2))
        W.append(t); return t
    trunk = [V((0, 0, -.1)), V((.02, .01, .35)), V((random.uniform(-.06, .06), .03, fork * .7)), V((random.uniform(-.1, .1), random.uniform(-.08, .08), fork))]; top = trunk[-1]
    rough_tube(trunk + [top + V((0, 0, .1)), top + V((0, 0, .24)), top + V((0, 0, .33))], [.30, .2, .17, .18, .165, .1, .02], 28, .7)
    def grow(p, d, r, L, depth):
        q1 = p + d * L * .5 + V((random.uniform(-1, 1), random.uniform(-1, 1), .4)) * L * .1; d2 = (d + V((random.uniform(-.3, .3), random.uniform(-.3, .3), .18))).normalized(); q2 = q1 + d2 * L * .5
        rough_tube([p - d * r, q1, q2], [r, r * .82, r * .66], 12 if depth < 2 else 7)
        if depth >= 3 or r < .016: tips.append((q2, d2)); return
        if depth >= 1: tips.append((q1.lerp(q2, .5), d2))
        for k in range(3 if depth < 2 else 2):
            a = 2 * math.pi * (k + random.random() * .6) / 3; o = d2.orthogonal().normalized(); o = Matrix.Rotation(a, 3, d2) @ o; nd = (d2 * 1. + o * random.uniform(.6, 1.0) + V((0, 0, .12))).normalized(); grow(q2, nd, r * .62, L * random.uniform(.66, .82), depth + 1)
    for k in range(nst):
        a = 2 * math.pi * k / nst + random.random() * .7; grow(trunk[-1] - V((0, 0, .08)), V((math.cos(a) * .62, math.sin(a) * .62, 1)).normalized(), .115, (H - fork) * .36, 0)
    for k in range(5): a = random.random() * 6.28; r = .17; rough_tube([V((r * .6 * math.cos(a), r * .6 * math.sin(a), fork * 1.04)), V((r * .98 * math.cos(a + .1), r * .98 * math.sin(a + .1), fork * .8)), V((r * 1.15 * math.cos(a + .3), r * 1.15 * math.sin(a + .3), .6)), V((r * 1.9 * math.cos(a + .4), r * 1.9 * math.sin(a + .4), -.05))], [.012, .018, .022, .035], 7)
    wood = join(f'ficus{idx}_wood', W, root); weld(wood); mod(wood, 'DECIMATE', ratio=.42); apply(wood)
    wl = wood.copy(); wl.data = wood.data.copy(); wl.name = f'ficus{idx}_wood_lo'; bpy.context.scene.collection.objects.link(wl); wl.parent = root; mod(wl, 'DECIMATE', ratio=.12); apply(wl); wl.hide_render = True
    uv = wood.data.uv_layers.new(name='UVMap')
    for l in wood.data.loops: c = wood.data.vertices[l.vertex_index].co; uv.data[l.index].uv = (math.atan2(c.y, c.x) / math.pi, c.z * .6)
    cz = fork + (H - fork) * .6; rx, rz = spread, (H - fork) * .52
    def foliage(nm_, N, size):
        random.seed(seed + 7); vs, fs, uvs, ns = [], [], [], []; pts = []
        for i in range(N):
            if i % 3 == 0 and tips: t = random.choice(tips); p = t[0] + V((random.gauss(0, .3), random.gauss(0, .3), random.gauss(0, .22)))
            else:
                a, z = random.random() * 6.283, random.uniform(-.75, 1); s = math.sqrt(max(0, 1 - z * z)); rr = random.uniform(.72, 1.02); p = V((rx * s * math.cos(a), rx * s * math.sin(a), rz * z)) * rr; k = 1 + .26 * noise.noise(p * .9 + V((seed, 3, 1))) + .12 * noise.noise(p * 2.2); p = p * k + V((0, 0, cz))
            if p.z < fork + .35: p.z = fork + .35 + random.random() * .5
            o = (p - V((0, 0, cz - .5))).normalized(); n = (o + V((random.gauss(0, .55), random.gauss(0, .55), random.gauss(.1, .45)))).normalized(); r_ = n.cross(V((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1)))).normalized(); u = n.cross(r_); s = size * random.uniform(.75, 1.25)
            b = len(vs); tl = random.randrange(4); ux, uy = (tl % 2) * .5, (tl // 2) * .5; bend = n * s * .16
            vs += [p - r_ * s - u * s - bend, p + r_ * s - u * s - bend, p + r_ * s * 1.0 + bend * .4, p + r_ * s + u * s - bend, p - r_ * s + u * s - bend, p - r_ * s + bend * .4]; fs += [(b, b + 1, b + 2, b + 5), (b + 5, b + 2, b + 3, b + 4)]
            U = [(ux, uy), (ux + .5, uy), (ux + .5, uy + .25), (ux + .5, uy + .5), (ux, uy + .5), (ux, uy + .25)]; uvs += [U[0], U[1], U[2], U[5], U[5], U[2], U[3], U[4]]; nn = (o * .75 + n * .45).normalized(); ns += [nn] * 6
        me = bpy.data.meshes.new(nm_); me.from_pydata(vs, [], fs); me.update(); ob = obj(nm_, me, LF, root); l = me.uv_layers.new(name='UVMap')
        for i, x in enumerate(uvs): l.data[i].uv = x
        me.shade_smooth(); me.normals_split_custom_set_from_vertices(ns); return ob
    foliage(f'ficus{idx}_leaves', 2300, .3); lo = foliage(f'ficus{idx}_leaves_lo', 420, .62); return root
tree(0, 3, 6.4, 2.35); tree(1, 11, 7.2, 2.7); tree(2, 25, 5.8, 2.15)
print('tris', tris())
if len(sys.argv) > 3:
    img = bpy.data.images.load(os.path.abspath(atl + '/leaf_color.png')); nt = LF.node_tree; t = nt.nodes.new('ShaderNodeTexImage'); t.image = img; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); nt.links.new(t.outputs[0], b.inputs['Base Color']); nt.links.new(t.outputs[1], b.inputs['Alpha'])
    for i in range(3): bpy.data.objects[f'ficus{i}'].location.x = (i - 1) * 6; bpy.data.objects[f'ficus{i}_leaves_lo'].hide_render = True
    studio(sys.argv[3] + '.png', (0, -19, 2.2), (0, 0, 3.4), (1300, 640), 38, 12)
    for i in range(3): bpy.data.objects[f'ficus{i}'].location.x = 0; bpy.data.objects[f'ficus{i}_leaves_lo'].hide_render = False
    LF.node_tree.links.clear(); 
export(out)
