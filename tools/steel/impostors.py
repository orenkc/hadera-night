# Renders Poly Haven CC0 plants to sprite atlases: 8 directions x 3 heights, colour + alpha and view-space normal.
# usage: python3 impostors.py <folder with .blend downloads> <out dir> <name>
import bpy, math, os, sys, numpy as np
from mathutils import Vector
SRC, OUT, NAME = sys.argv[1:4]
#        folder, object, frame px, pitches, yaws
SPEC = {
 'oak':   ('island_tree_01', 'island_tree_01_LOD1'), 'round': ('tree_small_02', 'tree_small_02_LOD1'), 'wide': ('island_tree_02', 'island_tree_02_LOD1'),
 'bush':  ('searsia_burchellii', 'searsia_burchellii_large_LOD1'), 'fir': ('fir_tree_01', 'fir_tree_01_a_LOD1'), 'fir2': ('fir_tree_01', 'fir_tree_01_b_LOD1'), 'umbra': ('island_tree_03', 'island_tree_03_LOD1'),
}
folder, name = SPEC[NAME]; PX = 256; PITCH = [22, 45, 68]; YAWS = 8
bpy.ops.wm.open_mainfile(filepath=f'{SRC}/{folder}/{folder}.blend')
ob = bpy.data.objects[name]
for o in list(bpy.data.objects):
    if o is not ob: bpy.data.objects.remove(o, do_unlink=True)
sc = bpy.context.scene
if ob.name not in sc.collection.objects: 
    for c in list(ob.users_collection): c.objects.unlink(ob)
    sc.collection.objects.link(ob)
ob.hide_render = False; ob.location = (0, 0, 0); ob.rotation_euler = (0, 0, 0)
co = np.empty(len(ob.data.vertices) * 3); ob.data.vertices.foreach_get('co', co); co = co.reshape(-1, 3); lo, hi = co.min(0), co.max(0); h = hi[2]
cx, cy = (lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2; r = np.sqrt(((co[:, :2] - [cx, cy]) ** 2).sum(1)).max(); ob.location = (-cx, -cy, 0)
half = max(math.hypot(r, h / 2), h / 2) * 1.02
sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.cycles.use_denoising = False; sc.cycles.device = 'CPU'; sc.cycles.transparent_max_bounces = 24
sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = PX; sc.render.resolution_percentage = 100; sc.render.threads_mode = 'FIXED'; sc.render.threads = 2
vl = sc.view_layers[0]; vl.use_pass_diffuse_color = True; vl.use_pass_normal = True; vl.use_pass_ambient_occlusion = True
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); cam.data.type = 'ORTHO'; cam.data.ortho_scale = half * 2; sc.camera = cam; cam.data.clip_end = 1000
tmp = f'{OUT}/_{NAME}.exr'; sc.render.image_settings.media_type = 'MULTI_LAYER_IMAGE' if hasattr(sc.render.image_settings, 'media_type') else None; sc.render.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; sc.render.image_settings.color_depth = '16'
import OpenEXR
H, W = PX * len(PITCH), PX * YAWS; col = np.zeros((H, W, 4), np.float32); nor = np.zeros((H, W, 3), np.float32); nor[:] = (.5, .5, 1)
for pi, p in enumerate(PITCH):
    for yi in range(YAWS):
        a, e = yi / YAWS * 2 * math.pi, math.radians(p); d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
        cam.location = Vector((0, 0, h / 2)) + d * 60; cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); sc.render.filepath = tmp; bpy.ops.render.render(write_still=True)
        f = OpenEXR.File(tmp, separate_channels=True).channels(); ch = {k.split('.', 1)[-1]: v.pixels for k, v in f.items()}
        al = ch['Combined.A']; get = lambda n, cs: np.stack([ch[f'{n}.{c}'] for c in cs], -1)
        c = get([k for k in ('Diffuse Color', 'DiffCol') if f'{k}.R' in ch][0], 'RGB'); ao = get([k for k in ('Ambient Occlusion', 'AO') if f'{k}.R' in ch][0], 'RGB')[..., 0]; n = get('Normal', 'XYZ')
        m = np.array(cam.rotation_euler.to_matrix()); nv = n @ m; A = np.maximum(al, 1e-3)[..., None]; ln = np.linalg.norm(nv, axis=-1, keepdims=True) + 1e-4; nv /= ln
        aoo = np.clip(ao / np.maximum(al, 1e-3), 0, 1); s = (slice(pi * PX, pi * PX + PX), slice(yi * PX, yi * PX + PX)); col[s] = np.concatenate([np.clip(c / A * (.35 + .65 * aoo[..., None]), 0, 1), al[..., None]], -1); nor[s] = np.where(al[..., None] > .02, nv * .5 + .5, (.5, .5, 1))
os.remove(tmp)
from PIL import Image
from scipy import ndimage
rgb, al = col[..., :3] ** (1 / 2.2), np.clip(col[..., 3], 0, 1)
def bleed(im): # spread colour outwards under the transparent pixels so mipmaps have no dark rim
    idx = ndimage.distance_transform_edt(al < .35, return_distances=False, return_indices=True); return im[idx[0], idx[1]]
c8 = (np.concatenate([bleed(rgb), al[..., None]], -1) * 255 + .5).astype('uint8'); n8 = (np.clip(bleed(nor), 0, 1) * 255 + .5).astype('uint8')
Image.fromarray(c8, 'RGBA').save(f'{OUT}/{NAME}_c.webp', quality=80, method=6, exact=True); Image.fromarray(n8, 'RGB').save(f'{OUT}/{NAME}_n.webp', quality=74, method=6)
open(f'{OUT}/{NAME}.txt', 'w').write(f'{h:.3f} {half:.3f} {r:.3f}')
print('DONE', NAME, 'height', round(h, 2), 'half', round(half, 2))
