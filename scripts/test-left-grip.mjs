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
  const f2j3 = gltf.scene.getObjectByName("finger2joint3"); // index tip
  const f3j3 = gltf.scene.getObjectByName("finger3joint3"); // middle tip
  const f5j3 = gltf.scene.getObjectByName("finger5joint3"); // pinky tip

  gltf.scene.updateMatrixWorld(true);
  const wristOffset = carpals.getWorldPosition(new THREE.Vector3());

  function evaluate(rx, ry, rz) {
    const pivotGroup = new THREE.Group();
    const orientGroup = new THREE.Group();
    pivotGroup.add(orientGroup);
    orientGroup.add(gltf.scene);
    gltf.scene.position.sub(wristOffset);

    pivotGroup.scale.setScalar(0.065);
    orientGroup.rotation.set(rx, ry, rz);
    pivotGroup.rotation.set(-0.25, 0.1, -0.05);
    pivotGroup.position.set(-0.24, 0.44, 1.9);
    pivotGroup.updateMatrixWorld(true);

    const cPos = carpals.getWorldPosition(new THREE.Vector3());
    const pThumb = f1j3.getWorldPosition(new THREE.Vector3());
    const pIndex = f2j3.getWorldPosition(new THREE.Vector3());
    const pMid = f3j3.getWorldPosition(new THREE.Vector3());

    return { cPos, pThumb, pIndex, pMid };
  }

  // Search a grid around mirrored angles
  let best = null;
  let bestDiff = 999;

  // Target for left hand:
  // Thumb tip: x ~ -0.20, y ~ 0.66, z ~ 1.82
  // Mid tip  : x ~ -0.17, y ~ 0.66, z ~ 1.76
  const targetThumb = new THREE.Vector3(-0.201, 0.663, 1.819);
  const targetMid = new THREE.Vector3(-0.166, 0.664, 1.757);

  for (let rx = -Math.PI; rx <= Math.PI; rx += 0.08) {
    for (let ry = -Math.PI; ry <= Math.PI; ry += 0.08) {
      for (let rz = -Math.PI; rz <= Math.PI; rz += 0.08) {
        const { pThumb, pMid } = evaluate(rx, ry, rz);
        const diff = pThumb.distanceTo(targetThumb) + pMid.distanceTo(targetMid);
        if (diff < bestDiff) {
          bestDiff = diff;
          best = { rx, ry, rz, pThumb, pMid, diff };
        }
      }
    }
  }

  console.log("Best Left Hand Orient:", best);
});
