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
  const carpals = gltf.scene.getObjectByName("carpals");
  const f1j3 = gltf.scene.getObjectByName("finger1joint3"); // thumb tip
  const f3j3 = gltf.scene.getObjectByName("finger3joint3"); // middle tip
  const f5j3 = gltf.scene.getObjectByName("finger5joint3"); // pinky tip

  gltf.scene.updateMatrixWorld(true);
  const cPos = carpals.getWorldPosition(new THREE.Vector3());

  const vFingers = f3j3.getWorldPosition(new THREE.Vector3()).sub(cPos).normalize();
  const vThumb = f1j3.getWorldPosition(new THREE.Vector3()).sub(cPos).normalize();
  const vPinky = f5j3.getWorldPosition(new THREE.Vector3()).sub(cPos).normalize();

  console.log("Left Hand Raw Vectors:");
  console.log(
    "  Fingers:",
    vFingers.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "  Thumb  :",
    vThumb.toArray().map((v) => v.toFixed(3)),
  );
  console.log(
    "  Pinky  :",
    vPinky.toArray().map((v) => v.toFixed(3)),
  );
});
