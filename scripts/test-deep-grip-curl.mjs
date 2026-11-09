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

async function testGripCurl() {
  const buf = fs.readFileSync("public/assets/models/libhand/libhand_right.glb");
  const arrayBuf = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);

  const loader = new GLTFLoader();
  loader.parse(arrayBuf, "", (gltf) => {
    let skinnedMesh = null;
    gltf.scene.traverse((obj) => {
      if (obj.isSkinnedMesh) skinnedMesh = obj;
    });

    const bones = skinnedMesh.skeleton.bones;
    const boneMap = new Map();
    const restQuats = new Map();
    bones.forEach((b) => {
      boneMap.set(b.name, b);
      restQuats.set(b.name, b.quaternion.clone());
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
    // Right orientation:
    orientGroup.rotation.set(2.72, -0.38, 1.1);
    pivotGroup.position.set(0.245, 0.46, 1.9);
    pivotGroup.rotation.set(-0.24, -0.12, 0.08);

    // Apply deep card grip curl
    const curl = 1.15; // deeper flexion so fingers wrap around back of card
    const curlDigit = (digitNum, multiplier) => {
      for (let j = 1; j <= 3; j++) {
        const boneName = `finger${digitNum}joint${j}`;
        const bone = boneMap.get(boneName);
        const restQ = restQuats.get(boneName);
        if (bone && restQ) {
          const jointWeight = j === 1 ? 0.75 : j === 2 ? 0.95 : 0.65;
          const bendQ = new THREE.Quaternion().setFromAxisAngle(
            new THREE.Vector3(1, 0, 0),
            curl * multiplier * jointWeight,
          );
          bone.quaternion.copy(restQ).multiply(bendQ);
        }
      }
    };

    curlDigit(2, 0.95); // Index
    curlDigit(3, 1.0); // Middle
    curlDigit(4, 0.98); // Ring
    curlDigit(5, 0.92); // Pinky

    // Thumb opposition & press onto card front face
    const t1 = boneMap.get("finger1joint1");
    const t2 = boneMap.get("finger1joint2");
    const t3 = boneMap.get("finger1joint3");

    if (t1) {
      const opposeQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.72);
      t1.quaternion.copy(restQuats.get("finger1joint1")).multiply(opposeQ);
    }
    if (t2) {
      const bendQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.52);
      t2.quaternion.copy(restQuats.get("finger1joint2")).multiply(bendQ);
    }
    if (t3) {
      const bendQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.38);
      t3.quaternion.copy(restQuats.get("finger1joint3")).multiply(bendQ);
    }

    pivotGroup.updateMatrixWorld(true);

    const f1j3 = boneMap.get("finger1joint3");
    const f2j3 = boneMap.get("finger2joint3");
    const f3j3 = boneMap.get("finger3joint3");

    const wThumb = f1j3.getWorldPosition(new THREE.Vector3());
    const wIndex = f2j3.getWorldPosition(new THREE.Vector3());
    const wMid = f3j3.getWorldPosition(new THREE.Vector3());

    console.log("Deep Grip Right Hand:");
    console.log(
      "  Thumb Tip : world=",
      wThumb.toArray().map((v) => v.toFixed(3)),
      "screen=",
      toScreen(wThumb),
      "rel Z to card (1.82):",
      (wThumb.z - 1.82).toFixed(3),
    );
    console.log(
      "  Index Tip : world=",
      wIndex.toArray().map((v) => v.toFixed(3)),
      "screen=",
      toScreen(wIndex),
      "rel Z to card (1.82):",
      (wIndex.z - 1.82).toFixed(3),
    );
    console.log(
      "  Middle Tip: world=",
      wMid.toArray().map((v) => v.toFixed(3)),
      "screen=",
      toScreen(wMid),
      "rel Z to card (1.82):",
      (wMid.z - 1.82).toFixed(3),
    );
  });
}

testGripCurl();
