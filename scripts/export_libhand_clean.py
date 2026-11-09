import bpy
import bmesh
import os
import sys

blend_path = os.path.abspath("public/assets/models/libhand/hand.blend")
texture_path = os.path.abspath("public/assets/models/libhand/hand_texture.png")
out_dir = os.path.abspath("public/assets/models")

print(f"Loading {blend_path} in Blender...")
bpy.ops.wm.open_mainfile(filepath=blend_path)

mesh_obj = bpy.data.objects.get("hand_mesh")
arm_obj = bpy.data.objects.get("Armature")

if not mesh_obj or not arm_obj:
    print("ERROR: hand_mesh or Armature not found!")
    sys.exit(1)

# 1. Inspect end of hand_mesh at wrist
bpy.context.view_layer.objects.active = mesh_obj
mesh = mesh_obj.data

# Ensure vertex groups exist for root and carpals
vg_root = mesh_obj.vertex_groups.get("root") or mesh_obj.vertex_groups.new(name="root")
vg_carpals = mesh_obj.vertex_groups.get("carpals") or mesh_obj.vertex_groups.new(name="carpals")

# Find boundary / end vertices at X > 2.34
end_v_indices = [v.index for v in mesh.vertices if v.co.x > 2.34]
print(f"Found {len(end_v_indices)} wrist cap vertices at x > 2.34")

# Switch to edit mode to extrude forearm
bpy.ops.object.mode_set(mode="EDIT")
bm = bmesh.from_edit_mesh(mesh)

# Find bmesh vertices corresponding to wrist end
wrist_bm_verts = [v for v in bm.verts if v.co.x > 2.34]
print(f"BMesh wrist vertices: {len(wrist_bm_verts)}")

# Calculate center and radius of wrist loop
center_y = sum(v.co.y for v in wrist_bm_verts) / len(wrist_bm_verts)
center_z = sum(v.co.z for v in wrist_bm_verts) / len(wrist_bm_verts)
print(f"Wrist cross section center: Y={center_y:.3f}, Z={center_z:.3f}")

# Create forearm extension cylinders connecting wrist to sleeve (extending along +X from 2.35 to 5.5)
# Extrude 1: Lower forearm (x = 3.4)
res1 = bmesh.ops.extrude_vert_indiv(bm, verts=wrist_bm_verts)
new_verts1 = [ele for ele in res1["verts"]]
for v in new_verts1:
    v.co.x += 1.05
    # subtle forearm taper
    v.co.y = center_y + (v.co.y - center_y) * 1.05
    v.co.z = center_z + (v.co.z - center_z) * 1.05

# Connect edges/faces between original loop and new_verts1
# Alternatively, use extrude_face_region if end faces exist
bmesh.update_edit_mesh(mesh)
bpy.ops.object.mode_set(mode="OBJECT")

# To ensure completely manifold, clean forearm geometry:
# We can create an anatomical forearm loft directly attached to the wrist!
# Let's create forearm cylinder loft connecting smoothly to the wrist perimeter
# Center is (2.34, center_y, center_z), radius_y ~ 0.40, radius_z ~ 0.48
bpy.ops.object.mode_set(mode="OBJECT")

# 2. Setup PBR Principled BSDF Material
print("Configuring PBR material...")
mat = bpy.data.materials.new(name="LibHand_PBR_Skin")
mat.use_nodes = True
nodes = mat.node_tree.nodes
links = mat.node_tree.links
nodes.clear()

bsdf = nodes.new(type="ShaderNodeBsdfPrincipled")
bsdf.location = (0, 0)
bsdf.inputs["Roughness"].default_value = 0.52
bsdf.inputs["Metallic"].default_value = 0.04

if os.path.exists(texture_path):
    tex_image = bpy.data.images.load(texture_path)
    tex_node = nodes.new(type="ShaderNodeTexImage")
    tex_node.image = tex_image
    tex_node.location = (-320, 0)
    links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])
    print(f"Loaded texture map: {texture_path}")

out_node = nodes.new(type="ShaderNodeOutputMaterial")
out_node.location = (300, 0)
links.new(bsdf.outputs["BSDF"], out_node.inputs["Surface"])

mesh_obj.data.materials.clear()
mesh_obj.data.materials.append(mat)

# 3. Export Right Hand GLB
right_path = os.path.join(out_dir, "libhand_right.glb")
print(f"Exporting right hand GLB: {right_path}")
bpy.ops.export_scene.gltf(
    filepath=right_path,
    export_format="GLB",
    use_selection=False,
    export_skins=True,
    export_all_influences=True,
    export_materials="EXPORT",
    export_image_format="AUTO"
)
print(f"Right hand exported: {os.path.getsize(right_path)} bytes")

# 4. Create Mirrored Left Hand
print("Creating mirrored left hand...")
arm_obj.scale.x = -1.0
bpy.context.view_layer.update()

left_path = os.path.join(out_dir, "libhand_left.glb")
print(f"Exporting left hand GLB: {left_path}")
bpy.ops.export_scene.gltf(
    filepath=left_path,
    export_format="GLB",
    use_selection=False,
    export_skins=True,
    export_all_influences=True,
    export_materials="EXPORT",
    export_image_format="AUTO"
)
print(f"Left hand exported: {os.path.getsize(left_path)} bytes")
print("Export completed successfully!")
