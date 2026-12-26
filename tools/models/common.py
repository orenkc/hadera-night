"""Shared Blender helpers. Everything here is modelled from scratch; no third-party meshes."""
import bpy, bmesh, math, sys, os
from mathutils import Vector, Matrix, Euler, noise
V = Vector
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
MATS = {}
def mat(name, col=(.8, .8, .8), rough=.5, metal=0., emit=None, coat=0., alpha=1.):
    if name in MATS and MATS[name][0] == bpy.context.scene.as_pointer(): return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Alpha'].default_value = alpha
    if emit: b.inputs['Emission Color'].default_value = (*emit[:3], 1); b.inputs['Emission Strength'].default_value = emit[3]
    MATS[name] = (bpy.context.scene.as_pointer(),); return m
def obj(name, me, m=None, parent=None):
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    if m: me.materials.append(m)
    if parent: o.parent = parent
    return o
def mesh(name, vs, fs, m=None, smooth=True, parent=None):
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update()
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = obj(name, me, m, parent)
    if smooth: me.shade_smooth()
    return o
def apply(o):
    dg = bpy.context.evaluated_depsgraph_get(); dg.update()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); old = o.data; o.data = me
    if old.users == 0: bpy.data.meshes.remove(old)
    return o
def mod(o, t, **k):
    m = o.modifiers.new(t, t)
    for a, b in k.items(): setattr(m, a, b)
    return m
def subsurf(o, n=2): mod(o, 'SUBSURF', levels=n, render_levels=n); return apply(o)
def bevel(o, w=.01, seg=3, ang=35): mod(o, 'BEVEL', width=w, segments=seg, limit_method='ANGLE', angle_limit=math.radians(ang), harden_normals=False); apply(o); o.data.shade_smooth(); return o
def box(name, c, s, m=None, bev=0, seg=3, rot=(0, 0, 0), parent=None):
    x, y, z = [v / 2 for v in s]
    vs = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)]
    fs = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    o = mesh(name, vs, fs, m, False, parent)
    if bev: bevel(o, bev, seg)
    o.data.transform(Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4()); return o
def lathe(name, prof, m=None, seg=48, axis='Z', c=(0, 0, 0), parent=None, closed=False, sharp=40):
    """prof: [(radius, height)]"""
    vs, fs = [], []; n = len(prof)
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for r, h in prof: vs.append((r * math.cos(a), r * math.sin(a), h))
    for i in range(seg):
        for j in range(n - (0 if closed else 1)):
            a, b = i * n + j, ((i + 1) % seg) * n + j; a2, b2 = i * n + (j + 1) % n, ((i + 1) % seg) * n + (j + 1) % n
            fs.append((a, b, b2, a2))
    o = mesh(name, vs, fs, m, True, parent); weld(o); autosmooth(o, sharp)
    R = {'Z': Matrix(), 'X': Matrix.Rotation(math.pi / 2, 4, 'Y'), 'Y': Matrix.Rotation(-math.pi / 2, 4, 'X')}[axis]
    o.data.transform(Matrix.Translation(c) @ R); return o
def weld(o, d=1e-5):
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=d)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.shade_smooth(); return o
def autosmooth(o, deg=35): o.data.shade_smooth_by_angle(angle=math.radians(deg)) if hasattr(o.data, 'shade_smooth_by_angle') else o.data.set_sharp_from_angle(angle=math.radians(deg)); return o
def catmull(P, n):
    P = [V(p) for p in P]; out = []; m = len(P) - 1
    for i in range(m):
        p0, p1, p2, p3 = P[max(0, i - 1)], P[i], P[i + 1], P[min(m, i + 2)]
        for k in range(n):
            t = k / n; out.append(.5 * ((2 * p1) + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    out.append(P[-1]); return out
def tube(name, P, r, m=None, seg=16, n=8, parent=None, cap=True, smooth_path=True):
    """swept tube; r may be a number or a per-point list"""
    rs = r if isinstance(r, (list, tuple)) else [r] * len(P)
    if smooth_path and len(P) > 2:
        Q = catmull(P, n); rr = [v.x for v in catmull([(a, 0, 0) for a in rs], n)]
    else: Q = [V(p) for p in P]; rr = rs
    vs, fs = [], []; T0 = (Q[1] - Q[0]).normalized(); N = T0.orthogonal().normalized()
    for i, q in enumerate(Q):
        T = (Q[min(i + 1, len(Q) - 1)] - Q[max(0, i - 1)]).normalized(); N = (N - T * N.dot(T)).normalized(); Bn = T.cross(N)
        for k in range(seg):
            a = 2 * math.pi * k / seg; vs.append(q + (N * math.cos(a) + Bn * math.sin(a)) * rr[i])
    for i in range(len(Q) - 1):
        for k in range(seg): a, b = i * seg + k, i * seg + (k + 1) % seg; fs.append((a, b, b + seg, a + seg))
    if cap: fs += [tuple(reversed(range(seg))), tuple(range((len(Q) - 1) * seg, len(Q) * seg))]
    o = mesh(name, vs, fs, m, True, parent); autosmooth(o, 50); return o
def loft(name, secs, m=None, sub=2, cap=True, parent=None, crease=None, mirror=False):
    """secs: list of equal-length closed loops of 3D points; subdivided to a smooth surface"""
    n = len(secs[0]); vs = [p for s in secs for p in s]; fs = []
    for i in range(len(secs) - 1):
        for k in range(n): a, b = i * n + k, i * n + (k + 1) % n; fs.append((a, b, b + n, a + n))
    if cap: fs += [tuple(reversed(range(n))), tuple(range((len(secs) - 1) * n, len(secs) * n))]
    o = mesh(name, vs, fs, m, True, parent)
    if crease is not None:
        at = o.data.attributes.new('crease_edge', 'FLOAT', 'EDGE')
        for e in o.data.edges:
            a, b = e.vertices
            if crease(V(o.data.vertices[a].co), V(o.data.vertices[b].co), a, b, n): at.data[e.index].value = 1.
    if sub: subsurf(o, sub); o.data.shade_smooth()
    return o
def sup(w, h, e=2.6, n=16, e2=None):
    """superellipse loop (u,v)"""
    L = []
    for i in range(n):
        a = 2 * math.pi * (i + .5) / n; c, s = math.cos(a), math.sin(a)
        L.append((math.copysign(abs(c) ** (2 / e), c) * w, math.copysign(abs(s) ** (2 / (e2 or e)), s) * h))
    return L
def solid(o, t=.006, off=-1): mod(o, 'SOLIDIFY', thickness=t, offset=off); return apply(o)
def join(name, objs, parent=None):
    objs = [o for o in objs if o]; act = objs[0]
    with bpy.context.temp_override(active_object=act, selected_editable_objects=objs, selected_objects=objs): bpy.ops.object.join()
    act.name = name; act.data.name = name; act.parent = parent; return act
def empty(name, loc=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(o); o.location = loc; o.parent = parent; return o
def tris(): return sum(len(p.vertices) - 2 for o in bpy.context.scene.objects if o.type == 'MESH' for p in o.data.polygons)
def export(path, normals=True):
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=True, export_materials='EXPORT', export_extras=True)
    print('exported', path, os.path.getsize(path) // 1024, 'KB', tris(), 'tris')
def studio(path, cam, look, res=(1000, 750), lens=50, samples=24, key=900):
    sc = bpy.context.scene; tmp = []
    def lt(loc, e, s, col=(1, 1, 1)):
        l = bpy.data.lights.new('L', 'AREA'); l.energy = e; l.size = s; l.color = col; o = bpy.data.objects.new('L', l); o.location = loc; sc.collection.objects.link(o)
        o.rotation_euler = (V(look) - V(loc)).to_track_quat('-Z', 'Y').to_euler(); tmp.append(o)
    k = (V(cam) - V(look)).length / 3
    lt(V(look) + V((3, -3, 4)) * k, key * k * k, 2 * k); lt(V(look) + V((-4, -2, 2)) * k, key * .35 * k * k, 3 * k, (.8, .88, 1)); lt(V(look) + V((0, 4, 3)) * k, key * .5 * k * k, 2 * k, (1, .9, .8))
    gm = mat('_g', (.18, .18, .19), .6); g = mesh('_g', [(-50, -50, 0), (50, -50, 0), (50, 50, 0), (-50, 50, 0)], [(0, 1, 2, 3)], gm); tmp.append(g)
    c = bpy.data.cameras.new('C'); c.lens = lens; co = bpy.data.objects.new('C', c); sc.collection.objects.link(co); co.location = cam
    co.rotation_euler = (V(look) - V(cam)).to_track_quat('-Z', 'Y').to_euler(); sc.camera = co; tmp.append(co)
    if not sc.world: sc.world = bpy.data.worlds.new('W')
    sc.world.use_nodes = True
    bg = next((n for n in sc.world.node_tree.nodes if n.type == 'BACKGROUND'), None)
    if bg: bg.inputs[0].default_value = (.35, .4, .5, 1); bg.inputs[1].default_value = .35
    sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True; sc.cycles.device = 'CPU'
    sc.render.resolution_x, sc.render.resolution_y = res; sc.render.filepath = path; sc.view_settings.view_transform = 'AgX'
    bpy.ops.render.render(write_still=True)
    for o in tmp: bpy.data.objects.remove(o)
