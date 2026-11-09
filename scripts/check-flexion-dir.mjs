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
  const f2j3 = gltf.scene.getObjectByName("finger2joint3");
  const f2j1 = gltf.scene.getObjectByName("finger2joint1");
  const carpals = gltf.scene.getObjectByName("carpals");

  gltf.scene.updateMatrixWorld(true);
  const p0 = f2j3.getWorldPosition(new THREE.Vector3());
  const c0 = carpals.getWorldPosition(new THREE.Vector3());
  console.log("Rest index tip relative to carpals:", p0.clone().sub(c0));

  const baseQ = f2j1.quaternion.clone();

  // Test +0.6 rad local X
  f2j1.quaternion
    .copy(baseQ)
    .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.6));
  gltf.scene.updateMatrixWorld(true);
  const pPlus = f2j3.getWorldPosition(new THREE.Vector3());
  console.log("Tip movement with +0.6 local X:", pPlus.clone().sub(p0));

  // Test -0.6 rad local X
  f2j1.quaternion
    .copy(baseQ)
    .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -0.6));
  gltf.scene.updateMatrixWorld(true);
  const pMinus = f2j3.getWorldPosition(new THREE.Vector3());
  console.log("Tip movement with -0.6 local X:", pMinus.clone().sub(p0));

  // Recall palm direction is [-0.156, 0.987, -0.022] in raw space!
  // Wait! In raw space, palm is +Y!
  // Look:
  // pPlus diff: if Y increases, it moved toward palm!
  // If Y decreases, it moved toward back of hand!
});
