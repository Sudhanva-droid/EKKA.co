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

async function testBoth() {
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
        const f2j3 = gltf.scene.getObjectByName("finger2joint3");
        const f3j3 = gltf.scene.getObjectByName("finger3joint3");
        const f5j3 = gltf.scene.getObjectByName("finger5joint3");

        resolve({
          name: filename,
          isRight,
          wrist: toScreen(wristPos),
          thumb: toScreen(f1j3.getWorldPosition(new THREE.Vector3())),
          index: toScreen(f2j3.getWorldPosition(new THREE.Vector3())),
          mid: toScreen(f3j3.getWorldPosition(new THREE.Vector3())),
          pinky: toScreen(f5j3.getWorldPosition(new THREE.Vector3())),
          rawThumb: f1j3.getWorldPosition(new THREE.Vector3()),
          rawMid: f3j3.getWorldPosition(new THREE.Vector3()),
        });
      });
    });
  };

  // Card center is (0, 0.64, 1.82). Card width is 0.50 (X from -0.25 to +0.25).
  // Wrists placed comfortably at lower left and right borders of card:
  const rightWristPos = new THREE.Vector3(0.24, 0.44, 1.89);
  const leftWristPos = new THREE.Vector3(-0.24, 0.44, 1.89);

  const rightOrient = new THREE.Euler(2.7915, -0.3227, 1.1534);
  const leftOrient = new THREE.Euler(-0.6055, -0.2903, -1.1421);

  const rightWristRot = new THREE.Euler(-0.22, -0.05, 0.05);
  const leftWristRot = new THREE.Euler(-0.22, 0.05, -0.05);

  const right = await loadRig("libhand_right.glb", true, rightOrient, rightWristPos, rightWristRot);
  const left = await loadRig("libhand_left.glb", false, leftOrient, leftWristPos, leftWristRot);

  console.log("=== Right Hand Grip on Card (1440x900 screen) ===");
  console.log("  Wrist :", right.wrist);
  console.log(
    "  Thumb :",
    right.thumb,
    "rel Z to card (1.82):",
    (right.rawThumb.z - 1.82).toFixed(3),
  );
  console.log("  Middle:", right.mid, "rel Z to card (1.82):", (right.rawMid.z - 1.82).toFixed(3));

  console.log("\n=== Left Hand Grip on Card (1440x900 screen) ===");
  console.log("  Wrist :", left.wrist);
  console.log(
    "  Thumb :",
    left.thumb,
    "rel Z to card (1.82):",
    (left.rawThumb.z - 1.82).toFixed(3),
  );
  console.log("  Middle:", left.mid, "rel Z to card (1.82):", (left.rawMid.z - 1.82).toFixed(3));
}

testBoth();
