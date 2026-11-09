import bpy
import os
import sys

blend_path = os.path.abspath("public/assets/models/libhand/hand.blend")
texture_path = os.path.abspath("public/assets/models/libhand/hand_texture.png")
out_dir = os.path.abspath("public/assets/models/libhand")

print(f"Loading {blend_path}...")
bpy.ops.wm.open_mainfile(filepath=blend_path)

print("\n--- Objects in Blend File ---")
armature_obj = None
mesh_obj = None

for obj in bpy.data.objects:
    print(f"Object: {obj.name}, Type: {obj.type}")
    if obj.type == "ARMATURE":
        armature_obj = obj
    elif obj.type == "MESH":
        mesh_obj = obj

if not mesh_obj:
    print("ERROR: No mesh object found in hand.blend!")
    sys.exit(1)

print(f"Mesh: {mesh_obj.name}, Vertices: {len(mesh_obj.data.vertices)}, Polygons: {len(mesh_obj.data.polygons)}")

# Check armature and bones
if armature_obj:
    print(f"\nArmature: {armature_obj.name}, Bones ({len(armature_obj.data.bones)}):")
    for bone in armature_obj.data.bones:
        parent_name = bone.parent.name if bone.parent else "None"
        print(f"  {bone.name} -> Parent: {parent_name}")

# Set up clean modern Principled BSDF material with hand_texture.png
print("\nSetting up modern PBR material for GLTF...")
mat = bpy.data.materials.new(name="LibHand_Skin")
mat.use_nodes = True
nodes = mat.node_tree.nodes
links = mat.node_tree.links
nodes.clear()

# Create Principled BSDF
bsdf = nodes.new(type="ShaderNodeBsdfPrincipled")
bsdf.location = (0, 0)
bsdf.inputs["Roughness"].default_value = 0.55

# Texture Node
if os.path.exists(texture_path):
    tex_image = bpy.data.images.load(texture_path)
    tex_node = nodes.new(type="ShaderNodeTexImage")
    tex_node.image = tex_image
    tex_node.location = (-300, 0)
    links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])
    print(f"Connected texture: {texture_path}")

# Material Output
output_node = nodes.new(type="ShaderNodeOutputMaterial")
output_node.location = (300, 0)
links.new(bsdf.outputs["BSDF"], output_node.inputs["Surface"])

# Assign material to mesh
mesh_obj.data.materials.clear()
mesh_obj.data.materials.append(mat)

# Export Right Hand (default)
right_glb_path = os.path.join(out_dir, "libhand_right.glb")
print(f"\nExporting right hand GLB: {right_glb_path}")
bpy.ops.export_scene.gltf(
    filepath=right_glb_path,
    export_format="GLB",
    use_selection=False,
    export_skins=True,
    export_all_influences=True,
    export_materials="EXPORT",
    export_image_format="AUTO"
)
print(f"Right hand exported successfully: {os.path.getsize(right_glb_path)} bytes")

# Create mirrored Left Hand
# Scale mesh and armature along X by -1
print("\nCreating mirrored left hand...")
if armature_obj:
    armature_obj.scale.x = -1.0
elif mesh_obj:
    mesh_obj.scale.x = -1.0

left_glb_path = os.path.join(out_dir, "libhand_left.glb")
print(f"Exporting left hand GLB: {left_glb_path}")
bpy.ops.export_scene.gltf(
    filepath=left_glb_path,
    export_format="GLB",
    use_selection=False,
    export_skins=True,
    export_all_influences=True,
    export_materials="EXPORT",
    export_image_format="AUTO"
)
print(f"Left hand exported successfully: {os.path.getsize(left_glb_path)} bytes")
print("\nAll LibHand GLB exports completed cleanly!")
