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
  const f1j3 = gltf.scene.getObjectByName("finger1joint3");
  const f3j3 = gltf.scene.getObjectByName("finger3joint3");

  gltf.scene.updateMatrixWorld(true);
  const wristOffset = carpals.getWorldPosition(new THREE.Vector3());

  // Right hand resulted in:
  // Thumb: x = +0.208, y = 0.665, z = 1.818
  // Mid  : x = +0.175, y = 0.664, z = 1.757
  // So Left hand target should be EXACTLY mirrored across X = 0:
  // Thumb: x = -0.208, y = 0.665, z = 1.818
  // Mid  : x = -0.175, y = 0.664, z = 1.757

  const targetThumb = new THREE.Vector3(-0.208, 0.665, 1.818);
  const targetMid = new THREE.Vector3(-0.175, 0.664, 1.757);

  let best = null;
  let minLoss = Infinity;

  const leftWristPos = new THREE.Vector3(-0.24, 0.44, 1.89);
  const leftWristRot = new THREE.Euler(-0.22, 0.05, -0.05);

  const pivotGroup = new THREE.Group();
  const orientGroup = new THREE.Group();
  pivotGroup.add(orientGroup);
  orientGroup.add(gltf.scene);
  gltf.scene.position.sub(wristOffset);
  pivotGroup.scale.setScalar(0.065);
  pivotGroup.position.copy(leftWristPos);
  pivotGroup.rotation.copy(leftWristRot);

  // Coarse grid search
  for (let rx = -Math.PI; rx <= Math.PI; rx += 0.12) {
    for (let ry = -Math.PI; ry <= Math.PI; ry += 0.12) {
      for (let rz = -Math.PI; rz <= Math.PI; rz += 0.12) {
        orientGroup.rotation.set(rx, ry, rz);
        pivotGroup.updateMatrixWorld(true);

        const pThumb = f1j3.getWorldPosition(new THREE.Vector3());
        const pMid = f3j3.getWorldPosition(new THREE.Vector3());

        const loss = pThumb.distanceTo(targetThumb) + pMid.distanceTo(targetMid);
        if (loss < minLoss) {
          minLoss = loss;
          best = { rx, ry, rz, pThumb: pThumb.clone(), pMid: pMid.clone(), loss };
        }
      }
    }
  }

  // Fine search around best
  const b = best;
  minLoss = Infinity;
  for (let rx = b.rx - 0.15; rx <= b.rx + 0.15; rx += 0.015) {
    for (let ry = b.ry - 0.15; ry <= b.ry + 0.15; ry += 0.015) {
      for (let rz = b.rz - 0.15; rz <= b.rz + 0.15; rz += 0.015) {
        orientGroup.rotation.set(rx, ry, rz);
        pivotGroup.updateMatrixWorld(true);

        const pThumb = f1j3.getWorldPosition(new THREE.Vector3());
        const pMid = f3j3.getWorldPosition(new THREE.Vector3());

        const loss = pThumb.distanceTo(targetThumb) + pMid.distanceTo(targetMid);
        if (loss < minLoss) {
          minLoss = loss;
          best = { rx, ry, rz, pThumb: pThumb.clone(), pMid: pMid.clone(), loss };
        }
      }
    }
  }

  console.log("Optimal Left Hand Angles:", {
    rx: best.rx.toFixed(4),
    ry: best.ry.toFixed(4),
    rz: best.rz.toFixed(4),
    thumb: best.pThumb.toArray().map((v) => v.toFixed(3)),
    mid: best.pMid.toArray().map((v) => v.toFixed(3)),
    loss: best.loss.toFixed(4),
  });
});
