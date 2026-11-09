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
  const rootObj = gltf.scene;
  const carpals = gltf.scene.getObjectByName("carpals");

  gltf.scene.updateMatrixWorld(true);
  const wristWorld = carpals.getWorldPosition(new THREE.Vector3());
  console.log("Original wrist position in model space:", wristWorld);

  // Wrap in pivot group
  const pivotGroup = new THREE.Group();
  pivotGroup.add(rootObj);

  // Offset rootObj so carpals is at (0, 0, 0)
  rootObj.position.sub(wristWorld);

  pivotGroup.updateMatrixWorld(true);
  const newWristPos = carpals.getWorldPosition(new THREE.Vector3());
  console.log("Wrist position after centering in pivotGroup:", newWristPos);

  // Test scaling to 0.052 (~22cm)
  pivotGroup.scale.setScalar(0.052);
  pivotGroup.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(pivotGroup);
  console.log("Scaled hand bounding box size (meters):", box.getSize(new THREE.Vector3()));
});
