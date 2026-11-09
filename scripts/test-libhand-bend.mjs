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
loader.parse(
  arrayBuf,
  "",
  (gltf) => {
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

    // Test finger curling using local rotation on all 5 digits
    // In LibHand:
    // finger1: Thumb (finger1joint1, finger1joint2, finger1joint3)
    // finger2: Index (finger2joint1, finger2joint2, finger2joint3)
    // finger3: Middle (finger3joint1, finger3joint2, finger3joint3)
    // finger4: Ring (finger4joint1, finger4joint2, finger4joint3)
    // finger5: Pinky (finger5joint1, finger5joint2, finger5joint3)

    function curlDigit(digitNum, amount) {
      for (let j = 1; j <= 3; j++) {
        const boneName = `finger${digitNum}joint${j}`;
        const bone = boneMap.get(boneName);
        if (bone) {
          const restQ = restQuats.get(boneName);
          // In LibHand rig, bending is on local X
          const bendQ = new THREE.Quaternion().setFromAxisAngle(
            new THREE.Vector3(1, 0, 0),
            amount * (j === 1 ? 0.7 : 0.9),
          );
          bone.quaternion.copy(restQ).multiply(bendQ);
        }
      }
    }

    // Curl fingers into card grip
    curlDigit(2, 0.6); // Index
    curlDigit(3, 0.65); // Middle
    curlDigit(4, 0.65); // Ring
    curlDigit(5, 0.6); // Pinky

    // Thumb opposition
    const t1 = boneMap.get("finger1joint1");
    const t2 = boneMap.get("finger1joint2");
    const t3 = boneMap.get("finger1joint3");
    if (t1)
      t1.quaternion
        .copy(restQuats.get("finger1joint1"))
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.4));
    if (t2)
      t2.quaternion
        .copy(restQuats.get("finger1joint2"))
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.3));
    if (t3)
      t3.quaternion
        .copy(restQuats.get("finger1joint3"))
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.2));

    gltf.scene.updateMatrixWorld(true);
    console.log("All 5 digits articulated successfully!");
  },
  (err) => console.error(err),
);
