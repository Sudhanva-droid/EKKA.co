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

  gltf.scene.updateMatrixWorld(true);
  const cPos = carpals.getWorldPosition(new THREE.Vector3());

  // Test rotations for left hand
  // In right hand: rx = 2.7915, ry = -0.3227, rz = 1.1534
  // Let's test a grid of rotations around that to find where:
  // - Thumb is in front (+Z) of card (Z > 1.80)
  // - Index & Middle are behind (-Z) of card (Z < 1.80)
  // - Fingers point up (+Y > 0.6)
  // - Wrist is at (-0.24, 0.50, 1.83)

  let best = null;
  let bestScore = -999;

  for (let rx = -Math.PI; rx <= Math.PI; rx += 0.1) {
    for (let ry = -Math.PI; ry <= Math.PI; ry += 0.1) {
      for (let rz = -Math.PI; rz <= Math.PI; rz += 0.1) {
        const pivotGroup = new THREE.Group();
        const orientGroup = new THREE.Group();
        pivotGroup.add(orientGroup);
        orientGroup.add(gltf.scene);
        gltf.scene.position.sub(cPos);
        pivotGroup.scale.setScalar(0.065);
        orientGroup.rotation.set(rx, ry, rz);

        pivotGroup.position.set(-0.24, 0.5, 1.83);
        pivotGroup.updateMatrixWorld(true);

        const wThumb = f1j3.getWorldPosition(new THREE.Vector3());
        const wIndex = f2j3.getWorldPosition(new THREE.Vector3());
        const wMid = f3j3.getWorldPosition(new THREE.Vector3());

        // Criteria:
        // 1. Fingers point UP (wMid.y > 0.68)
        // 2. Thumb is in front of index/middle (wThumb.z > wMid.z + 0.03)
        // 3. Thumb is in front of card (wThumb.z >= 1.81)
        // 4. Middle is behind card (wMid.z <= 1.78)
        // 5. Thumb is inward towards card (wThumb.x > -0.24)
        if (
          wMid.y > 0.68 &&
          wThumb.z > wMid.z + 0.04 &&
          wThumb.z >= 1.8 &&
          wMid.z <= 1.78 &&
          wThumb.x > -0.24
        ) {
          const score = wThumb.z - 1.8 + (1.78 - wMid.z) + (wMid.y - 0.68) + (wThumb.x + 0.24);
          if (score > bestScore) {
            bestScore = score;
            best = {
              rx,
              ry,
              rz,
              thumb: wThumb.toArray().map((v) => v.toFixed(3)),
              index: wIndex.toArray().map((v) => v.toFixed(3)),
              mid: wMid.toArray().map((v) => v.toFixed(3)),
              score,
            };
          }
        }
      }
    }
  }

  console.log("Best Left Hand Angles:", best);
});
