import bpy
import os
import sys

blend_path = os.path.abspath("public/assets/models/libhand/hand.blend")
texture_path = os.path.abspath("public/assets/models/libhand/hand_texture.png")
out_dir = os.path.abspath("public/assets/models")
out_libhand_dir = os.path.abspath("public/assets/models/libhand")

print(f"Loading {blend_path} in Blender...")
bpy.ops.wm.open_mainfile(filepath=blend_path)

mesh_obj = bpy.data.objects.get("hand_mesh")
arm_obj = bpy.data.objects.get("Armature")

if not mesh_obj or not arm_obj:
    print("ERROR: hand_mesh or Armature not found!")
    sys.exit(1)

# Setup PBR Principled BSDF Material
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

# 1. Export Right Hand GLB (Normal unmirrored)
arm_obj.scale = (1.0, 1.0, 1.0)
mesh_obj.scale = (1.0, 1.0, 1.0)
bpy.context.view_layer.update()

right_path = os.path.join(out_dir, "libhand_right.glb")
right_libhand_path = os.path.join(out_libhand_dir, "libhand_right.glb")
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
bpy.ops.export_scene.gltf(
    filepath=right_libhand_path,
    export_format="GLB",
    use_selection=False,
    export_skins=True,
    export_all_influences=True,
    export_materials="EXPORT",
    export_image_format="AUTO"
)
print(f"Right hand exported: {os.path.getsize(right_path)} bytes")

# 2. Export Anatomical Left Hand GLB
# In LibHand coordinate system:
# X is length (wrist to fingers: wrist at +X, fingers at -X)
# Y is palm normal (palm at -Y, back of hand at +Y)
# Z is medial-lateral (thumb at -Z, pinky at +Z)
# Therefore, mirroring along Z creates the true symmetrical left hand:
# thumb moves to +Z, pinky moves to -Z, fingers remain at -X, palm remains at -Y!
print("Creating anatomically correct mirrored left hand (scale.y = -1.0 in Blender => scale.z in GLTF)...")
arm_obj.scale = (1.0, -1.0, 1.0)
bpy.context.view_layer.update()

left_path = os.path.join(out_dir, "libhand_left.glb")
left_libhand_path = os.path.join(out_libhand_dir, "libhand_left.glb")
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
bpy.ops.export_scene.gltf(
    filepath=left_libhand_path,
    export_format="GLB",
    use_selection=False,
    export_skins=True,
    export_all_influences=True,
    export_materials="EXPORT",
    export_image_format="AUTO"
)
print(f"Left hand exported: {os.path.getsize(left_path)} bytes")
print("Re-export completed successfully!")
