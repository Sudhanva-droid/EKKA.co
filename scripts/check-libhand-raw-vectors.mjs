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
  const f1j3 = gltf.scene.getObjectByName("finger1joint3"); // thumb tip
  const f2j3 = gltf.scene.getObjectByName("finger2joint3"); // index tip
  const f3j3 = gltf.scene.getObjectByName("finger3joint3"); // middle tip
  const f5j3 = gltf.scene.getObjectByName("finger5joint3"); // pinky tip

  gltf.scene.updateMatrixWorld(true);

  console.log("Raw GLTF bone positions relative to carpals:");
  const cPos = carpals.getWorldPosition(new THREE.Vector3());
  [
    ["Thumb tip", f1j3],
    ["Index tip", f2j3],
    ["Middle tip", f3j3],
    ["Pinky tip", f5j3],
  ].forEach(([name, bone]) => {
    const rel = bone.getWorldPosition(new THREE.Vector3()).sub(cPos);
    console.log(
      `  ${name.padEnd(12)}: x=${rel.x.toFixed(3)}, y=${rel.y.toFixed(3)}, z=${rel.z.toFixed(3)}`,
    );
  });
});
