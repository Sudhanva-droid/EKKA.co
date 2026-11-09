import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

const width = 1440;
const height = 900;
const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
camera.position.set(0, 1.25, 3.15);
camera.lookAt(0, 0.65, 1.88);
camera.updateMatrixWorld(true);

function toScreen(v) {
  const p = v.clone().project(camera);
  return {
    x: Math.round(((p.x + 1) * width) / 2),
    y: Math.round(((-p.y + 1) * height) / 2),
    z: Number(p.z.toFixed(4)),
    worldZ: Number(v.z.toFixed(4)),
  };
}

async function testClearance() {
  const loader = new GLTFLoader();

  const loadRig = (filename, isRight, orientEuler, wristPos, wristRot) => {
    return new Promise((resolve) => {
      const buf = fs.readFileSync(`public/assets/models/libhand/${filename}`);
      const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

      loader.parse(arrayBuf, "", (gltf) => {
        const carpals = gltf.scene.getObjectByName("carpals");
        gltf.scene.updateMatrixWorld(true);
        const wristOffset = carpals.getWorldPosition(new THREE.Vector3());

        const pivotGroup = new THREE.Group();
        const orientGroup = new THREE.Group();
        pivotGroup.add(orientGroup);
        orientGroup.add(gltf.scene);
        gltf.scene.position.sub(wristOffset);

        pivotGroup.scale.setScalar(0.065);
        orientGroup.rotation.copy(orientEuler);
        pivotGroup.rotation.copy(wristRot);
        pivotGroup.position.copy(wristPos);
        pivotGroup.updateMatrixWorld(true);

        const f1j3 = gltf.scene.getObjectByName("finger1joint3");
        const f1j2 = gltf.scene.getObjectByName("finger1joint2");
        const f2j3 = gltf.scene.getObjectByName("finger2joint3");
        const f3j3 = gltf.scene.getObjectByName("finger3joint3");

        resolve({
          name: filename,
          isRight,
          wrist: toScreen(wristPos),
          thumbTip: toScreen(f1j3.getWorldPosition(new THREE.Vector3())),
          thumbJoint: toScreen(f1j2.getWorldPosition(new THREE.Vector3())),
          indexTip: toScreen(f2j3.getWorldPosition(new THREE.Vector3())),
          midTip: toScreen(f3j3.getWorldPosition(new THREE.Vector3())),
          worldThumbTip: f1j3.getWorldPosition(new THREE.Vector3()),
          worldMidTip: f3j3.getWorldPosition(new THREE.Vector3()),
        });
      });
    });
  };

  // 3D Card bounds:
  // Card center: (0, 0.64, 1.82). Width = 0.50 (X: -0.25 to +0.25).
  // Front face Z at Y=0.64 is 1.82.
  // Tilt is -0.28 rad facing camera.
  // Screen bounds of card: X ~ 555 to 885.

  // Test positioning wrist slightly more outward and forward:
  // Right Wrist: (0.265, 0.46, 1.91)
  // Left Wrist : (-0.265, 0.46, 1.91)
  const rightWristPos = new THREE.Vector3(0.265, 0.46, 1.91);
  const leftWristPos = new THREE.Vector3(-0.265, 0.46, 1.91);

  // Orientations:
  const rightOrient = new THREE.Euler(2.75, -0.35, 1.12);
  const leftOrient = new THREE.Euler(2.78, 0.25, -1.18);

  const rightWristRot = new THREE.Euler(-0.22, -0.08, 0.06);
  const leftWristRot = new THREE.Euler(-0.22, 0.08, -0.06);

  const right = await loadRig("libhand_right.glb", true, rightOrient, rightWristPos, rightWristRot);
  const left = await loadRig("libhand_left.glb", false, leftOrient, leftWristPos, leftWristRot);

  console.log("=== Right Hand Grip ===");
  console.log("  Wrist      :", right.wrist);
  console.log(
    "  Thumb Tip  :",
    right.thumbTip,
    "Z rel to card:",
    (right.worldThumbTip.z - 1.82).toFixed(3),
  );
  console.log("  Thumb Joint:", right.thumbJoint);
  console.log(
    "  Mid Tip    :",
    right.midTip,
    "Z rel to card:",
    (right.worldMidTip.z - 1.82).toFixed(3),
  );

  console.log("\n=== Left Hand Grip ===");
  console.log("  Wrist      :", left.wrist);
  console.log(
    "  Thumb Tip  :",
    left.thumbTip,
    "Z rel to card:",
    (left.worldThumbTip.z - 1.82).toFixed(3),
  );
  console.log("  Thumb Joint:", left.thumbJoint);
  console.log(
    "  Mid Tip    :",
    left.midTip,
    "Z rel to card:",
    (left.worldMidTip.z - 1.82).toFixed(3),
  );

  console.log("\nHTML Card proposed width: 270px (X: 585 to 855)");
  console.log(
    "Right thumb tip at X:",
    right.thumbTip.x,
    "(outside 855:",
    right.thumbTip.x > 855,
    ")",
  );
  console.log(
    "Left thumb tip at X :",
    left.thumbTip.x,
    "(outside 585:",
    left.thumbTip.x < 585,
    ")",
  );
}

testClearance();
