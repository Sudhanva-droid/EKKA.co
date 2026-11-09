import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

const buf = fs.readFileSync("public/assets/models/libhand/libhand_right.glb");
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(
  arrayBuf,
  "",
  (gltf) => {
    console.log("--- LibHand Right Model Inspection ---");
    let skinnedMesh = null;
    gltf.scene.traverse((obj) => {
      if (obj.isSkinnedMesh) skinnedMesh = obj;
    });

    if (!skinnedMesh) {
      console.error("ERROR: No SkinnedMesh found!");
      return;
    }

    console.log("SkinnedMesh name:", skinnedMesh.name);
    console.log("Vertices:", skinnedMesh.geometry.attributes.position.count);
    console.log(
      "Faces:",
      skinnedMesh.geometry.index ? skinnedMesh.geometry.index.count / 3 : "no index",
    );
    console.log("Has UVs:", !!skinnedMesh.geometry.attributes.uv);
    console.log("Has Normals:", !!skinnedMesh.geometry.attributes.normal);
    console.log("Material:", skinnedMesh.material.type, "Texture map:", !!skinnedMesh.material.map);

    const box = new THREE.Box3().setFromObject(gltf.scene);
    console.log("Bounding box min:", box.min);
    console.log("Bounding box max:", box.max);
    console.log("Size:", box.getSize(new THREE.Vector3()));

    console.log("\nSkeleton bones count:", skinnedMesh.skeleton.bones.length);
    skinnedMesh.skeleton.bones.forEach((b, i) => {
      console.log(
        `  [${i}] ${b.name} (pos: ${b.position.toArray().map((v) => v.toFixed(3))}, rot: ${b.rotation
          .toArray()
          .slice(0, 3)
          .map((v) => v.toFixed(3))})`,
      );
    });

    // Test finger flexion on Index (finger2)
    const f2j1 = gltf.scene.getObjectByName("finger2joint1");
    const f2j2 = gltf.scene.getObjectByName("finger2joint2");
    const f2j3 = gltf.scene.getObjectByName("finger2joint3");

    console.log("\nIndex finger joints found:", !!f2j1, !!f2j2, !!f2j3);
  },
  (err) => console.error(err),
);
