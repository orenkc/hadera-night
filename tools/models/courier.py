"""Hired couriers: our own scooter and rider, welded into one light body for instancing. usage: courier.py models_dir out.glb [render.png]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
src, out = sys.argv[1:3]; reset()
for f in ('scooter', 'rider'): bpy.ops.import_scene.gltf(filepath=f'{src}/{f}.glb')
bpy.context.view_layer.update(); L = []
for o in list(bpy.context.scene.objects):
    if o.type != 'MESH': continue
    n, a = o.name, o.parent
    while a: n += ' ' + a.name; a = a.parent
    if 'windscreen' in n or 'legL_down' in n: continue
    me = o.data.copy(); me.transform(o.matrix_world); wheel = 'wf_m' in n or 'wr_m' in n; me.materials.clear()
    for m in o.data.materials:
        k = m.name.split('.')[0] + ('_w' if wheel else ''); me.materials.append(mat(k))
    L.append(bpy.data.objects.new('p', me))
for o in list(bpy.context.scene.objects): bpy.data.objects.remove(o)
for o in L: bpy.context.scene.collection.objects.link(o)
hi = join('courier_m', L); weld(hi, 3e-4)
def cut(name, n):
    o = hi.copy(); o.data = hi.data.copy(); o.name = name; o.data.name = name; bpy.context.scene.collection.objects.link(o); t = sum(len(p.vertices) - 2 for p in o.data.polygons); mod(o, 'DECIMATE', ratio=n / t); apply(o); o.data.shade_smooth(); return o
a, b = cut('courier_hi', 11000), cut('courier_lo', 3600); bpy.data.objects.remove(hi)
for o in (a, b):
    while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
print('materials', sorted(m.name for m in a.data.materials)); print(a.name, len(a.data.polygons), b.name, len(b.data.polygons))
if len(sys.argv) > 3: b.location.x = 1.6; studio(sys.argv[3], (3.2, -4.2, 1.8), (.7, 0, .8), (900, 560), 45, 8, 300); b.location.x = 0
export(out)
