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
  const carpals = gltf.scene.getObjectByName("carpals");
  gltf.scene.updateMatrixWorld(true);
  const wristOffset = carpals.getWorldPosition(new THREE.Vector3());

  const pivotGroup = new THREE.Group();
  const orientGroup = new THREE.Group();
  pivotGroup.add(orientGroup);
  orientGroup.add(gltf.scene);
  gltf.scene.position.sub(wristOffset);
  pivotGroup.scale.setScalar(0.052);
  orientGroup.rotation.set(0, Math.PI / 2, Math.PI);

  // Position at rightWristRest (0.38, 0.16, 1.95)
  pivotGroup.position.set(0.38, 0.16, 1.95);
  pivotGroup.rotation.set(0.08, -0.15, 0.08);

  pivotGroup.updateMatrixWorld(true);

  const f3j3 = gltf.scene.getObjectByName("finger3joint3");
  const tipWorld = f3j3.getWorldPosition(new THREE.Vector3());

  console.log(
    "Rest wrist world pos:",
    pivotGroup.position.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "Rest middle tip world pos:",
    tipWorld.toArray().map((v) => v.toFixed(3)),
  );

  // Position at heldCard target (0.28, 0.62, 1.85)
  pivotGroup.position.set(0.28, 0.62, 1.85);
  pivotGroup.rotation.set(-0.28, -0.22, 0.18);
  pivotGroup.updateMatrixWorld(true);

  const presentTipWorld = f3j3.getWorldPosition(new THREE.Vector3());
  console.log(
    "Present wrist world pos:",
    pivotGroup.position.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "Present middle tip world pos:",
    presentTipWorld.toArray().map((v) => v.toFixed(3)),
  );
});
