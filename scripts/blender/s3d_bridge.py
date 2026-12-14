# ============================================================
# BLENDER BRIDGE, step 2 — rebuild each recorded S3D frame in Blender and render it with EEVEE.
#   blender -b -P scripts/blender/s3d_bridge.py -- <jobDir> [A-B] [--samples=24] [--out=bridge/render]
# Reads <job>/bridge/frames/*.json (+ geos/, texs/) written by scripts/s3d-bridge-server.mjs.
# three.js is Y-up, Blender Z-up: every world matrix is pre-multiplied by C (rotate +90° about X).
# The camera keeps its local axes (both look down local -Z with +Y up), so the same C works.
# Resumable: frames that already have a PNG are skipped (but their material changes still replay).
# Light units are matched to our three.js renders by the K_* constants (calibrated on stills).
# ============================================================
import bpy, json, os, sys, math, base64, array, time
from mathutils import Matrix, Vector

argv = sys.argv[sys.argv.index('--') + 1:]
JOB = argv[0]
opts = dict(a[2:].split('=', 1) for a in argv[1:] if a.startswith('--'))
rng = [a for a in argv[1:] if not a.startswith('--')]
B = os.path.join(JOB, opts.get('bridge', 'bridge'))
OUT = os.path.join(JOB, opts.get('out', 'bridge/render'))
os.makedirs(OUT, exist_ok=True)
FRAMES = sorted(int(f[:5]) for f in os.listdir(os.path.join(B, 'frames')) if f.endswith('.json'))
A, Z = (map(int, rng[0].split('-')) if rng else (FRAMES[0], FRAMES[-1]))

# ---- calibration (three.js units -> Blender) ----
K_SUN = float(opts.get('ksun', 1.0))      # directional intensity -> sun strength
K_POINT = float(opts.get('kpoint', 30.0))  # point candela -> watts
K_HEMI = float(opts.get('khemi', 0.5))     # hemisphere intensity -> world strength
K_ENV = float(opts.get('kenv', 0.6))       # environment intensity -> extra neutral world light
EXPO = float(opts.get('expo', 0.35))
K_GLOW = float(opts.get('kglow', 1.8))      # unlit glow materials (three: not tone mapped)        # extra stops on top of the recorded exposure

C = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))

def m3(e):  # three.js column-major 16 -> Blender Matrix (Z-up)
    return C @ Matrix(((e[0], e[4], e[8], e[12]), (e[1], e[5], e[9], e[13]), (e[2], e[6], e[10], e[14]), (e[3], e[7], e[11], e[15])))

def v3(p): return Vector((p[0], -p[2], p[1]))

# ---------- scene ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
r = sc.render
eng = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
r.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in eng else 'BLENDER_EEVEE'
r.resolution_x, r.resolution_y = 1080, 1920
r.resolution_percentage = int(opts.get('pct', 100))
r.film_transparent = False
ee = sc.eevee
for k, v in [('taa_render_samples', int(opts.get('samples', 24))), ('use_raytracing', True), ('use_shadows', True), ('shadow_ray_count', 2), ('fast_gi_method', 'GLOBAL_ILLUMINATION')]:
    try: setattr(ee, k, v)
    except Exception: pass
sc.view_settings.view_transform = opts.get('view', 'ACES 1.3')
try: sc.view_settings.look = opts.get('look', 'AgX - Base Contrast') if sc.view_settings.view_transform == 'AgX' else 'None'
except Exception: pass

# compositor: soft bloom
try:
    if opts.get('bloom', '1') == '0': raise RuntimeError('bloom disabled')
    tree = bpy.data.node_groups.new('comp', 'CompositorNodeTree'); sc.compositing_node_group = tree
    rl = tree.nodes.new('CompositorNodeRLayers'); gl = tree.nodes.new('CompositorNodeGlare'); go = tree.nodes.new('NodeGroupOutput')
    tree.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    for k, v in [('Type', 'Bloom'), ('Quality', 'High'), ('Threshold', 1.0), ('Strength', 0.45), ('Size', 0.55)]:
        if k in gl.inputs:
            try: gl.inputs[k].default_value = v
            except Exception: pass
    # # linear fog like three.js: mist pass (0 at fog.near, 1 at fog.far) mixes the image toward the fog colour
    bpy.context.view_layer.use_pass_mist = True
    FOGMIX = tree.nodes.new('CompositorNodeMixRGB') if hasattr(bpy.types, 'CompositorNodeMixRGB') else None
    if FOGMIX is None:
        FOGMIX = tree.nodes.new('ShaderNodeMix'); FOGMIX.data_type = 'RGBA'
        tree.links.new(rl.outputs['Mist'], FOGMIX.inputs['Factor']); tree.links.new(rl.outputs['Image'], FOGMIX.inputs[6])
        FOGCOL = FOGMIX.inputs[7]; tree.links.new(FOGMIX.outputs[2], gl.inputs['Image'])
    else:
        tree.links.new(rl.outputs['Mist'], FOGMIX.inputs[0]); tree.links.new(rl.outputs['Image'], FOGMIX.inputs[1])
        FOGCOL = FOGMIX.inputs[2]; tree.links.new(FOGMIX.outputs[0], gl.inputs['Image'])
    # # same finishing lift as our PostFX (sat 1.12, contrast 1.1)
    last = gl.outputs['Image']
    try:
        hs = tree.nodes.new('CompositorNodeHueSat')
        for k, v in [('Saturation', float(opts.get('sat', 1.15))), ('Value', 1.0), ('Hue', 0.5)]:
            if k in hs.inputs: hs.inputs[k].default_value = v
        tree.links.new(last, hs.inputs['Image']); last = hs.outputs['Image']
        bc = tree.nodes.new('CompositorNodeBrightContrast')
        if 'Contrast' in bc.inputs: bc.inputs['Contrast'].default_value = float(opts.get('contrast', 8))
        tree.links.new(last, bc.inputs['Image']); last = bc.outputs['Image']
    except Exception as e:
        print('grade skipped', e)
    tree.links.new(last, go.inputs[0])
except Exception as e:
    print('bloom off', e)

# camera
camd = bpy.data.cameras.new('cam'); camd.sensor_fit = 'VERTICAL'
cam = bpy.data.objects.new('cam', camd); sc.collection.objects.link(cam); sc.camera = cam

# world: camera sees the flat background colour; lighting comes from a sky/ground gradient (hemisphere) + neutral env
world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
wn, wl = world.node_tree.nodes, world.node_tree.links
wout = wn['World Output']; wbg = wn['Background']
lp = wn.new('ShaderNodeLightPath'); mixw = wn.new('ShaderNodeMixShader')
camBg = wn.new('ShaderNodeBackground')
# hemisphere: Z of the ray direction -> sky/ground mix
tc = wn.new('ShaderNodeTexCoord'); sep = wn.new('ShaderNodeSeparateXYZ'); mr = wn.new('ShaderNodeMapRange')
mr.inputs['From Min'].default_value = -1; mr.inputs['From Max'].default_value = 1
hmix = wn.new('ShaderNodeMix'); hmix.data_type = 'RGBA'
envAdd = wn.new('ShaderNodeMix'); envAdd.data_type = 'RGBA'; envAdd.blend_type = 'ADD'; envAdd.inputs['Factor'].default_value = 1
wl.new(tc.outputs['Generated'], sep.inputs[0]); wl.new(sep.outputs['Z'], mr.inputs['Value']); wl.new(mr.outputs['Result'], hmix.inputs['Factor'])
wl.new(hmix.outputs[2], envAdd.inputs[6]); wl.new(envAdd.outputs[2], wbg.inputs['Color'])
wl.new(lp.outputs['Is Camera Ray'], mixw.inputs['Fac']); wl.new(wbg.outputs[0], mixw.inputs[1]); wl.new(camBg.outputs[0], mixw.inputs[2])
wl.new(mixw.outputs[0], wout.inputs['Surface'])

FOGCOL = globals().get('FOGCOL')
def set_fog(d):
    f = d.get('fog'); ms = world.mist_settings
    if f and FOGCOL is not None:
        ms.start = f['near']; ms.depth = max(0.1, f['far'] - f['near']); ms.falloff = 'LINEAR'
        FOGCOL.default_value = (*f['color'], 1)
    else:
        ms.start = 1e5; ms.depth = 1.0

def set_world(d):
    hemi = [l for l in d['lights'] if l['type'] == 'HemisphereLight']
    bg = d.get('bg') or [0.5, 0.6, 0.7]
    camBg.inputs['Color'].default_value = (*bg, 1)
    if hemi:
        h = hemi[0]; k = h['i'] * K_HEMI
        hmix.inputs[6].default_value = (*[x * k for x in h['ground']], 1)
        hmix.inputs[7].default_value = (*[x * k for x in h['color']], 1)
    e = d.get('env', 1) * K_ENV
    envAdd.inputs[7].default_value = (e, e, e, 1)
    wbg.inputs['Strength'].default_value = 1.0
    sc.view_settings.exposure = math.log2(max(1e-3, d.get('exposure', 1))) + EXPO

# ---------- geometry ----------
GEO = {}
def geo(gid):
    if gid in GEO: return GEO[gid]
    g = json.load(open(os.path.join(B, 'geos', gid + '.json')))
    pos = array.array('f', base64.b64decode(g['pos']))
    nv = len(pos) // 3
    idx = array.array('I', base64.b64decode(g['idx'])) if g['idx'] else array.array('I', range(nv))
    nt = len(idx) // 3
    me = bpy.data.meshes.new(gid)
    me.vertices.add(nv); me.vertices.foreach_set('co', pos)
    me.loops.add(len(idx)); me.loops.foreach_set('vertex_index', idx)
    me.polygons.add(nt); me.polygons.foreach_set('loop_start', array.array('i', range(0, len(idx), 3)))
    me.update(calc_edges=True)
    if g['uv']:
        uv = array.array('f', base64.b64decode(g['uv']))
        lay = me.uv_layers.new(name='UV')
        per_loop = array.array('f', [0.0]) * (len(idx) * 2)
        for i, vi in enumerate(idx):
            per_loop[2 * i] = uv[2 * vi]; per_loop[2 * i + 1] = uv[2 * vi + 1]
        lay.data.foreach_set('uv', per_loop)
    me.polygons.foreach_set('use_smooth', [True] * nt)
    if g['nor']:
        nor = array.array('f', base64.b64decode(g['nor']))
        try: me.normals_split_custom_set_from_vertices([(nor[3 * i], nor[3 * i + 1], nor[3 * i + 2]) for i in range(nv)])
        except Exception as e: print('normals', gid, e)
    # material slot per group (multi-material geometry)
    groups = g.get('groups') or []
    if groups:
        mi = array.array('i', [0]) * nt
        for start, count, m in groups:
            for t in range(start // 3, min(nt, (start + count) // 3)): mi[t] = m
        me.polygons.foreach_set('material_index', mi)
    nslots = max([q[2] for q in groups], default=0) + 1
    for _ in range(nslots): me.materials.append(None)
    GEO[gid] = (me, nslots)
    return GEO[gid]

# ---------- textures ----------
IMG = {}
def img(tid, srgb):
    if tid in IMG: return IMG[tid]
    p = os.path.join(B, 'texs', tid + '.png')
    if not os.path.exists(p): return None
    im = bpy.data.images.load(p); im.colorspace_settings.name = 'sRGB' if srgb else 'Non-Color'
    im.alpha_mode = 'STRAIGHT'
    IMG[tid] = im
    return im

# ---------- materials ----------
MAT = {}       # id -> bpy material
MDESC = {}     # id -> last desc applied

def tex_node(n, l, t):
    im = img(t['id'], t['srgb'])
    if im is None: return None
    uvn = n.new('ShaderNodeUVMap'); mp = n.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (t['repeat'][0], t['repeat'][1], 1)
    mp.inputs['Location'].default_value = (t['offset'][0], t['offset'][1], 0)
    l.new(uvn.outputs['UV'], mp.inputs['Vector']); src = mp.outputs['Vector']
    if not t['flipY']:
        fl = n.new('ShaderNodeMapping'); fl.inputs['Scale'].default_value = (1, -1, 1); fl.inputs['Location'].default_value = (0, 1, 0)
        l.new(src, fl.inputs['Vector']); src = fl.outputs['Vector']
    tn = n.new('ShaderNodeTexImage'); tn.image = im; tn.interpolation = 'Cubic'
    tn.extension = 'REPEAT' if t['wrap'] else 'EXTEND'
    l.new(src, tn.inputs['Vector'])
    return tn

def build_mat(mid, d):
    m = MAT.get(mid)
    if m is None:
        m = bpy.data.materials.new(mid[:50]); m.use_nodes = True; MAT[mid] = m
    nt = m.node_tree; n, l = nt.nodes, nt.links
    n.clear()
    out = n.new('ShaderNodeOutputMaterial')
    color = d.get('color') or [1, 1, 1]
    opacity = d.get('opacity', 1)
    m.use_backface_culling = d.get('side', 0) == 0
    transparent = d.get('transparent') or d.get('alphaTest', 0) > 0 or opacity < 1
    # # soft see-through (glass, steam, fades) = BLENDED: smooth, no grain; hard cut-outs (hero, alphaTest) stay DITHERED
    try: m.surface_render_method = 'BLENDED' if (transparent and not d.get('alphaTest', 0) > 0) else 'DITHERED'
    except Exception: pass
    if d['kind'] == 'basic':
        em = n.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = K_GLOW
        col_out = None
        if d.get('map'):
            tn = tex_node(n, l, d['map'])
            if tn:
                mul = n.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs['Factor'].default_value = 1
                mul.inputs[6].default_value = (*color, 1); l.new(tn.outputs['Color'], mul.inputs[7]); col_out = mul.outputs[2]
                alpha = tn.outputs['Alpha']
        if col_out: l.new(col_out, em.inputs['Color'])
        else: em.inputs['Color'].default_value = (*color, 1); alpha = None
        shader = em.outputs[0]
        if transparent or d.get('additive'):
            tr = n.new('ShaderNodeBsdfTransparent'); mx = n.new('ShaderNodeMixShader')
            fac = n.new('ShaderNodeMath'); fac.operation = 'MULTIPLY'; fac.inputs[1].default_value = opacity
            if alpha is not None: l.new(alpha, fac.inputs[0])
            else: fac.inputs[0].default_value = 1
            if d.get('additive'):
                add = n.new('ShaderNodeAddShader'); emk = n.new('ShaderNodeMath'); emk.operation = 'MULTIPLY'
                l.new(fac.outputs[0], emk.inputs[0]); emk.inputs[1].default_value = 1
                em.inputs['Strength'].default_value = 1
                l.new(fac.outputs[0], em.inputs['Strength'])
                l.new(tr.outputs[0], add.inputs[0]); l.new(em.outputs[0], add.inputs[1]); shader = add.outputs[0]
            else:
                l.new(fac.outputs[0], mx.inputs['Fac']); l.new(tr.outputs[0], mx.inputs[1]); l.new(em.outputs[0], mx.inputs[2]); shader = mx.outputs[0]
        l.new(shader, out.inputs['Surface'])
        return m
    b = n.new('ShaderNodeBsdfPrincipled')
    b.inputs['Roughness'].default_value = d.get('rough') if d.get('rough') is not None else 0.7
    b.inputs['Metallic'].default_value = d.get('metal') or 0
    alpha = None
    if d.get('map'):
        tn = tex_node(n, l, d['map'])
        if tn:
            mul = n.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs['Factor'].default_value = 1
            mul.inputs[6].default_value = (*color, 1); l.new(tn.outputs['Color'], mul.inputs[7]); l.new(mul.outputs[2], b.inputs['Base Color'])
            alpha = tn.outputs['Alpha']
    else:
        b.inputs['Base Color'].default_value = (*color, 1)
    if d.get('roughMap'):
        tn = tex_node(n, l, d['roughMap'])
        if tn:
            sp = n.new('ShaderNodeSeparateColor'); mu = n.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'
            mu.inputs[1].default_value = b.inputs['Roughness'].default_value
            l.new(tn.outputs['Color'], sp.inputs[0]); l.new(sp.outputs[1], mu.inputs[0]); l.new(mu.outputs[0], b.inputs['Roughness'])
    if d.get('bump'):
        tn = tex_node(n, l, d['bump'])
        if tn:
            bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = min(1.0, 0.35 * (d.get('bumpScale') or 1))
            bp.inputs['Distance'].default_value = 0.01
            l.new(tn.outputs['Color'], bp.inputs['Height']); l.new(bp.outputs['Normal'], b.inputs['Normal'])
    if d.get('normalMap'):
        tn = tex_node(n, l, d['normalMap'])
        if tn:
            nm = n.new('ShaderNodeNormalMap'); l.new(tn.outputs['Color'], nm.inputs['Color']); l.new(nm.outputs['Normal'], b.inputs['Normal'])
    emc = d.get('emissive') or [0, 0, 0]; ei = d.get('ei') or 0
    if max(emc) * ei > 0:
        if d.get('emissiveMap'):
            tn = tex_node(n, l, d['emissiveMap'])
            if tn:
                mul = n.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs['Factor'].default_value = 1
                mul.inputs[6].default_value = (*emc, 1); l.new(tn.outputs['Color'], mul.inputs[7]); l.new(mul.outputs[2], b.inputs['Emission Color'])
        else:
            b.inputs['Emission Color'].default_value = (*emc, 1)
        b.inputs['Emission Strength'].default_value = ei
    # alpha: picture alpha (cut-outs) x opacity
    if transparent:
        if alpha is not None:
            if d.get('alphaTest', 0) > 0:
                # # hard cut like three's alphaTest
                gt = n.new('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = d['alphaTest']
                l.new(alpha, gt.inputs[0]); alpha = gt.outputs[0]
            mu = n.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = opacity
            l.new(alpha, mu.inputs[0]); l.new(mu.outputs[0], b.inputs['Alpha'])
        else:
            b.inputs['Alpha'].default_value = opacity
        # # see-through glass (our jars are transparent std mats with low opacity): keep it as alpha, it reads right
    l.new(b.outputs[0], out.inputs['Surface'])
    return m

# ---------- objects ----------
OBJ = {}
SHOWN = set()
col = sc.collection

def obj_for(rec):
    o = OBJ.get(rec['id'])
    if o is None:
        me, nslots = geo(rec['g'])
        o = bpy.data.objects.new(rec['id'][:50], me); col.objects.link(o); OBJ[rec['id']] = o
        for s in o.material_slots: s.link = 'OBJECT'
        o.visible_shadow = bool(rec.get('sh', True))
    return o

# ---------- lights ----------
LIG = {}
def set_lights(ls):
    seen = set()
    for L in ls:
        t = L['type']
        if t in ('HemisphereLight', 'AmbientLight'): continue
        seen.add(L['id'])
        o = LIG.get(L['id'])
        kind = {'DirectionalLight': 'SUN', 'PointLight': 'POINT', 'SpotLight': 'SPOT'}.get(t)
        if not kind: continue
        if o is None:
            ld = bpy.data.lights.new(L['id'][:40], kind); o = bpy.data.objects.new(L['id'][:40], ld); col.objects.link(o); LIG[L['id']] = o
        ld = o.data; ld.color = L['color']
        o.location = v3(L['pos'])
        if kind == 'SUN':
            ld.energy = L['i'] * K_SUN; ld.angle = math.radians(2.5)
            d = (v3(L['target'] or [0, 0, 0]) - o.location)
            o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        elif kind == 'POINT':
            ld.energy = L['i'] * K_POINT; ld.shadow_soft_size = 0.08
        else:
            ld.energy = L['i'] * K_POINT; ld.spot_size = 2 * (L['angle'] or 0.6); ld.spot_blend = L['penumbra'] or 0.3
            d = (v3(L['target'] or [0, 0, 0]) - o.location); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        ld.use_shadow = bool(L.get('shadow', True)) or kind != 'SUN'
        o.hide_render = False
    for k, o in LIG.items():
        if k not in seen: o.hide_render = True

# ---------- frame loop ----------
def apply(d, render):
    for mid, desc in d['mats'].items():
        MDESC[mid] = desc
        if render or mid in MAT: build_mat(mid, desc)
    if not render: return
    now = set()
    for rec in d['objs']:
        o = obj_for(rec)
        o.matrix_world = m3(rec['M'])
        # # three.js: one material (not an array) covers every face group; Blender needs it in every slot
        ms = rec['m'] if len(rec['m']) > 1 else rec['m'] * len(o.material_slots)
        for i, mid in enumerate(ms):
            if i < len(o.material_slots):
                if mid not in MAT and mid in MDESC: build_mat(mid, MDESC[mid])
                if mid in MAT and o.material_slots[i].material is not MAT[mid]: o.material_slots[i].material = MAT[mid]
        if o.hide_render: o.hide_render = False
        now.add(rec['id'])
    for k in SHOWN - now:
        if k in OBJ: OBJ[k].hide_render = True
    SHOWN.clear(); SHOWN.update(now)
    c = d['cam']
    cam.matrix_world = m3(c['M']); camd.angle_y = math.radians(c['fov']); camd.clip_start = c['near']; camd.clip_end = c['far']
    p = d.get('post') or {}
    mb = p.get('maxBlur', 0) or 0
    if mb > 0.5 and p.get('look'):
        camd.dof.use_dof = True
        camd.dof.focus_distance = (v3(p['look']) - cam.matrix_world.translation).length
        camd.dof.aperture_fstop = max(1.4, 8.0 / mb)
    else:
        camd.dof.use_dof = False
    set_lights(d['lights']); set_world(d); set_fog(d)

t0 = time.time(); done = 0
for f in FRAMES:
    if f > Z: break
    d = json.load(open(os.path.join(B, 'frames', f'{f:05d}.json')))
    target = os.path.join(OUT, f'{f:05d}.png')
    want = A <= f <= Z and not os.path.exists(target)
    apply(d, want)
    if not want: continue
    r.filepath = target
    bpy.ops.render.render(write_still=True)
    done += 1
    # free hero pictures that are no longer used (they change every frame)
    for k in [k for k, im in IMG.items() if im.users == 0]:
        bpy.data.images.remove(IMG.pop(k))
    if done % 10 == 0 or f == Z:
        print(f'RENDERED {f} ({done} frames, {(time.time() - t0) / done:.1f}s/frame)', flush=True)
print(f'RESULT_JSON: {{"ok": true, "rendered": {done}}}', flush=True)
