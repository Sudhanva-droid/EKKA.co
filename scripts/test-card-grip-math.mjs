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
  const wristOffset = carpals.getWorldPosition(new THREE.Vector3());

  function evaluate(name, orientEuler, groupEuler, groupPos) {
    const pivotGroup = new THREE.Group();
    const orientGroup = new THREE.Group();
    pivotGroup.add(orientGroup);
    orientGroup.add(gltf.scene);
    gltf.scene.position.sub(wristOffset);

    pivotGroup.scale.setScalar(0.065);
    orientGroup.rotation.copy(orientEuler);
    pivotGroup.rotation.copy(groupEuler);
    pivotGroup.position.copy(groupPos);
    pivotGroup.updateMatrixWorld(true);

    const cPos = carpals.getWorldPosition(new THREE.Vector3());
    const pThumb = f1j3.getWorldPosition(new THREE.Vector3());
    const pIndex = f2j3.getWorldPosition(new THREE.Vector3());
    const pMid = f3j3.getWorldPosition(new THREE.Vector3());
    const pPinky = f5j3.getWorldPosition(new THREE.Vector3());

    const fingersDir = pMid.clone().sub(cPos).normalize();
    const thumbRel = pThumb.clone().sub(cPos);

    console.log(`\n--- Test: ${name} ---`);
    console.log(`Wrist Pos: (${cPos.x.toFixed(3)}, ${cPos.y.toFixed(3)}, ${cPos.z.toFixed(3)})`);
    console.log(
      `Fingers Dir: (${fingersDir.x.toFixed(3)}, ${fingersDir.y.toFixed(3)}, ${fingersDir.z.toFixed(3)}) [Should be mostly +Y, slightly -X, slightly +Z]`,
    );
    console.log(
      `Thumb Tip: (${pThumb.x.toFixed(3)}, ${pThumb.y.toFixed(3)}, ${pThumb.z.toFixed(3)}) [Card front face is Z=1.82, X=0 to 0.25]`,
    );
    console.log(
      `Index Tip: (${pIndex.x.toFixed(3)}, ${pIndex.y.toFixed(3)}, ${pIndex.z.toFixed(3)}) [Should be behind card Z < 1.82]`,
    );
    console.log(
      `Mid Tip  : (${pMid.x.toFixed(3)}, ${pMid.y.toFixed(3)}, ${pMid.z.toFixed(3)}) [Should be behind card Z < 1.82]`,
    );
    console.log(
      `Pinky Tip: (${pPinky.x.toFixed(3)}, ${pPinky.y.toFixed(3)}, ${pPinky.z.toFixed(3)}) [Should be behind card Z < 1.82]`,
    );
  }

  // Card center is at (0, 0.64, 1.82). Right edge is at X = +0.25.
  // Lower right grip position: Wrist at (0.24, 0.44, 1.84)
  const groupPos = new THREE.Vector3(0.24, 0.44, 1.84);

  // We tested earlier: rx = 2.7915, ry = -0.3227, rz = 1.1534
  evaluate(
    "Orthonormal Grip 1",
    new THREE.Euler(2.7915, -0.3227, 1.1534),
    new THREE.Euler(-0.25, -0.1, 0.05),
    groupPos,
  );

  // Let's test slight variations:
  evaluate(
    "Variation A (more inward tilt)",
    new THREE.Euler(2.7, -0.4, 1.2),
    new THREE.Euler(-0.25, -0.15, 0.1),
    groupPos,
  );

  // Let's test Variation B (firm grip on edge):
  evaluate(
    "Variation B (firm edge grip)",
    new THREE.Euler(2.65, -0.35, 1.05),
    new THREE.Euler(-0.2, -0.2, 0.05),
    groupPos,
  );
});
