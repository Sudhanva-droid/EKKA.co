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
loader.parse(arrayBuf, "", (gltf) => {
  let skinnedMesh = null;
  gltf.scene.traverse((obj) => {
    if (obj.isSkinnedMesh) skinnedMesh = obj;
  });

  const pos = skinnedMesh.geometry.attributes.position;
  // Let's find vertices weighted to finger2joint3 (index distal phalanx)
  // Check max Y vs min Y of those vertices
  console.log("Total vertices:", pos.count);
  const carpals = gltf.scene.getObjectByName("carpals");
  gltf.scene.updateMatrixWorld(true);
  const cPos = carpals.getWorldPosition(new THREE.Vector3());

  // Bounding box of entire mesh:
  const box = new THREE.Box3().setFromObject(skinnedMesh);
  console.log("Mesh bounds in raw GLTF space:");
  console.log("  X:", box.min.x.toFixed(3), "to", box.max.x.toFixed(3));
  console.log("  Y:", box.min.y.toFixed(3), "to", box.max.y.toFixed(3));
  console.log("  Z:", box.min.z.toFixed(3), "to", box.max.z.toFixed(3));
});
