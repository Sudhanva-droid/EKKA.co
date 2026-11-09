import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

const buf = fs.readFileSync("public/assets/models/libhand/libhand_left.glb");
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(arrayBuf, "", (gltf) => {
  const rootObj = gltf.scene;
  const carpals = gltf.scene.getObjectByName("carpals");
  const f3j3 = gltf.scene.getObjectByName("finger3joint3");

  gltf.scene.updateMatrixWorld(true);
  const wristWorld = carpals.getWorldPosition(new THREE.Vector3());

  const pivotGroup = new THREE.Group();
  const innerGroup = new THREE.Group();
  pivotGroup.add(innerGroup);
  innerGroup.add(rootObj);

  rootObj.position.sub(wristWorld);
  pivotGroup.scale.setScalar(0.052);

  // For mirrored left hand:
  innerGroup.rotation.set(0, -Math.PI / 2, Math.PI);

  pivotGroup.updateMatrixWorld(true);

  const wPos = carpals.getWorldPosition(new THREE.Vector3());
  const tipPos = f3j3.getWorldPosition(new THREE.Vector3());
  const fwd = new THREE.Vector3().subVectors(tipPos, wPos).normalize();

  console.log(
    "Left wrist pos in world:",
    wPos.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "Left tip pos in world:",
    tipPos.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "Left forward direction of fingers:",
    fwd.toArray().map((v) => v.toFixed(3)),
  );
});
