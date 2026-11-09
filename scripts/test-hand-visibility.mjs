import fs from "node:fs";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

globalThis.self = globalThis;
if (typeof globalThis.createImageBitmap === "undefined") {
  globalThis.createImageBitmap = async () => ({ width: 1024, height: 1024, close: () => {} });
}

// 1. Setup Camera and Viewport (1440 x 900)
const width = 1440;
const height = 900;
const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
const camPos = new THREE.Vector3(0, 1.25, 3.15);
const camTarget = new THREE.Vector3(0, 0.65, 1.88);
camera.position.copy(camPos);
camera.lookAt(camTarget);
camera.updateMatrixWorld(true);
camera.updateProjectionMatrix();

function toScreen(v) {
  const p = v.clone().project(camera);
  const sx = ((p.x + 1) * width) / 2;
  const sy = ((-p.y + 1) * height) / 2;
  return { x: Math.round(sx), y: Math.round(sy), z: p.z, worldZ: v.z };
}

// 2. Card bounds in presentation pose (p = 1.0)
const heldCardPos = new THREE.Vector3(0, 0.64, 1.82);
const heldCardRot = new THREE.Euler(-0.28, 0, 0);
console.log("Card center screen:", toScreen(heldCardPos));

// Card dimensions: width 0.44, height 0.62 (or similar)
// Let's check card geometry in card-table-scene.tsx
// corners of card:
const halfW = 0.22;
const halfH = 0.31;
const cardCorners = [
  new THREE.Vector3(-halfW, halfH, 0),
  new THREE.Vector3(halfW, halfH, 0),
  new THREE.Vector3(halfW, -halfH, 0),
  new THREE.Vector3(-halfW, -halfH, 0),
].map((c) => c.applyEuler(heldCardRot).add(heldCardPos));

console.log("Card corners in screen coords:");
cardCorners.forEach((c, i) => console.log(`  Corner ${i}:`, toScreen(c)));

// 3. Load LibHand Right GLB
const buf = fs.readFileSync("public/assets/models/libhand/libhand_right.glb");
const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

const loader = new GLTFLoader();
loader.parse(arrayBuf, "", (gltf) => {
  let skinnedMesh = null;
  gltf.scene.traverse((obj) => {
    if (obj.isSkinnedMesh) skinnedMesh = obj;
  });

  const carpals = gltf.scene.getObjectByName("carpals");
  gltf.scene.updateMatrixWorld(true);
  const wristOffset = carpals.getWorldPosition(new THREE.Vector3());

  const pivotGroup = new THREE.Group();
  const orientGroup = new THREE.Group();
  pivotGroup.add(orientGroup);
  orientGroup.add(gltf.scene);
  gltf.scene.position.sub(wristOffset);

  pivotGroup.scale.setScalar(0.065);
  // Current rotation in card-table-hand.ts:
  orientGroup.rotation.set(0.15, 0.35, -Math.PI / 2);

  // Present wrist target from card-table-scene.tsx:
  // targetRightWrist = (activeCard.position.x + 0.26, activeCard.position.y - 0.20, activeCard.position.z + 0.04);
  const rightWrist = new THREE.Vector3(
    heldCardPos.x + 0.26,
    heldCardPos.y - 0.2,
    heldCardPos.z + 0.04,
  );
  pivotGroup.position.copy(rightWrist);
  // Current rotation applied in updateFirstPersonExperience:
  pivotGroup.rotation.set(-0.22, -0.1, 0.05);

  pivotGroup.updateMatrixWorld(true);

  console.log("\nLibHand Right Wrist Pos (world):", rightWrist);
  console.log("LibHand Right Wrist Screen:", toScreen(rightWrist));

  const boneNames = [
    "carpals",
    "finger1joint1",
    "finger1joint2",
    "finger1joint3", // Thumb
    "finger2joint1",
    "finger2joint2",
    "finger2joint3", // Index
    "finger3joint1",
    "finger3joint2",
    "finger3joint3", // Middle
    "finger4joint1",
    "finger4joint2",
    "finger4joint3", // Ring
    "finger5joint1",
    "finger5joint2",
    "finger5joint3", // Pinky
  ];

  console.log("\nBone World Positions & Screen Coordinates:");
  boneNames.forEach((bName) => {
    const b = gltf.scene.getObjectByName(bName);
    if (b) {
      const wp = b.getWorldPosition(new THREE.Vector3());
      const sp = toScreen(wp);
      console.log(
        `  ${bName.padEnd(16)}: world=(${wp.x.toFixed(3)}, ${wp.y.toFixed(3)}, ${wp.z.toFixed(3)}) screen=(x:${sp.x}, y:${sp.y}) relZ=${(wp.z - heldCardPos.z).toFixed(3)}`,
      );
    }
  });

  // Also check bounding box of skinned mesh in world space
  const box = new THREE.Box3().setFromObject(pivotGroup);
  console.log("\nLibHand Right World Bounds:", box.min, "to", box.max);
  console.log("Screen Bounds Min:", toScreen(box.min), "Max:", toScreen(box.max));
});
