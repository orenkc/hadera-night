"""Thin out over-dense smooth surfaces of a finished GLB, keeping names, hierarchy and materials. usage: slim.py in.glb out.glb ratio [name substring to match]"""
import sys, bpy, math
src, dst, ratio = sys.argv[1], sys.argv[2], float(sys.argv[3]); only = sys.argv[4] if len(sys.argv) > 4 else ''
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src, merge_vertices=True)
a = b = 0
for o in bpy.context.scene.objects:
    if o.type != 'MESH': continue
    n = len(o.data.polygons); a += n
    if n > 1500 and only in o.name:
        m = o.modifiers.new('d', 'DECIMATE'); m.ratio = ratio; m.use_collapse_triangulate = True; w = o.modifiers.new('w', 'WEIGHTED_NORMAL'); w.keep_sharp = True
        dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me
    b += len(o.data.polygons)
bpy.ops.export_scene.gltf(filepath=dst, export_format='GLB', export_yup=True, export_apply=False, export_animations=False); print('slim', src, a, '->', b)
